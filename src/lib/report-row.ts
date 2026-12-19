// One row of the report's "Domain sparklines" page, as the app's report works
// it out: symetric-native src/lib/report/period-trend.ts (computeDomainTrends,
// periodTrendArrow) with baseline-stats.ts's median, and page2-findings-html.ts's
// one-decimal formatting.
//
// The homepage check-in runs this in the browser, so a visitor's entry
// changes the row the way it would in the app. scripts/aisha-evidence stops
// the build if this ever disagrees with the app's own code on Aisha's days.

const MAX_WINDOW_DAYS = 30;
const MIN_READINGS = 3;
const FLAT_BELOW = 0.3;

export interface TrendRow {
  windowDays: number;
  earlier: number | null;
  recent: number | null;
  arrow: string;
  logged: number;
  days: number;
}

const DAY = 86_400_000;
const utc = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
export const addDays = (iso: string, n: number) => new Date(utc(iso) + n * DAY).toISOString().slice(0, 10);

export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/** `dates` is the report period, one per day; `values` the day's average, or
 *  null. `firstDate` and `lastDate` are the first and last days with any
 *  score at all (sleep included): computeDomainTrends anchors both windows on
 *  those, not on each domain's own days. */
export function trendRow(dates: string[], values: (number | null)[], firstDate: string, lastDate: string): TrendRow {
  const logged = values.filter((v) => v != null).length;
  const none: TrendRow = { windowDays: 0, earlier: null, recent: null, arrow: "–", logged, days: dates.length };
  const spanDays = Math.round((utc(lastDate) - utc(firstDate)) / DAY) + 1;
  const windowDays = Math.min(MAX_WINDOW_DAYS, Math.floor(spanDays / 2));
  if (windowDays < 1) return none;
  const earlierEnd = addDays(firstDate, windowDays - 1);
  const recentStart = addDays(lastDate, -(windowDays - 1));
  const earlier = values.filter((v, i): v is number => v != null && dates[i] <= earlierEnd);
  const recent = values.filter((v, i): v is number => v != null && dates[i] >= recentStart);
  if (earlier.length < MIN_READINGS || recent.length < MIN_READINGS) return { ...none, windowDays };
  const e = median(earlier);
  const r = median(recent);
  const arrow = Math.abs(r - e) < FLAT_BELOW ? "→" : r > e ? "↑" : "↓";
  return { windowDays, earlier: e, recent: r, arrow, logged, days: dates.length };
}

export const fmtVal = (v: number | null) => (v != null ? (Math.round(v * 10) / 10).toFixed(1) : "-");

/** "base 4.0, first 30d 5.3 → last 30d 4.0, 74/90 days": the report's row figures, comma-separated. */
export function rowMeta(baseline: number, t: TrendRow): string {
  const trend = t.earlier != null ? `first ${t.windowDays}d ${fmtVal(t.earlier)} → last ${t.windowDays}d ${fmtVal(t.recent)}` : "not enough days for a trend";
  return `base ${fmtVal(baseline)}, ${trend}, ${t.logged}/${t.days} days`;
}
