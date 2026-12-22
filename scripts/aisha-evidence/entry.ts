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
import { buildDayScores } from '@/lib/day-scores';
import { ALL_DOMAINS, DOMAIN_COPY, SLIDER_LABELS } from '@/lib/domains';
import { BODY_DOMAINS, BODY_MAP_REGIONS, BREATHLESSNESS_CHARACTER_TAGS, CHECKIN_BODY_DOMAIN_ORDER, PAIN_CHARACTER_TAGS } from '@/lib/body/constants';
import { BACK_LAYOUT, CENTER_X, FRONT_LAYOUT, HEX_R, VIEW_H, VIEW_W, hexPoints, lateralX, silhouetteSvgMarkup } from '@/lib/body/body-map-geometry';
import { computeBodySiteFrequency } from '@/lib/report/body-summary';
import { rollingBodyBaseline } from '@/lib/detection/body-baseline';
import { computeDomainTrends, periodTrendMoved, type PeriodTrend } from '@/lib/report/period-trend';
import { loadReportSummary } from '@/lib/report/generate-report';
import { tierLabel } from '@/lib/report/report-findings';
import { fetchClustersForDateRange } from '@/lib/cluster-detection';

// The app dropped its own arrow helper (unused there since the report moved to
// number lines). Same rule, from the app's "moved enough to count" test.
const periodTrendArrow = (t: PeriodTrend | undefined): string =>
  !t ? '–' : !periodTrendMoved(t) ? '→' : t.recent > t.earlier ? '↑' : '↓';
// The site's copy of the row rule, which the homepage runs in the browser.
import { rowMeta, trendRow } from '../../src/lib/report-row';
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

// ── 3. widespread pain and anxiety ───────────────────────────────────────────────────────
// body-mind-connections.ts: daily means of each side over the 30 days before
// it ran, days with both, then the app's computeRawConnection.
const painStored = (tables.domain_connections as Row[])
  .filter(r => [r.domain_a, r.domain_b].sort().join() === 'anxiety,pain_widespread')
  .sort((a, b) => b.window_end.localeCompare(a.window_end))[0];
if (!painStored?.moves_together) fail('widespread pain and anxiety no longer move together in the latest window');
const painTo = painStored.window_end as string;
const painFrom = addDays(painTo, -30);
if (painFrom !== painStored.window_start) fail('pain window start disagrees with the detector');
const anxietyByDay = new Map<string, number[]>();
for (const c of rows('check_ins')) {
  if (c.status !== 'completed' || typeof c.anxiety !== 'number') continue;
  if (c.scheduled_at < `${painFrom}T00:00:00` || c.scheduled_at > `${painTo}T23:59:59`) continue;
  const date = dateToString(new Date(c.scheduled_at));
  if (!anxietyByDay.has(date)) anxietyByDay.set(date, []);
  anxietyByDay.get(date)!.push(c.anxiety);
}
const painDays: { date: string; anxiety: number; pain: number }[] = [];
for (const b of rows('body_checkins')) {
  if (b.entry_date < painFrom || b.entry_date > painTo) continue;
  const pain = dailyBodyValue(b, 'pain_widespread');
  const anx = anxietyByDay.get(b.entry_date);
  if (pain !== null && anx) painDays.push({ date: b.entry_date, anxiety: Math.round(mean(anx) * 100) / 100, pain });
}
painDays.sort((a, b) => a.date.localeCompare(b.date));
const conn = computeRawConnection(painDays.map(d => d.pain), painDays.map(d => d.anxiety));
if (painDays.length !== painStored.sample_size) fail(`widespread pain and anxiety: ${painDays.length} days, the detector used ${painStored.sample_size}`);
if (conn.direction !== 'together' || !same(Math.abs(conn._r), painStored.strength, 1e-4)) fail('widespread pain and anxiety: the connection does not reproduce');
// The strength itself stays internal, as it does in the app.
const painAnxiety = { from: painFrom, to: painTo, app: asShown(bodyMindConnectionFindings([painStored as never])[0]), days: painDays };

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

// ── 6. The report's Domain sparklines rows (pages 6 and 7) ───────────────────
// generate-report.ts: completed check-ins and sleep logs in the period, day
// averages from buildDayScores, trends from computeDomainTrends. The homepage
// check-in adds a visitor's entry to these rows in the browser, with the
// site's copy of the rule (src/lib/report-row.ts), so it must agree exactly.
const reportFrom = rows('check_ins').map(c => c.scheduled_date as string).sort()[0];
const reportTo = addDays(nowIso.slice(0, 10), -1);
const completedIn = rows('check_ins').filter(c => c.status === 'completed' && c.scheduled_date >= reportFrom && c.scheduled_date <= reportTo);
const sleepIn = rows('sleep_logs').filter(s => s.log_date >= reportFrom && s.log_date <= reportTo);
const dayScores = buildDayScores(completedIn as never, sleepIn as never);
const mindDomains = (tables.check_in_settings[0].active_domains as string[]).slice();
const trends = computeDomainTrends(dayScores, [...mindDomains, 'sleep']);
const baselineMap: Record<string, number> = {};
for (const b of rows('baselines')) if (b.is_current) baselineMap[b.domain] = b.baseline_score;
const periodDates: string[] = [];
for (let d = reportFrom; d <= reportTo; d = addDays(d, 1)) periodDates.push(d);
const scoreOn = new Map(dayScores.map(d => [d.date, d.scores]));
const LABEL = Object.fromEntries(Object.entries(DOMAIN_COPY as Record<string, { label: string }>).map(([k, v]) => [k, v.label]));
const anchorFirst = dayScores[0].date;
const anchorLast = dayScores[dayScores.length - 1].date;
const round3 = (v: number | null | undefined) => (v == null ? null : Math.round(v * 1000) / 1000);

// Every mind domain the app offers. The ones Aisha tracks get her rows, checked
// against the report's own computeDomainTrends; the others have no line, as
// her report has none.
const mindRows = (ALL_DOMAINS as string[]).map(key => {
  if (!LABEL[key]) fail(`no label for ${key}`);
  const tracked = mindDomains.includes(key);
  if (!tracked) return { key, label: LABEL[key], area: 'mind', tracked, baseline: null, values: [], meta: null, arrow: null };
  const exact = periodDates.map(d => (scoreOn.get(d)?.[key as never] as number | undefined) ?? null);
  const mine = trendRow(periodDates, exact, anchorFirst, anchorLast);
  const app = trends.byDomain[key];
  if (!app || mine.windowDays !== trends.windowDays || !same(mine.earlier!, app.earlier) || !same(mine.recent!, app.recent) || mine.arrow !== periodTrendArrow(app)) {
    fail(`${key}: src/lib/report-row.ts no longer matches the report's computeDomainTrends`);
  }
  if (baselineMap[key] == null) fail(`no current baseline for ${key}`);
  return { key, label: LABEL[key], area: 'mind', tracked, baseline: baselineMap[key], values: exact.map(round3), meta: rowMeta(baselineMap[key], mine), arrow: mine.arrow };
}).sort((a, b) => a.label.localeCompare(b.label)); // the report lists mind rows alphabetically

// Body rows, as generate-report.ts builds them: each body check-in's daily
// value (dailyBodyValue; its buildBodyDayScores is private, so mirrored here),
// a rolling body baseline, and computeDomainTrends over the body days.
const bodyIn = rows('body_checkins').filter(b => b.entry_date >= reportFrom && b.entry_date <= reportTo)
  .sort((a, b) => a.entry_date.localeCompare(b.entry_date));
const bodyTracked = (CHECKIN_BODY_DOMAIN_ORDER as string[]).filter(d => bodyIn.some(b => dailyBodyValue(b, d as never) !== null));
const bodyDayScores = bodyIn.map(b => {
  const scores: Record<string, number> = {};
  for (const d of bodyTracked) { const v = dailyBodyValue(b, d as never); if (v !== null) scores[d] = v; }
  return { date: b.entry_date as string, scores };
});
const bodyTrends = computeDomainTrends(bodyDayScores, bodyTracked);
const bodyScoreOn = new Map(bodyDayScores.map(d => [d.date, d.scores]));
const bodyRows = (CHECKIN_BODY_DOMAIN_ORDER as string[]).map(key => {
  const label = (BODY_DOMAINS as Record<string, { label: string }>)[key].label;
  if (!bodyTracked.includes(key)) return { key, label, area: 'body', tracked: false, baseline: null, values: [], meta: null, arrow: null };
  const exact = periodDates.map(d => bodyScoreOn.get(d)?.[key] ?? null);
  const baseline = rollingBodyBaseline(bodyDayScores.map(d => d.scores[key]).filter((v): v is number => v !== undefined));
  const mine = trendRow(periodDates, exact, bodyDayScores[0].date, bodyDayScores[bodyDayScores.length - 1].date);
  const app = bodyTrends.byDomain[key];
  if (!app || !same(mine.earlier!, app.earlier) || !same(mine.recent!, app.recent) || mine.arrow !== periodTrendArrow(app)) {
    fail(`${key}: src/lib/report-row.ts no longer matches the report's body trends`);
  }
  return { key, label, area: 'body', tracked: true, baseline, values: exact.map(round3), meta: rowMeta(baseline, mine), arrow: mine.arrow };
});

// The check-in's sliders: every mind domain, in the app's order, with the
// app's own words at each end.
const sliders = (ALL_DOMAINS as string[]).map(key => {
  const ends = (SLIDER_LABELS as Record<string, { low: string; high: string }>)[key];
  if (!ends) fail(`no slider words for ${key}`);
  return { key, label: LABEL[key], low: ends.low, high: ends.high, tracked: mindDomains.includes(key) };
});
const sparkRows = [...mindRows, ...bodyRows];

// ── 7. The evening body check-in, as the app draws it ────────────────────────
// Each body measurement's question and end words (BODY_DOMAINS), the words
// for what pain and breathlessness feel like, and the body map: the app's
// own silhouette (body-map-geometry.ts, the same shapes the app and the PDF
// draw) with a hexagon per site, the subject's left on screen-left. The
// silhouette is written with two placeholder colours the site's CSS swaps
// for theme tokens. Aisha's sites, counted by day the way the report's
// "Where it shows up" does (computeBodySiteFrequency), light the report's map.
const FILL = '#010101';
const STROKE = '#020202';
const regionLabel = (aspect: 'front' | 'back', region: string) =>
  (BODY_MAP_REGIONS as Record<string, { region: string; label: string }[]>)[aspect].find(r => r.region === region)?.label ?? region;
const figure = (aspect: 'front' | 'back') => ({
  silhouette: silhouetteSvgMarkup(aspect, FILL, STROKE).replace(/\s+/g, ' '),
  hexes: (aspect === 'front' ? FRONT_LAYOUT : BACK_LAYOUT).flatMap(({ region, y, offset }) =>
    offset === 0
      ? [{ region, side: null as string | null, label: regionLabel(aspect, region), points: hexPoints(CENTER_X, y, HEX_R) }]
      : (['L', 'R'] as const).map(side => ({ region, side, label: `${side === 'L' ? 'Left' : 'Right'} ${regionLabel(aspect, region).toLowerCase()}`, points: hexPoints(lateralX(side, offset), y, HEX_R) }))),
});
const bodyIdsInRange = new Map(rows('body_checkins').filter(b => b.entry_date >= reportFrom && b.entry_date <= reportTo).map(b => [b.id, b.entry_date]));
const painSitesIn = rows('body_pain_sites').filter(s => bodyIdsInRange.has(s.body_checkin_id)).map(s => ({ ...s, entry_date: bodyIdsInRange.get(s.body_checkin_id) }));
const eventsIn = rows('body_events').filter(e => e.event_date >= reportFrom && e.event_date <= reportTo)
  .map(e => ({ ...e, body_event_sites: rows('body_event_sites').filter(s => s.body_event_id === e.id) }));
const siteFrequency = computeBodySiteFrequency(painSitesIn as never, eventsIn as never)
  .map(s => ({ region: s.region, side: s.side, label: s.label, dayCount: s.dayCount }));
const bodyCheckIn = {
  domains: (CHECKIN_BODY_DOMAIN_ORDER as string[]).map(key => {
    const c = (BODY_DOMAINS as Record<string, { label: string; hint: string; lowAnchor: string | null; highAnchor: string }>)[key];
    return { key, label: c.label, hint: c.hint, low: c.lowAnchor, high: c.highAnchor };
  }),
  painTags: PAIN_CHARACTER_TAGS,
  breathTags: BREATHLESSNESS_CHARACTER_TAGS,
  map: { viewW: VIEW_W, viewH: VIEW_H, fill: FILL, stroke: STROKE, front: figure('front'), back: figure('back') },
  siteFrequency,
  bodyAnchorFirst: bodyDayScores[0].date,
};
console.log(`  body map: ${bodyCheckIn.map.front.hexes.length} front and ${bodyCheckIn.map.back.hexes.length} back sites; Aisha's sites: ${siteFrequency.map(s => `${s.label} ${s.dayCount}d`).join(', ')}`);
const sparklines = { from: reportFrom, to: reportTo, reportDate: nowIso.slice(0, 10), anchorFirst, anchorLast, dates: periodDates, rows: sparkRows, sliders, bodyCheckIn };

// ── 8. Page 1 of the report, as the report itself builds it ─────────────────
// The homepage's "Page 1 of your report" shows these, so it can't list
// findings the sample PDF's first page doesn't. loadReportSummary is the
// report's own data, stopped before layout, called the way the sample build
// calls generateReport (symetric-native/scripts/sample-report/generate-aisha.ts).
// "In brief" on page 1 is the first three (basic-report.ts and page1-html.ts).
const reportSummary = await loadReportSummary({
  userId: USER, userName: 'Aisha', dateFrom: reportFrom, dateTo: reportTo, rangeLabel: `Last ${periodDates.length} days`,
  clusters: await fetchClustersForDateRange(USER, reportFrom, reportTo),
  appointmentId: tables.appointments[0]?.id, bodyTrackingEnabled: true,
  includeMind: true, includeBody: true, includeCycle: true, includeBodyDetail: true,
} as never);
const page1 = {
  findings: reportSummary.findings.slice(0, 3).map(f => ({ sentence: f.sentence, basis: f.basis, confidence: tierLabel(f.tier) })),
  questions: reportSummary.questions,
};
if (page1.findings.length < 3) fail(`the report's first page has ${page1.findings.length} findings, the homepage shows three`);
for (const f of page1.findings) console.log(`  page 1: ${f.sentence} (${f.basis}) [${f.confidence}]`);

writeFileSync(outPath, JSON.stringify({ builtFor: nowIso.slice(0, 10), dizziness, sleep, painAnxiety, export: { files }, deleteWeek, sparklines, page1 }, null, 1) + '\n');
for (const r of sparkRows) console.log(`  report row: ${r.area} ${r.label} ${r.tracked ? `${r.arrow}  ${r.meta}` : '(not tracked)'}`);
console.log(`dizziness worse in the morning on ${dizziness.held} of ${dizziness.total} days`);
console.log(`after a poor night (${sleepFrom} to ${sleepTo}): ${sleepSummary.map(s => `${s.domain} ${s.difference} lower, ${s.poor} poor / ${s.good} good`).join('; ')}`);
console.log(`widespread pain and anxiety: ${painDays.length} days, ${painFrom} to ${painTo}`);
for (const f of [dizziness.app, ...sleep.app, painAnxiety.app]) console.log(`  app says: ${f.sentence} [${f.confidence}; ${f.evidence}]`);
console.log(`export: ${files.map(f => `${f.name} (${f.bytes} B)`).join(', ')}`);
console.log(`deleting ${DEL_FROM} to ${DEL_TO}: ${JSON.stringify(deleteWeek.removed)}`);
