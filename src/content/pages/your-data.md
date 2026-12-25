---
title: "Your data"
description: "Who can see what you log in symetric, where it's kept, what never happens to it, and how to take it with you or delete it."
label: "The honest version"
---

Plenty of apps say "your data never leaves your phone" when that isn't quite true. Here's exactly what happens to what you log, in plain words. The formal version is the [privacy policy](/privacy).

<p class="in-short">In short: it's stored in your own encrypted account, in Sydney. Patterns are calculated on your phone. No AI reads it, nobody buys it, it's used for research only if you say yes, and your clinician sees only what you choose to hand them.</p>

## Who can see what

<div class="who-sees">
<table>
  <thead><tr><th scope="col">Who</th><th scope="col">What they can see</th></tr></thead>
  <tbody>
    <tr><th scope="row">You</th><td>Everything, any time. Lock it with an optional PIN, and someone picking up your phone still can't open it.</td></tr>
    <tr><th scope="row">Your clinician</th><td>Only the report you choose to hand or send them. symetric never sends it anywhere on its own.</td></tr>
    <tr><th scope="row">The people who run symetric</th><td>Your entries, but only to answer a support request you've made, fix a fault, or keep the service secure. Access is limited to named people, and every access is logged.</td></tr>
    <tr><th scope="row">Supabase, which hosts the database</th><td>It stores your entries in Sydney. Its staff may reach the systems from overseas for support and maintenance.</td></tr>
    <tr><th scope="row">Expo, Apple and Google</th><td>A reminder that a check-in is ready, on its way to your phone. Nothing about you or your health.</td></tr>
    <tr><th scope="row">Resend</th><td>Your email address, to send your sign-in link. Nothing about your health.</td></tr>
    <tr><th scope="row">PostHog</th><td>Which screens were opened and whether a check-in was finished. Never your scores, symptoms or patterns. Turn it off in Settings.</td></tr>
    <tr><th scope="row">AI</th><td>Nothing. No entry is ever sent to a language model.</td></tr>
    <tr><th scope="row">Researchers</th><td>Nothing today. From 2027, only if you opt in: see <a href="#research-from-2027">below</a>.</td></tr>
    <tr><th scope="row">Advertisers, insurers, employers, family</th><td>Nothing. It isn't sold or shared, and there are no ads. Only an Australian court order could change that: see below.</td></tr>
  </tbody>
</table>
</div>

The full list of services, and where each one is, is in [the privacy policy](/privacy).

## Where it's kept, and where it's calculated

**In your own encrypted account, in Sydney.** Walled off so no other user can reach it. That's also how your record survives a lost phone.

**Patterns are calculated on your phone.** What moves with what, day-of-week patterns, what follows a poor night: all of it is calculated in the app. Once a week the database also refreshes your baseline, your normal, inside your own account. Nothing is sent anywhere else to be analysed.

**Your PIN isn't stored.** Only a scrambled version of it is, never the PIN itself.

## What never happens

- **No AI summaries.** Every finding is a count you can check.
- **No AI chatbot.** Nothing answers back or gives advice.
- **No AI reading your record.** Patterns are calculated on your phone, with ordinary statistics. [How AI was used to build symetric](/how-ai-was-used).
- **You're never labelled.** symetric shows what changed and when. It doesn't suggest a diagnosis or read a condition into your data.
- **Nothing is sold, and there are no ads.** Your health information goes to one place, the database that stores it.
- **Nothing goes to research without your yes.** See [research, from 2027](#research-from-2027).
- **Reminders say nothing about you.** Only that a check-in is ready.
- **Usage is counted, never what you log.** As in the table: screens opened and check-ins finished, never your scores. Off any time in Settings.
- **No access to your location, camera, contacts, Apple Health, Google Fit or a wearable.**

## Research, from 2027

Nothing you log is used for research today.

In 2027 we plan to look for research partners. We don't know who they'll be yet, and we'll say here when we do. Before anything happens:

- **You'll be asked, and you can answer now.** There's a switch in Settings, under Your data, and it starts off. Turning it on shares nothing until a study has been named to you. Nothing you log is used unless you opt in, and you can change your mind.
- **Your own words stay out.** Notes, event labels and appointment questions are never included.
- **It would be de-identified.** Your name, email address and date of birth are removed before anything leaves your account.
- **Saying no changes nothing.** The app works the same either way.
- **The privacy policy changes first.** You'll be told when it does. [What the policy says now](/privacy#research-from-2027).

How your use of the app is counted is a separate thing, and it never includes what you log: see [analytics](/privacy#14-analytics).

## If someone asks for your data

We don't hand your entries to anyone because they ask: not an employer, an insurer, a family member, or a company.

The one exception is the law itself. Your entries are held in Sydney, under Australian law. If an Australian court order or warrant required it, we would have to comply. We would hand over only what the order names, and tell you unless the law forbade it.

Two things limit what could ever be handed over:

- **Cycle tracking stores dates only.** The date of each Day 1, and nothing else: no predictions and no guesses about phase.
- **Deleted means gone.** What you delete is removed from the database straight away, and from encrypted backups within 7 days. After that it isn't there to be asked for.

## Taking it with you, or leaving

<div class="plain">
  <div class="line">
    <span class="txt"><b>Export your record.</b> One JSON file, or CSV files for check-ins, sleep, patterns, events and body entries, from Settings, any time. See what you'd get: the sample's own <a href="/sample-export/symetric_check_ins_2026-11-14.csv">check-ins</a>, <a href="/sample-export/symetric_patterns_2026-11-14.csv">patterns</a> and <a href="/sample-export/symetric_export_2026-11-14.json">everything in one file</a>.</span>
  </div>
  <div class="line">
    <span class="txt"><b>Delete a period.</b> Removes every check-in, body check-in, body event and sleep log between two dates. Events such as dose changes and cycle dates are deleted one at a time.</span>
  </div>
  <div class="line">
    <span class="txt"><b>Reset your baseline</b> when your normal genuinely changes, so patterns are measured against who you are now.</span>
  </div>
  <div class="line">
    <span class="txt"><b>Delete your account.</b> Everything is permanently removed: entries, patterns, markers and appointment records. Encrypted backups expire within 7 days, and after that nothing can be recovered. <a href="/privacy#10-deleting-your-account-and-your-data">The details</a>.</span>
  </div>
</div>

## Who answers for this

symetric is run by one person, through SCK Digital, a small Australian business. Not a company with investors. If it ever shuts down, you'll get notice and a chance to export everything first: that's in [the terms](/terms#11-suspending-or-closing-your-account), not just a promise. [Who built it](/about).

Questions about your data go to [privacy@symetric.app](mailto:privacy@symetric.app), and get an answer within 30 days. If you're not happy with it, you can complain to the Office of the Australian Information Commissioner or Victoria's Health Complaints Commissioner. [How to complain](/privacy#18-contact-and-complaints).

## Why this page exists

What you log is health information, the most protected kind under Australian privacy law, and the kind you'd least want mishandled. So instead of asking you to trust "we take privacy seriously", this page says exactly what happens.

<div class="cta-row">
  <a class="btn btn-ghost" href="/privacy">Read the full privacy policy</a>
  <a class="btn btn-ghost" href="/support">Ask a question</a>
</div>
