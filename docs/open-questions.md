# Open questions

The one list for the website. If something is undecided, waiting on someone
or needs the owner's eye, it goes here and nowhere else; other docs point
here. Take an item out when it is settled, and say where the answer now
lives.

This file began as the questions pulled out of live copy, where visitors
could read them as `[TODO: ...]` markers. On 26 December 2026 it took in the
"To confirm" list from `sitemap-plan.md`, what was left of the September copy
plan, and one-line pointers to the proposals in `market-lessons.md`.

The app's list is `symetric-native/docs/open-decisions.md`.

## Needs the owner's decision

- **The five proposals in `market-lessons.md`** ("Proposals waiting on a
  decision"): a later price rise for new buyers, a free first 30 days in
  place of the guarantee, restating the launch offer if the stores open late
  (decide by the end of January 2027), the go-to-market steps, and leaving
  institutions alone. The evidence and the costs of each are in that file.
- **Renaming "the 28-day guarantee".** It reads as 28 days to claim. The
  condition is 28 of the first 90 days, with six months to ask.
- **Cycle wording.** `/what-it-tracks` says the app doesn't "read anything
  into the date". Since November 2026 the app compares a person's scores in
  the days around a logged Day 1, and lists cycle lengths in the report. It
  still predicts nothing. Decide whether the line stays, or says what the app
  does.
- **Acknowledgement of Country.** The footer's wording is generic. It could
  name the Country the business is on.
- **Privacy wording for the site's own forms.** What the waitlist and contact
  forms collect and where it goes was raised in the December forms review and
  not settled.

## Needs a lawyer or outside advice

- **The guarantee, read with the Terms of Use**, by an Australian lawyer. A
  money-back offer sits alongside the Australian Consumer Law guarantees, and
  it is not settled whether mandatory warranty wording applies.
- **"Not a medical device."** The site makes a plain-language statement and
  no claim about TGA status. Get advice before adding one.
- **Legal requests** (`your-data.md`): "hand over only what the order names,
  and tell you unless the law forbade it" is a commitment made in December
  2026. It needs the owner's eye, and a lawyer's.

## Needs checking

- **Whether Google Play lets a developer refund an order as old as six
  months.** Google's help page states no limit. If it fails, pay directly, as
  on iPhone.
- **Whether Apple's refund tools work for a paid download** at all.
- **Accessibility known limits** (`accessibility.md`): the page says neither
  the site nor the app has been tested end to end with VoiceOver or TalkBack,
  or independently audited. Correct it if any testing has been done.
- **The research still to check by hand** in `market-lessons.md` (company
  accounts, the Crowdcube page, Australian payers).

## Waiting on something else

- **Store links.** `src/lib/stores.ts` is `null` until the listings are
  public. Until then every "Get the app" ends on "Coming soon" and the
  waitlist. `first-six-weeks.md` carries an HTML comment about this.
- **Social links.** `src/lib/social.ts` is empty until the accounts exist.
- **Reviews.** A link to the stores' own ratings, once there are enough to
  mean something. Due March 2027 (`sitemap-plan.md`).
- **`/whats-new`.** Written in `docs/drafts/whats-new.md`. Check every line
  against the build that ships, then publish. `market-lessons.md` says before
  launch, not in March.
- **The clinician case study** promised on `/about`.

## Missing files

- An Open Graph image (1200 by 630) and a PNG favicon with an
  `apple-touch-icon.png` (180 by 180). Both are `TODO` comments in
  `src/layouts/BaseLayout.astro`.

## Recurring

- **Crisis numbers on `/urgent-help`** every three months, with the app's
  list. Last verified 19 December 2026. Next due mid-March 2027.
- **The reading list on `/research`** every three months, with
  `docs/research-reading-prompt.md`. Searched 19 December 2026.
- **1 April 2027:** the launch price ends. Every place it is stated changes
  that day.

## Settled, kept so the answer can be found

- **Refund mechanics** (settled 2026-12-26). Check in at least twice a day on
  any 28 of the first 90 days; full refund if it hasn't been useful, no
  questions asked, claimed within six months (180 days) of buying. On Android
  we refund through Google Play. On iPhone, where Apple gives app makers no
  way to refund, the customer asks Apple first and we pay directly by bank
  transfer if Apple declines. The guarantee page links to the support form
  with the refund reason chosen. Written in `src/content/pages/guarantee.md`.
- **Medication names in the privacy policy.** A marker has one free-text
  label and no separate medication field, so a medication name is stored only
  if the person types one. The policy says so. Re-check if the marker ever
  gains a structured medication field.
