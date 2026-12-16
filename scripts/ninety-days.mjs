// Writes src/data/ninety-days.json, the data behind the homepage's ribbons:
// Aisha's 90 days of sample check-ins, one row per day, with the days that
// had no check-in kept as gaps.
//
//   node scripts/ninety-days.mjs
//
// It doesn't read the sample tables itself. It runs the app repo's film data
// step (symetric-native/scripts/data-film/prepare-data.mjs), which already
// turns aisha-tables.json into per-day means for the films, and takes its
// output. So the site and the films can't disagree about a day.
//
// Run it after the sample report is rebuilt and commit the JSON: the site
// build does not have the app repo, so it only ever reads the committed file.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const app = resolve(here, "../../symetric-native");
const film = resolve(app, "scripts/data-film");
const out = resolve(here, "../src/data/ninety-days.json");

execFileSync(process.execPath, ["prepare-data.mjs"], { cwd: film, stdio: "ignore" });
const film_ = JSON.parse(readFileSync(resolve(film, "src/data.generated.json"), "utf8"));
const { builtFor } = JSON.parse(readFileSync(resolve(app, "src/lib/demo/aisha-tables.json"), "utf8"));

// The brand's fixed ribbon order (design-system components/Ribbons), keeping
// only the domains Aisha tracks.
const ORDER = ["mood", "energy", "anxiety", "concentration", "irritability", "social_battery", "sensory_sensitivity", "motivation"];
const domainsSource = readFileSync(resolve(app, "src/lib/domains.ts"), "utf8");
const names = domainsSource.match(/export const DOMAIN_NAMES[^{]*\{([\s\S]*?)\};/);
if (!names) throw new Error("DOMAIN_NAMES not found in the app's domains.ts");
const label = Object.fromEntries([...names[1].matchAll(/(\w+):\s*'([^']+)'/g)].map((m) => [m[1], m[2]]));
const domains = ORDER.filter((d) => film_.mind.includes(d));
for (const d of domains) if (!label[d]) throw new Error(`No name for ${d}`);

const days = film_.days.map((d) => ({
  date: d.date,
  checkIns: d.checkIns,
  scores: d.checkIns ? domains.map((k) => d.scores[k]) : null,
}));

// The 90-day view is a 7-day mean (Ribbons README): for each day with a
// check-in, the mean of the days with one in the week ending that day.
const round2 = (x) => Math.round(x * 100) / 100;
const smooth = days.map((d, i) => {
  if (!d.scores) return null;
  const week = days.slice(Math.max(0, i - 6), i + 1).filter((w) => w.scores);
  return domains.map((_, k) => {
    const v = week.map((w) => w.scores[k]).filter((x) => x !== null);
    return round2(v.reduce((a, b) => a + b, 0) / v.length);
  });
});

const missed = days.flatMap((d, i) => (d.checkIns ? [] : [i]));
const checkIns = days.reduce((n, d) => n + d.checkIns, 0);
if (checkIns !== film_.totals.checkIns) throw new Error("check-in count disagrees with the film data");

// The longest run of days with no check-in, latest first: the gap the
// homepage names. If there are none, the story about gaps can't be told.
const runs = [];
for (let i = 0; i < days.length; i++) {
  if (days[i].checkIns) continue;
  const start = i;
  while (i + 1 < days.length && !days[i + 1].checkIns) i++;
  runs.push({ start, end: i });
}
if (!runs.length) throw new Error("No missed days in the sample data: the gap can't be shown.");
const gap = runs.sort((a, b) => b.end - b.start - (a.end - a.start) || b.start - a.start)[0];
// It must sit outside the last three days, which the story picks out.
if (gap.end >= days.length - 3) throw new Error("The named gap falls in the last three days.");

const data = {
  builtFor,
  from: days[0].date,
  to: days[days.length - 1].date,
  domains: domains.map((d) => ({ key: d, label: label[d] })),
  totals: { days: days.length, checkIns, missed: missed.length },
  missed,
  gap,
  dates: days.map((d) => d.date),
  smooth,
};

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(data) + "\n");
console.log(`${data.totals.days} days, ${data.totals.checkIns} check-ins, ${data.totals.missed} days with none`);
console.log(`named gap: ${data.dates[gap.start]} to ${data.dates[gap.end]}`);
