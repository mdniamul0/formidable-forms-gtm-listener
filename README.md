# Formidable Forms GTM Event Listener

**Free Google Tag Manager listener for Formidable Forms tracking. It fires formidable_form_submit after every successful submit, with AJAX on or off, so you can track form leads in GA4, Google Ads and Meta.**

![Formidable Forms GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/formidable-forms-gtm-listener/

---

## What it does

With AJAX submit on, Formidable fires its own `frmFormComplete` event (jQuery and native). With AJAX off, the page reloads and Formidable shows `.frm_message` inside `#frm_form_ID_container`. This listener uses both and pushes:

```js
{
  event: 'formidable_form_submit',
  form_id: '5',
  form_key: 'contactus',
  submit_method: 'ajax',
  page_path: '/contact/'
}
```

Built-in safety:

- One push per submit (jQuery and native events are merged)
- Page reload forms fire once per page, a refresh does not count again
- One copy only when the tag fires twice
- Never sends the visitor's answers

## Install in 6 steps

1. Check your form's submit setting (Form Settings → General → AJAX). Both work.
2. **GTM → Tags → New → Custom HTML.** Paste [`formidable-forms-gtm-listener.html`](formidable-forms-gtm-listener.html), trigger **All Pages**.
3. **Triggers → New → Custom Event**, event name `formidable_form_submit` (add `form_id` equals your ID for one form).
4. **Variables → New → Data Layer Variable**: `form_id`, `form_key`, `submit_method`.
5. Fire your **GA4 event**, **Google Ads conversion** or **Meta Pixel** `Lead` on that trigger.
6. **Preview**, submit a test entry, check one `formidable_form_submit` fires, then **Publish**.

## Files

| File | What it is |
|---|---|
| `formidable-forms-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `formidable-forms-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/formidable-forms-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/formidable-forms-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** adds the form title, field labels, redirect handling, SHA-256 hashed email, phone, name and address from Formidable's own fields, UTM values, every ad click ID, first-party cookies, IP location and a unique `event_id`, ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another tool tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event with AJAX on:** jQuery is not on the page or the form is in an iframe.
- **No event with AJAX off:** the success message must show on the same page (no redirect to a page without GTM).
- **See what Formidable sends:** `jQuery(document).on('frmFormComplete', (e, form, r) => console.log(form, r));`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Formidable Forms is a trademark of its owner. This project is not made by Formidable Forms.
