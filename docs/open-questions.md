# Open questions pulled out of live copy

These were sitting as visible `[TODO: ...]` markers in published pages, where site visitors could read them. They've been removed from the copy and tracked here instead. Nothing below is blocking the site being live, but each needs a real answer before the related page can be called final.

## Refund mechanics (guarantee page)

Removed from `src/content/pages/guarantee.md`, along with a "Draft, not yet legal advice" banner that was showing at the top of the page.

Settled 2026-12-26: check in at least twice a day on any 28 of the first 90 days, full refund if it hasn't been useful, no questions asked, claimed within six months (180 days) of buying.

- ~~Whether refund requests are handled directly or pushed through the store refund flow.~~ Settled 2026-12-26: on Android we refund through Google Play; on iPhone, where Apple gives app makers no way to refund, the customer asks Apple first and we pay directly by bank transfer if Apple declines.
- ~~How long someone has to ask.~~ Settled 2026-12-26: six months (180 days) from purchase.

Still undecided:

- Whether Google Play lets a developer refund an order as old as six months. Google's help page states no limit. If it fails, pay directly as on iPhone.
- ~~Whether the support form needs a refund-specific reason option.~~ Added 2026-12-26: the guarantee page links to the form with the refund reason chosen.
- Legal review of the whole guarantee alongside the Terms of Use, by an Australian lawyer, given it interacts with Australian Consumer Law guarantees.

## Medication names in the privacy policy (resolved)

Removed from `src/content/pages/privacy.md`. The question was whether the medication name itself is captured when a user records a medication event.

Answered from the app source (`src/types/marker.ts`, `src/components/MarkerModal.tsx`): there's no separate medication-name field. Each marker has one free-text `label`, auto-prefixed with "Started ", "Stopped ", "Increased to " or "Decreased to " depending on the action, with a placeholder of "e.g. Started 20mg, Increased dosage". So a medication name is stored only if the user types one into that label.

The policy now states this directly. Worth re-checking if the marker model ever gains a structured medication field, since the wording would then be wrong.

## Store listing URLs

`src/content/pages/first-six-weeks.md` has a "Get symetric" button pointing at `#`, with an HTML comment noting real App Store and Google Play URLs aren't available yet. This one is invisible to readers (it's an HTML comment, not rendered text) but the dead button isn't. Same dead link pattern is worth checking across other pages before launch.
