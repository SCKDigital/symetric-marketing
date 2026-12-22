// Writes src/data/evidence.json (what each homepage finding rests on, and
// what deleting a week removes) and public/sample-export/ (Aisha's export,
// made by the app's own export code).
//
//   node scripts/aisha-evidence.mjs
//
// Bundles scripts/aisha-evidence/entry.ts with the app repo's real modules
// (../symetric-native/src) and the sample report's in-memory Supabase
// stand-in, the same way symetric-native/scripts/sample-report/build.mjs
// does. Run it after the sample report is rebuilt and commit what it writes:
// the site build does not have the app repo.
//
// It stops, writing nothing, if a finding no longer reproduces what the app's
// detector stored, or if home.md quotes a figure the data no longer gives.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, "..");
const app = resolve(site, "../symetric-native");
const tmp = join(site, "node_modules", ".cache", "aisha-evidence");
mkdirSync(tmp, { recursive: true });

const tablesPath = join(app, "src/lib/demo/aisha-tables.json");
const { builtFor } = JSON.parse(readFileSync(tablesPath, "utf8"));

// The same stand-ins the sample report uses, for modules that can't run under Node.
const stubs = {
  "@/lib/supabase": join(app, "scripts/sample-report/fake-supabase.ts"),
  // The report's code is loaded for its page-1 findings (loadReportSummary).
  // Nothing is printed, but its imports still have to resolve under Node.
  "@/lib/report/report-font-loader": join(app, "scripts/sample-report/node-font-loader.ts"),
  "expo-print": 'export async function printToFileAsync() { throw new Error("aisha-evidence never prints"); }',
  "@react-native-async-storage/async-storage": "export default { getItem: async () => null, setItem: async () => {}, removeItem: async () => {} };",
  "@react-native-community/netinfo": "export default { addEventListener: cb => { cb({ isConnected: true, isInternetReachable: true }); return () => {}; }, fetch: async () => ({ isConnected: true, isInternetReachable: true }) };",
  "expo-crypto": 'import { randomUUID as r } from "node:crypto"; export const randomUUID = () => r();',
  "react-native": 'export const Platform = { OS: "ios", select: o => o.ios ?? o.default }; export const AppState = { addEventListener: () => ({ remove() {} }) };',
};
const stubPlugin = {
  name: "stubs",
  setup(b) {
    b.onResolve({ filter: /.*/ }, (args) => {
      const stub = stubs[args.path];
      if (stub === undefined) return null;
      return stub.endsWith(".ts") ? { path: stub } : { path: args.path, namespace: "stub" };
    });
    b.onLoad({ filter: /.*/, namespace: "stub" }, (args) => ({ contents: stubs[args.path], loader: "js" }));
  },
};

const bundle = join(tmp, "entry.mjs");
await build({
  entryPoints: [join(here, "aisha-evidence/entry.ts")],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: bundle,
  alias: { "@": join(app, "src") },
  define: { __DEV__: "false" },
  plugins: [stubPlugin],
  logLevel: "warning",
});

const out = join(site, "src/data/evidence.json");
const exportDir = join(site, "public/sample-export");
rmSync(exportDir, { recursive: true, force: true });
// Aisha's timezone, so dates fall on the days the app would put them.
const tz = JSON.parse(readFileSync(tablesPath, "utf8")).tables.profiles[0].timezone;
execFileSync(process.execPath, [bundle, tablesPath, out, exportDir, `${builtFor}T12:00:00`], {
  stdio: "inherit",
  env: { ...process.env, TZ: tz },
});

// The homepage quotes these figures in words; make sure it still says what the data says.
const ev = JSON.parse(readFileSync(out, "utf8"));
const home = readFileSync(join(site, "src/content/home/home.md"), "utf8");
const quoted = [
  `${ev.dizziness.held} of ${ev.dizziness.total} days`,
  ...ev.sleep.summary.map((s) => `${s.difference}`),
];
const missing = quoted.filter((q) => !home.includes(q));
if (missing.length) {
  throw new Error(`home.md no longer matches the data: it doesn't contain ${missing.map((m) => `"${m}"`).join(", ")}`);
}
console.log(`\nwrote ${out} and ${exportDir}`);
