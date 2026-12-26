---
title: Support & contact
description: 'Get help with symetric, or get in touch.'
label: Help & contact
---

Most questions are answered on the [help page](/help). If you need help right now, see [urgent help](/urgent-help).

## Get in touch

Use the form, or email [support@symetric.app](mailto:support@symetric.app). One person reads and answers every message, so a reply can take a few days.

<!-- Posts to the app backend's site-forms function (symetric-native repo, supabase/functions/site-forms), which
     stores the message, emails it to support@symetric.app and redirects to
     /thanks/message.

     The reasons are the things other pages send people here for. Their values
     must match REASONS in that function and the contact_messages reason check.
     A link can choose one: /support?reason=refund#contact (BaseLayout's script
     reads it). The "where you practise" field shows for the clinician reason
     only; with no JavaScript it shows for everyone, marked optional. -->

<form class="contact-form" id="contact" method="post" action="https://ovfnewvetuimfqitswdk.supabase.co/functions/v1/site-forms">
  <input type="hidden" name="form" value="contact" />
  <div class="hp" aria-hidden="true"><label>Company <input type="text" name="company" tabindex="-1" autocomplete="off" /></label></div>
  <div class="contact-field">
    <label for="contact-email">Your email</label>
    <input type="email" id="contact-email" name="email" placeholder="you@example.com" autocomplete="email" aria-describedby="contact-email-hint" required />
    <span class="contact-hint" id="contact-email-hint">If you have a symetric account, use the address you sign in with.</span>
  </div>
  <div class="contact-field">
    <label for="contact-reason">What&rsquo;s this about</label>
    <select id="contact-reason" name="reason" required>
      <option value="" selected disabled>Choose one</option>
      <option value="signin">I can&rsquo;t sign in</option>
      <option value="support">Something in the app isn&rsquo;t working</option>
      <option value="access">Something is hard to use</option>
      <option value="refund">A refund under the 28-day guarantee</option>
      <option value="privacy">My data or privacy</option>
      <option value="clinician">I&rsquo;m a clinician or researcher</option>
      <option value="general">Something else</option>
    </select>
  </div>
  <div class="contact-field" data-for-reason="clinician">
    <label for="contact-practice">Where you practise or work (optional)</label>
    <input type="text" id="contact-practice" name="practice" maxlength="200" autocomplete="organization" aria-describedby="contact-practice-hint" />
    <span class="contact-hint" id="contact-practice-hint">For clinicians and researchers. Please leave out anything that identifies a patient.</span>
  </div>
  <div class="contact-field">
    <label for="contact-message">Message</label>
    <textarea id="contact-message" name="message" placeholder="What&rsquo;s going on?" maxlength="5000" required></textarea>
  </div>
  <button type="submit" class="btn btn-primary">Send message</button>
  <p class="contact-hint">Your email address and message are used only to answer you. You aren&rsquo;t added to any list.</p>
</form>

Need to delete your account or your data specifically? That’s quicker done directly in the app. See [how your data is deleted](/privacy#10-deleting-your-account-and-your-data).
