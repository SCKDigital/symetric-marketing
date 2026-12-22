# Sitemap plan

From the sitemap review of 2026-12-19. The question was whether the site holds everything a visitor could want, checked two ways: against the websites of 12 comparable health apps, and against research on how Gen Z finds and judges health apps.

## Due March 2027

Both were left out of the December build on purpose. Do them before the launch price ends on 31 March 2027, when the site gets its next pass anyway (see the 1 April price change).

### 1. Reviews

- **Why:** Gen Z trusts real customer reviews well above brand claims (Talker Research 2026, n=2,000: 72% against 57%). Almost every comparable site shows some social proof.
- **The rule it has to keep:** no testimonials (brand.md). So no quotes collected and polished by us.
- **What to build:** a link to the App Store and Google Play ratings, with the live rating and count, once the listings exist and have enough ratings to mean something. Until then the site keeps saying the app is new.
- **Blocked on:** public store listings (`src/lib/stores.ts` is still null) and real ratings.
- **Where:** the catch card on the homepage, and the About page.

### 2. What’s new, and what’s next

- **Why:** a dated changelog shows a one-person app is alive. Of the 12 sites, only Bearable has a public roadmap, and its users complain that top requests sit there for years, so promise little.
- **What to build:** one page, `/whats-new`: dated entries in plain words, newest first, and a short "working on next" list with no dates. Linked under About in the footer.
- **Blocked on:** nothing. The first entry can be 2.0.0.

## Built in December 2026

| Page or change | Why |
|---|---|
| `/urgent-help` | Crisis numbers were only in footer small print and the terms. Tap-to-call, verified against each service's own site on 2026-12-19. The app's five (`symetric-native/src/lib/support-lines.ts`) plus Beyond Blue, 1800RESPECT and QLife. Re-check every three months with the app's list. |
| `/help` | The FAQ was five questions on the homepage. Phones, offline, under 18, Apple Health, changing phones, refunds, data. |
| `/accessibility` | Only Clue and THIS WAY UP have one. Lists known limits honestly. |
| `/for-no-diagnosis`, `/for-anxiety`, `/for-mood`, `/for-adhd`, `/for-autism`, `/for-pots`, `/for-hypermobility`, `/for-me-cfs` | Who-it's-for pages, in menu order (widest door first, then mind before body). Strictly non-diagnostic: each ends on what the app won't do. Two were added on 2026-12-22 after the persona review: no diagnosis yet (the site's main audience had no entry in a list of four diagnoses) and hypermobility and EDS (the research page and the sample both lean on it). Mood disorders and autism were added the same day at the founder's request: both are among the groups /for-clinicians says the app is used by. Keep to these eight unless a community becomes a real channel (docs/who-this-is-for.md). In the menu and footer, `/for-your-gp` and `/for-clinicians` sit apart under "For your doctor", and the eight above under "For you": they are for the reader of the report, not the person tracking. |
| Your data: "If someone asks for your data" | Legal requests, and what limits them. |
| "Not a medical device" | Homepage FAQ, For clinicians, footer. Was only in the privacy policy. |
| Footer regrouped, Help in the menu | Five groups. Urgent help is first under Help on every page. |
| Acknowledgement of Country | Footer. Generic wording; could name the Country the business is on. |
| Social links | `src/lib/social.ts`, empty until the accounts are live. |

## Decided against

A blog, a community, careers, partner pages, a status page and comparison pages. None of the 12 sites has a status page or its own comparison pages; the rest don't fit a one-person app.

## To confirm

These are written as below and need the owner's eye, because they are promises or claims about testing:

- **Legal requests** (`your-data.md`): "hand over only what the order names, and tell you unless the law forbade it" is a new commitment.
- **Accessibility known limits**: says neither the site nor the app has been tested end to end with VoiceOver or TalkBack, or independently audited. Correct this if any testing has been done.
- **"Not a medical device"**: plain-language statement only. No claim about TGA status is made anywhere; get advice before adding one.

## Sources

- Comparable sites: Bearable, Visible, Guava, Daylio, How We Feel, CareClinic, Flaredown, Welltory, Clue, Manage My Pain, MoodMission, THIS WAY UP.
- Pew Research Center, April 2026 (health information from social media, n=5,111).
- Rock Health, March 2025 (Gen Z least willing to share health data, n=8,032).
- ReachOut Australia, "Harnessing the feed", 2024 (n=2,078).
- Mozilla *Privacy Not Included, mental health apps, 2023.
- Edelman Trust Barometer: Trust and Health, 2025.
- Nielsen Norman Group, young adults as web users, 2016 (old, still the most rigorous).
- Martinengo et al., BMC Medicine 2019 (wrong crisis numbers in mental health apps).

## Homepage rebuilt in six sections (19 December 2026)

The fourteen sections became six, each showing one thing a visitor asks: the record between appointments (mind and body on one record), track only what you experience (the list and a one-question check-in), from your phone to your doctor's desk (four steps), when someone says "show me" (one finding on report paper), what symetric won't tell you (with the price), and your experience is evidence (founder and three questions). Cut from the homepage, still on their own pages: the Prepare tab (/report), the live demo (/demo), the sample export and deleted week (/your-data), the full FAQ (/help). Phone height went from 17.7 screens to 11.6.
