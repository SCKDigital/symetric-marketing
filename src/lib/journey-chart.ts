// The record-journey chart: one ribbon lane per measurement, drawn from the
// sample's daily values (evidence.json sparklines). Used twice: on the server,
// for the finished picture without JavaScript, and in the browser, redrawn
// from whatever the visitor picked in the hero check-in.
//
// Lanes are 40 units tall and a day is 10 units wide, so 90 days is 900. The
// SVG is stretched to its box (preserveAspectRatio="none"); strokes use
// non-scaling-stroke so dashes stay even.
//
// What each part is for, so the steps can show and hide it by class:
//   .jr-drawn  the ribbons and their gaps, revealed left to right by clip-path
//   .jr-typ    each lane's typical level, as a dashed outline
//   .jr-wed    a veil over every day but Wednesday before the first pattern,
//              on the Sensory overwhelm lane only
//   .jr-gapl   an outline round each day with no check-in
//   .jr-you    the visitor's own check-in, outlined, as day 1

import firstPattern from "../data/first-pattern.json";

export interface JourneyRow {
  key: string;
  label: string;
  area: "mind" | "body";
  baseline: number | null;
  values: (number | null)[]; // one per day; empty when the sample doesn't track it
}

export const DAY = 10;
export const LANE = 40;

const TOKEN: Record<string, string> = {
  mood: "--mood", energy: "--energy", anxiety: "--anxiety", concentration: "--concentration",
  irritability: "--irritability", social_battery: "--social", sensory_sensitivity: "--sensory", motivation: "--motivation",
};
export const colourOf = (r: { key: string; area: string }) => `var(${r.area === "body" ? "--body" : TOKEN[r.key] ?? "--ink-2"})`;

const half = (v: number) => 1.5 + (v / 10) * 16; // half-thickness, of a 40-unit lane
const f = (n: number) => Math.round(n * 10) / 10;

function lanePaths(values: (number | null)[], mid: number): string {
  const out: string[] = [];
  for (let i = 0; i < values.length; i++) {
    if (values[i] == null) continue;
    const start = i;
    while (i + 1 < values.length && values[i + 1] != null) i++;
    const run = values.slice(start, i + 1) as number[];
    // Points at each day's centre, with the run's ends pushed to the day edges.
    const pts = run.map((v, k) => [k === 0 ? start * DAY : k === run.length - 1 ? (start + k + 1) * DAY : (start + k + 0.5) * DAY, half(v)]);
    if (run.length === 1) pts.push([(start + 1) * DAY, half(run[0])]);
    const top = pts.map(([x, h]) => `${f(x)},${f(mid - h)}`);
    const bot = pts.slice().reverse().map(([x, h]) => `${f(x)},${f(mid + h)}`);
    out.push(`M${top.join("L")}L${bot.join("L")}Z`);
  }
  return out.join("");
}

/** Wednesday day indices in the days before the sample's first pattern (first-pattern.json; it starts on a Sunday, 16 Aug 2026). */
export function wednesdays(firstDate: string, days = firstPattern.days): Set<number> {
  const start = new Date(`${firstDate}T00:00:00Z`).getUTCDay();
  const set = new Set<number>();
  for (let i = 0; i < days; i++) if ((start + i) % 7 === 3) set.add(i);
  return set;
}

export function buildChart(rows: JourneyRow[], opts: { days: number; firstDate: string; entry?: Record<string, number> | null }): string {
  const W = opts.days * DAY;
  const H = rows.length * LANE;
  const wed = wednesdays(opts.firstDate);
  const drawn: string[] = [];
  const typ: string[] = [];
  const veil: string[] = [];
  const gapl: string[] = [];
  const you: string[] = [];

  rows.forEach((r, i) => {
    const y0 = i * LANE;
    const mid = y0 + LANE / 2;
    if (r.values.length) {
      r.values.forEach((v, d) => {
        if (v != null) return;
        drawn.push(`<rect class="jr-gap" x="${d * DAY}" y="${y0 + 2}" width="${DAY}" height="${LANE - 4}"/>`);
        gapl.push(`<rect x="${d * DAY + 0.5}" y="${y0 + 2.5}" width="${DAY - 1}" height="${LANE - 5}"/>`);
      });
      drawn.push(`<path d="${lanePaths(r.values, mid)}" style="fill:${colourOf(r)}"/>`);
      if (r.baseline != null) {
        const h = half(r.baseline);
        typ.push(`<path d="M0,${f(mid - h)}H${W}M0,${f(mid + h)}H${W}"/>`);
      }
      if (r.key === "sensory_sensitivity") {
        for (let d = 0; d < 42; d++) if (!wed.has(d)) veil.push(`<rect x="${d * DAY}" y="${y0}" width="${DAY}" height="${LANE}"/>`);
      }
    }
    const v = opts.entry?.[r.key];
    if (v != null) {
      const h = half(v);
      you.push(`<rect x="0.5" y="${f(mid - h)}" width="${DAY - 1}" height="${f(h * 2)}"/>`);
    }
  });

  return `<svg class="jr-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">`
    + `<g class="jr-drawn">${drawn.join("")}</g>`
    + `<g class="jr-wed">${veil.join("")}</g>`
    + `<g class="jr-typ">${typ.join("")}</g>`
    + `<g class="jr-gapl">${gapl.join("")}</g>`
    + `<g class="jr-you">${you.join("")}</g>`
    + `</svg>`;
}
