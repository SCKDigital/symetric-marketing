---
title: "Your data"
description: "Who can see what you log in symetric, where it's kept, what never happens to it, and how to take it with you or delete it."
label: "Who can see what you log, where it's kept, and how to take it with you or delete it."
---

<div class="plain-tiles yd-short">
  <div><b>Kept in Sydney</b><span>In your own encrypted account. No other user can reach it.</span></div>
  <div><b>Read by you</b><span>And by the people who run symetric, only to answer a support request you've made, fix a fault, or keep the service secure. Every access is logged.</span></div>
  <div><b>No AI</b><span>No entry is ever sent to a language model. Patterns are calculated on your phone.</span></div>
  <div><b>Never sold</b><span>No ads. It's used for research only if you say yes, and your clinician sees only what you choose to hand them.</span></div>
</div>

That's the short version. The rest of this page is the detail, in plain words. The formal version is the [privacy policy](/privacy).

## Who can see what

### Can see what you log

<div class="who-sees">
<table>
  <thead><tr><th scope="col">Who</th><th scope="col">What they can see</th></tr></thead>
  <tbody>
    <tr><th scope="row">You</th><td>Everything, any time. Lock it with an optional PIN, and someone picking up your phone still can't open it.</td></tr>
    <tr><th scope="row">Your clinician</th><td>Only the report you choose to hand or send them. symetric never sends it anywhere on its own.</td></tr>
    <tr><th scope="row">The people who run symetric</th><td>Your entries, but only to answer a support request you've made, fix a fault, or keep the service secure. Access is limited to named people, and every access is logged.</td></tr>
    <tr><th scope="row">Supabase, which hosts the database</th><td>It stores your entries in Sydney. Its staff may reach the systems from overseas for support and maintenance.</td></tr>
  </tbody>
</table>
</div>

### See something else, never your health

<div class="who-sees">
<table>
  <thead><tr><th scope="col">Who</th><th scope="col">What they can see</th></tr></thead>
  <tbody>
    <tr><th scope="row">Reminders <span>Expo, Apple and Google</span></th><td>A reminder that a check-in is ready, on its way to your phone. Nothing about you or your health.</td></tr>
    <tr><th scope="row">Sign-in email <span>Resend</span></th><td>Your email address, to send your sign-in link. Nothing about your health.</td></tr>
    <tr><th scope="row">Usage counts <span>PostHog</span></th><td>Which screens were opened and whether a check-in was finished. Never your scores, symptoms or patterns. Turn it off in Settings.</td></tr>
  </tbody>
</table>
</div>

### See nothing

<div class="who-sees">
<table>
  <thead><tr><th scope="col">Who</th><th scope="col">What they can see</th></tr></thead>
  <tbody>
    <tr><th scope="row">AI</th><td>Nothing. No entry is ever sent to a language model.</td></tr>
    <tr><th scope="row">Researchers</th><td>Nothing today. From 2027, only if you opt in: see <a href="#research-from-2027">research, from 2027</a>.</td></tr>
    <tr><th scope="row">Advertisers, insurers, employers, family</th><td>Nothing. It isn't sold or shared, and there are no ads. Only an Australian court order could change that: see <a href="#if-someone-asks-for-your-data">if someone asks for your data</a>.</td></tr>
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

You do all of this yourself, from Settings in the app. No email, no waiting.

<div class="yd-take">
  <div class="yd-acts">
    <a class="yd-act" href="/how-to-export-your-data">
      <b>Export your record</b>
      <span>One JSON file, or CSV files for check-ins, sleep, patterns, markers and body entries. Any time, as often as you like.</span>
      <i>How to export your data</i>
    </a>
    <a class="yd-act" href="/how-to-delete-a-date-range">
      <b>Delete a period</b>
      <span>Removes every check-in, body check-in, body event and sleep log between two dates. Markers such as dose changes, and cycle dates, are deleted one at a time.</span>
      <i>How to delete part of your record</i>
    </a>
    <a class="yd-act" href="/how-to-delete-your-account">
      <b>Delete your account</b>
      <span>Everything is permanently removed: entries, patterns, markers and appointment records. Encrypted backups expire within 7 days, and after that nothing can be recovered.</span>
      <i>How to delete your account</i>
    </a>
    <div class="yd-act">
      <b>Reset your baseline</b>
      <span>When your normal genuinely changes, so patterns are measured against who you are now.</span>
    </div>
  </div>
  <figure class="yd-shot">
    <div><img src="/how-to/delete-your-account.jpg" alt="The Your data group in the app's Settings: Export my data, Delete a date range, Reset baselines, Privacy policy and Terms of use." width="720" height="1558" loading="lazy" /></div>
    <figcaption>Settings in the app, on the sample: 90 days of made-up check-ins, not a real person's.</figcaption>
  </figure>
</div>

See what an export holds, from the sample: its [check-ins](/sample-export/symetric_check_ins_2026-11-14.csv), its [patterns](/sample-export/symetric_patterns_2026-11-14.csv) and [everything in one file](/sample-export/symetric_export_2026-11-14.json). What deleting does to backups is in [the privacy policy](/privacy#10-deleting-your-account-and-your-data).

## Who answers for this

symetric is run by one person, through SCK Digital, a small Australian business. Not a company with investors. If it ever shuts down, you'll get notice and a chance to export everything first: that's in [the terms](/terms#11-suspending-or-closing-your-account), not just a promise. [Who built it](/about).

Questions about your data go to [privacy@symetric.app](mailto:privacy@symetric.app), and get an answer within 30 days. If you're not happy with it, you can complain to the Office of the Australian Information Commissioner or Victoria's Health Complaints Commissioner. [How to complain](/privacy#18-contact-and-complaints).

<div class="cta-row">
  <a class="btn btn-ghost" href="/privacy">Read the full privacy policy</a>
  <a class="btn btn-ghost" href="/support">Ask a question</a>
</div>
