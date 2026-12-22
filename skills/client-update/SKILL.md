---
name: client-update
description: Write a short, plain-language update for a Cicero Web Studio client (Spanish or English) from their project status doc — welcome + payment schedule, payment brief, progress, launch plan, Google Business Profile, what we need from them, what's next. Use when Tulio says to update a client, send the monthly note, or after the handoff skill flags a client message as due.
---

# Client update

Cicero Web Studio (CWS) clients are busy local business owners. Many speak English as a second language. This skill turns the internal project status into a message they'll actually read, and that shows the care behind the monthly plan.

## Source

Read the client's status doc first: `Clients/<Business Name>/00 STATUS.md` in the studio's Google Drive (the file the `handoff` skill maintains). If you can't reach Drive, ask Tulio to paste it. Use only what the doc and this conversation say. Never invent progress, numbers or dates.

Payment amounts and dates come only from the client's agreement and payment schedule (the `client-care` skill reads them from CWS OS), or from Tulio.

If Tulio wants real numbers (calls, Google views, visits) and you have read access to the source (Google Business Profile, analytics), pull them and say which dates they cover. If you don't have the numbers, leave them out. Don't estimate.

## Pick the type

- **Welcome + schedule** (right after the $300 setup payment): thanks for the setup payment, what happens in the first 14 days, the payment schedule (first 3 dates and amounts, then "the same day every month until <last date>"), how to pay, and the one thing we need first.
- **Payment brief** (each time a monthly payment arrives): one thank-you line confirming the amount, the month it covers and month N of the term; 2–3 lines on how the project is doing (what got done since the last brief, one verified result if there is one); one ask if needed; the next step and the next payment date and amount.
- **Progress update** (during setup or build): what's done, what we need from them, what's next.
- **Monthly note** (care plan, no payment that month, e.g. prepaid or paused): what we did this month, one result or observation if verified, one suggestion, and anything we need.
- **Launch plan** (site built, launch waits on the client, e.g. business registration): what's done, the steps between now and launch in order (business details on the site, social links, Google Business Profile, launch), what we need from them and when, and what billing does until launch. No new prices.
- **Need something** (blocked): the one thing we need, why it matters, and the easiest way to send it.
- **Payment reminder** (a payment is late): friendly, short, no blame: the amount, the date it was due, how to pay, and "if you already sent it, thank you, just let me know". No project news in the same message.

## Google Business Profile

Negocio Listo sells the website and the Google Business Profile together, so every update
that touches launch or monthly care says where the profile stands. Read its status from the
status doc (or ask Tulio); never guess it.

- **Status, in their words:** not started / waiting on them / set up, waiting for Google to
  confirm / confirmed and live / cared for monthly. Say what it does for them ("so customers
  find you on Google Maps and Search").
- **Before setup, what we need from them:** the official business name exactly as registered
  (Google rejects extra words in the name), the business phone and email customers will use,
  the service area (towns or zip codes) and whether customers visit them or they go to
  customers (if they go to customers, the address stays hidden), hours, and a few real job
  photos. A brand-new business usually needs its registration filed first.
- **Verification:** Google usually asks the owner to prove the business is real, often with a
  short video showing equipment, a work vehicle or signage plus a business document (such as
  the registration papers). Video calls run on weekdays only. Tell them ahead so they can plan
  it, and offer to do it with them.
- **After it's confirmed:** we link the profile and the website both ways, add services and
  photos, and from then on the monthly note can include one profile result (calls, views)
  only if Tulio has the real numbers and their dates.
- Never promise a ranking, a position on Maps or a date Google will confirm the profile.

## Message rules

- Language: the client's language. If the status doc doesn't say, ask Tulio.
- Length: WhatsApp or text 3–5 short lines; email 5–8 short sentences plus up to 3 bullets. A Welcome + schedule may add a short schedule list.
- Start with what got done (or the thank-you, for Welcome and Payment brief), then what's needed from them (bold, one ask at a time if possible), then the next step.
- Name the work in their words: "tu página de servicios", not "the services route". No jargon (SEO, schema, deploy, DNS). Say what it does for them ("para que te encuentren en Google Maps").
- Warm and personal, from Tulio. Care, craft, trust. No AI or tech talk.
- No promises about rankings, leads or dates unless the status doc records them as agreed.
- Only thank a client for a payment Tulio has confirmed arrived. If it isn't confirmed, write a Payment reminder or nothing.
- No upsells inside a Payment brief unless Tulio asks for one.
- If the client asked for something outside their plan, don't say yes or no in the update. Flag it to Tulio as: correction / included revision / likely scope change / unclear.

## Output

1. The message, ready to copy, with an email subject line if it's an email.
2. For Tulio only:
   - What it's based on (status doc date, agreement/payment schedule, any data source and its dates).
   - Google Business Profile: where it stands and whether the message covers it.
   - Anything to check before sending (asks, promises, amounts, scope flags).
   - Suggested line to add to the status doc's "Done" or "Open questions" after it's sent.

## Hard limits

- Draft only. Tulio sends. Never email, text, WhatsApp or post for him.
- Never include passwords, card or account numbers in the message. Amounts and due dates from the agreement are fine in Welcome + schedule, Payment brief and Payment reminder. Payment links only if Tulio gives them.
- Don't save client details into the cws repository (it is public).