// What the homepage's findings rest on, and what Aisha's export and a
// deleted week look like. Bundled by ../aisha-evidence.mjs with the app's
// real modules (symetric-native/src), and the sample report's in-memory
// Supabase stand-in in place of the real client.
//
// Nothing here restates a detector's result. Each finding's days are
// gathered by the same rules as the app's detector, and the script stops if
// they don't reproduce exactly what that detector stored for Aisha.
//
//   node bundle.cjs <aisha-tables.json> <evidence.json> <export dir> <now ISO>
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
// @/lib/supabase is aliased to scripts/sample-report/fake-supabase.ts.
import { rows, seed } from '@/lib/supabase';
import { buildCsvExport, buildJsonExport } from '@/lib/data-export';
import { detectBodyTimeOfDayPatterns, type MorningEveningPair } from '@/lib/detection/body-time-of-day';
import { dailyBodyValue } from '@/lib/detection/body-daily-value';
import { computeRawConnection } from '@/lib/detection/compute-connection';
import { addDays, dateToString } from '@/lib/date-utils';
import {
  bodyMindConnectionFindings, bodyTimeOfDayFindings, CONFIDENCE_COPY, sleepConnectionFindings,
  type PatternFinding,
} from '@/lib/pattern-findings';

// How Insights and the report word a finding, and how sure they say it is.
const asShown = (f: PatternFinding | undefined) => {
  if (!f) fail('the app no longer words this finding');
  return { sentence: f.sentence, evidence: f.evidenceLine, confidence: CONFIDENCE_COPY[f.grade].short, confidenceFull: CONFIDENCE_COPY[f.grade].full };
};

type Row = Record<string, any>;
const [tablesPath, outPath, exportDir, nowIso] = process.argv.slice(2);

// The export names its files after today. Pin "today" to the day the sample
// data was built for, so a rebuild doesn't rename every file.
const NOW = new Date(nowIso).getTime();
const RealDate = Date;
class PinnedDate extends RealDate {
  constructor(...args: any[]) {
    if (args.length === 0) super(NOW);
    else super(...(args as [any]));
  }
  static now() { return NOW; }
}
globalThis.Date = PinnedDate as unknown as DateConstructor;

function fail(message: string): never {
  throw new Error(`aisha-evidence: ${message}`);
}
const same = (a: number, b: number, tol = 1e-9) => Math.abs(a - b) <= tol;
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const round1 = (x: number) => Math.round(x * 10) / 10;

const { tables } = JSON.parse(readFileSync(tablesPath, 'utf8')) as { tables: Record<string, Row[]> };
for (const [name, list] of Object.entries(tables)) seed(name, list);
const USER = tables.profiles[0].id as string;

// ── 1. Dizziness, morning against evening ────────────────────────────────────
// Pairs built as generate-report.ts's buildMorningEveningPairs does, then the
// app's own detectBodyTimeOfDayPatterns.
const pairs: MorningEveningPair[] = [];
for (const b of rows('body_checkins')) {
  if (typeof b.orthostatic === 'number' && typeof b.morning_orthostatic === 'number') {
    pairs.push({ date: b.entry_date as string, domain: 'orthostatic', morning: b.morning_orthostatic, evening: b.orthostatic });
  }
}
const dizzy = detectBodyTimeOfDayPatterns(pairs).find(p => p.domain === 'orthostatic');
if (!dizzy || dizzy.direction !== 'worse_in_morning') fail('the app no longer finds dizziness worse in the morning');
const dizziness = {
  app: asShown(bodyTimeOfDayFindings([dizzy])[0]),
  held: dizzy.consistentDays,
  total: dizzy.dayCount,
  quality: dizzy.dataQuality,
  days: pairs
    .map(p => ({ date: p.date, morning: p.morning, evening: p.evening, held: p.morning > p.evening }))
    .sort((a, b) => a.date.localeCompare(b.date)),
};
if (dizziness.days.filter(d => d.held).length !== dizziness.held) fail('dizziness day count disagrees with the detector');

// ── 2. After a poor night ────────────────────────────────────────────────────
// sleep-connections.ts: in its 30-day window, each day's score (the last
// completed check-in that day, as its Map overwrite leaves it) is grouped by
// that morning's sleep score, good 4+ and poor 2 or under.
const sleepStored = ['concentration', 'energy'].map(domain => {
  const latest = (tables.sleep_symptom_connections as Row[])
    .filter(r => r.domain === domain)
    .sort((a, b) => b.window_end.localeCompare(a.window_end))[0];
  if (!latest?.affected_by_sleep) fail(`${domain} is no longer affected by sleep in the latest window`);
  return latest;
});
const { window_start: sleepFrom, window_end: sleepTo } = sleepStored[0];
if (sleepStored[1].window_end !== sleepTo) fail('the two sleep findings come from different windows');

const sleepByDate = new Map<string, number>();
for (const s of rows('sleep_logs')) {
  if (!s.skipped && s.log_date >= sleepFrom && s.log_date <= sleepTo) sleepByDate.set(s.log_date, s.score);
}
const lastScore = (domain: string) => {
  const m = new Map<string, number>();
  for (const c of rows('check_ins')) {
    if (c.status !== 'completed' || c.scheduled_date < sleepFrom || c.scheduled_date > sleepTo) continue;
    if (c[domain] !== null && c[domain] !== undefined) m.set(c.scheduled_date, c[domain]);
  }
  return m;
};
const byDomain = { concentration: lastScore('concentration'), energy: lastScore('energy') };
const nights: { date: string; sleep: number; night: 'poor' | 'good'; concentration: number | null; energy: number | null }[] = [];
for (const [date, sleep] of [...sleepByDate].sort((a, b) => a[0].localeCompare(b[0]))) {
  if (sleep > 2 && sleep < 4) continue;
  const concentration = byDomain.concentration.get(date) ?? null;
  const energy = byDomain.energy.get(date) ?? null;
  if (concentration === null && energy === null) continue;
  nights.push({ date, sleep, night: sleep <= 2 ? 'poor' : 'good', concentration, energy });
}
const sleepSummary = sleepStored.map(stored => {
  const d = stored.domain as 'concentration' | 'energy';
  const good = nights.filter(n => n.night === 'good' && n[d] !== null).map(n => n[d] as number);
  const poor = nights.filter(n => n.night === 'poor' && n[d] !== null).map(n => n[d] as number);
  if (good.length !== stored.good_sleep_count || poor.length !== stored.poor_sleep_count) fail(`${d}: night counts disagree with the detector`);
  if (!same(mean(good), stored.avg_after_good_sleep) || !same(mean(poor), stored.avg_after_poor_sleep)) fail(`${d}: averages disagree with the detector`);
  return { domain: d, afterGood: round1(mean(good)), afterPoor: round1(mean(poor)), difference: round1(stored.difference), good: good.length, poor: poor.length };
});
const sleepApp = sleepConnectionFindings(sleepStored as never);
const sleep = {
  from: sleepFrom,
  to: sleepTo,
  app: sleepStored.map((s, i) => ({ domain: s.domain, ...asShown(sleepApp[i]) })),
  summary: sleepSummary,
  nights,
};

// ── 3. Gut and anxiety ───────────────────────────────────────────────────────
// body-mind-connections.ts: daily means of each side over the 30 days before
// it ran, days with both, then the app's computeRawConnection.
const gutStored = (tables.domain_connections as Row[])
  .filter(r => [r.domain_a, r.domain_b].sort().join() === 'anxiety,gut')
  .sort((a, b) => b.window_end.localeCompare(a.window_end))[0];
if (!gutStored?.moves_together) fail('gut and anxiety no longer move together in the latest window');
const gutTo = gutStored.window_end as string;
const gutFrom = addDays(gutTo, -30);
if (gutFrom !== gutStored.window_start) fail('gut window start disagrees with the detector');
const anxietyByDay = new Map<string, number[]>();
for (const c of rows('check_ins')) {
  if (c.status !== 'completed' || typeof c.anxiety !== 'number') continue;
  if (c.scheduled_at < `${gutFrom}T00:00:00` || c.scheduled_at > `${gutTo}T23:59:59`) continue;
  const date = dateToString(new Date(c.scheduled_at));
  if (!anxietyByDay.has(date)) anxietyByDay.set(date, []);
  anxietyByDay.get(date)!.push(c.anxiety);
}
const gutDays: { date: string; anxiety: number; gut: number }[] = [];
for (const b of rows('body_checkins')) {
  if (b.entry_date < gutFrom || b.entry_date > gutTo) continue;
  const gut = dailyBodyValue(b, 'gut');
  const anx = anxietyByDay.get(b.entry_date);
  if (gut !== null && anx) gutDays.push({ date: b.entry_date, anxiety: Math.round(mean(anx) * 100) / 100, gut });
}
gutDays.sort((a, b) => a.date.localeCompare(b.date));
const conn = computeRawConnection(gutDays.map(d => d.gut), gutDays.map(d => d.anxiety));
if (gutDays.length !== gutStored.sample_size) fail(`gut and anxiety: ${gutDays.length} days, the detector used ${gutStored.sample_size}`);
if (conn.direction !== 'together' || !same(Math.abs(conn._r), gutStored.strength, 1e-4)) fail('gut and anxiety: the connection does not reproduce');
// The strength itself stays internal, as it does in the app.
const gutAnxiety = { from: gutFrom, to: gutTo, app: asShown(bodyMindConnectionFindings([gutStored as never])[0]), days: gutDays };

// ── 4. The export, by the app's own code ─────────────────────────────────────
mkdirSync(exportDir, { recursive: true });
const csv = await buildCsvExport(USER);
const json = await buildJsonExport(USER);
const files = [...csv, json].map(f => {
  writeFileSync(join(exportDir, f.name), f.content);
  const lines = f.content.split('\n');
  return {
    name: f.name,
    bytes: Buffer.byteLength(f.content),
    rows: f.mimeType === 'text/csv' ? lines.length - 1 : null,
    preview: lines.slice(0, f.mimeType === 'text/csv' ? 4 : 18).join('\n'),
  };
});

// ── 5. What deleting a week removes ──────────────────────────────────────────
// The four deletes in src/components/settings/data-sheets.tsx
// (DeleteRangeSheet), for one week of Aisha's record. Pain and event sites go
// with their check-ins and events. Nothing else is touched.
const DEL_FROM = '2026-11-01';
const DEL_TO = '2026-11-07';
const inRange = (d: string) => d >= DEL_FROM && d <= DEL_TO;
const goneCheckIns = rows('check_ins').filter(c => inRange(dateToString(new Date(c.scheduled_at))));
const goneBody = rows('body_checkins').filter(b => inRange(b.entry_date));
const goneEvents = rows('body_events').filter(e => inRange(e.event_date));
const bodyIds = new Set(goneBody.map(b => b.id));
const eventIds = new Set(goneEvents.map(e => e.id));
const checkInsCsv = csv.find(f => f.name.startsWith('symetric_check_ins_'))!.content.split('\n');
const deleteWeek = {
  from: DEL_FROM,
  to: DEL_TO,
  removed: {
    checkInsAnswered: goneCheckIns.filter(c => c.status === 'completed').length,
    checkInsMissed: goneCheckIns.filter(c => c.status !== 'completed').length,
    sleepLogs: rows('sleep_logs').filter(s => inRange(s.log_date)).length,
    bodyCheckIns: goneBody.length,
    painSites: rows('body_pain_sites').filter(p => bodyIds.has(p.body_checkin_id)).length,
    bodyEvents: goneEvents.length,
    eventSites: rows('body_event_sites').filter(s => eventIds.has(s.body_event_id)).length,
  },
  kept: {
    patterns: rows('detected_clusters').length,
    patternsTouchingWeek: rows('detected_clusters').filter(c => c.start_date <= DEL_TO && (c.end_date ?? c.start_date) >= DEL_FROM).length,
    markers: rows('intervention_markers').length,
    appointments: rows('appointments').length,
    questions: rows('prepare_questions').length,
  },
  // The week's first rows in the check-ins file, as they'd disappear from it.
  csvHeader: checkInsCsv[0],
  csvRows: checkInsCsv.slice(1).filter(l => inRange(l.slice(1, 11))).slice(0, 6),
};

writeFileSync(outPath, JSON.stringify({ builtFor: nowIso.slice(0, 10), dizziness, sleep, gutAnxiety, export: { files }, deleteWeek }, null, 1) + '\n');
console.log(`dizziness worse in the morning on ${dizziness.held} of ${dizziness.total} days`);
console.log(`after a poor night (${sleepFrom} to ${sleepTo}): ${sleepSummary.map(s => `${s.domain} ${s.difference} lower, ${s.poor} poor / ${s.good} good`).join('; ')}`);
console.log(`gut and anxiety: ${gutDays.length} days, ${gutFrom} to ${gutTo}`);
for (const f of [dizziness.app, ...sleep.app, gutAnxiety.app]) console.log(`  app says: ${f.sentence} [${f.confidence}; ${f.evidence}]`);
console.log(`export: ${files.map(f => `${f.name} (${f.bytes} B)`).join(', ')}`);
console.log(`deleting ${DEL_FROM} to ${DEL_TO}: ${JSON.stringify(deleteWeek.removed)}`);
