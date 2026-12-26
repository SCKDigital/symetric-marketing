# symetric.app

The website for Symetric, a symptom-tracking app for iPhone and Android. This
repo is the site only. The app, its backend and the live demo are in
`symetric-native`.

**Pushing `main` updates symetric.app within a minute or two** (Vercel project
`symetric-marketing`).

## Stack

Astro and TypeScript, plain CSS with custom properties
(`src/styles/tokens.css`), self-hosted fonts through Fontsource (Figtree, and
Bricolage Grotesque for display). Long pages are Markdown in
`src/content/pages/`, editable through TinaCMS. The forms post to the
`site-forms` function in `symetric-native/supabase/functions/`.

## Commands

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Local server at `localhost:4321` |
| `npm run cms` | Local server with the Tina editor at `/admin` |
| `npm run build` | Build the site to `./dist/` |
| `npm run preview` | Preview the built site |

**Build from PowerShell with the path written `C:\...`.** From Git Bash, where
the drive letter is lowercase, `astro build` finishes without an error and
ships no CSS.

## What is where

| Path | What it holds |
|---|---|
| `src/pages/` | The homepage, `/demo`, `/research`, `/what-it-tracks`, and `[slug].astro`, which renders every Markdown page |
| `src/content/pages/` | The Markdown pages: report, guarantee, privacy, terms, help, the who-it's-for pages, the how-to pages |
| `src/components/` | The homepage sections and shared parts |
| `src/lib/stores.ts` | The App Store and Google Play links. While they are `null`, every "Get the app" ends on "Coming soon" and the waitlist |
| `src/lib/social.ts` | Social account links, hidden while `null` |
| `src/lib/demo.ts` | Where the live demo is hosted |
| `src/lib/research.ts` | The entries on `/research` |
| `src/data/` | Numbers and pictures drawn from the sample, written by `scripts/` |
| `scripts/` | `ninety-days.mjs`, `aisha-evidence.mjs` and `first-pattern.mjs` rebuild `src/data/` from the sample. Rerun all three after the sample report is rebuilt in `symetric-native` |
| `public/` | The sample report PDFs, how-to films, images |
| `.agents/product-marketing.md` | What the product is, who it is for and how it sounds. Read before writing copy |

## Docs

| To learn about | Read |
|---|---|
| Who the site is written for | `docs/persona-aisha.md` |
| What is undecided or waiting | `docs/open-questions.md` |
| What pages exist, why, and what is due next | `docs/sitemap-plan.md` |
| Lessons from comparable apps, and pricing proposals | `docs/market-lessons.md` |
| The reading list behind `/research`, and the prompt for its quarterly review | `docs/research-reading-list.md`, `docs/research-reading-prompt.md` |
| Why the who-it's-for pages name conditions | `docs/who-this-is-for.md` |
| A page written and not yet published | `docs/drafts/` |
| Finished plans and first drafts, kept for history | `docs/history/` |

## Rules that are easy to break

- Public copy says "the sample", never the persona's name.
- No middle dots between terms, no testimonials, no condition named as
  something the app detects.
- A price, a date or a promise on one page is on several. Search for it
  before changing it.
