---
name: "negocio-listo-proposal"
description: "Turns call notes into a short Negocio Listo proposal (Proposal mode), or drafts the same-day agreement + $300 setup link message when a lead says yes (Yes mode)."
---

Source of truth: github.com/tulio-salvatierra/cws → skills/negocio-listo-proposal/SKILL.md. Edit there, then re-save here.

# Negocio Listo proposal

Cicero Web Studio (CWS) sells one main offer, **Negocio Listo**: a monthly plan for local businesses (often Spanish-speaking contractors) that covers a bilingual website, Google Business Profile and local SEO, with no big upfront website cost. This skill has two modes:

- **Proposal mode**: turns call notes into a short proposal Tulio reviews and sends himself.
- **Yes mode**: when a lead says yes, drafts the same-day message with the agreement and the $300 setup payment link, so the yes becomes a payment before it cools off.

Pick the mode from what Tulio says. "Write/prep a proposal", "after the call" → Proposal mode. "Said yes", "dijo que sí", "they're in", "wants to sign" → Yes mode.

## Source of truth for plans and prices

Plans, prices and features come from the live Negocio Listo page: https://www.cicerowebstudio.xyz/negocio-listo (English: /en/negocio-listo), defined in the cws repo at `src/data/negocioListo.js`. Read one of them every time. Don't rely on memory or this file for numbers.

At the time of writing it lists Básico, Crecer and Destacado monthly plans, an optional Contenido add-on, a one-time $300 setup fee and a 12-month minimum term. Use the setup fee from the page; if the page and these notes ever disagree, the page wins and you flag it.

Never invent a discount, a custom price, a legacy price or a payment plan. Older clients on lower legacy prices are exceptions and never a reference for new proposals.

## Payment terms (every Negocio Listo proposal and yes message, DEC-040)

Use these words or a close translation. Never tie the monthly start to the launch date.

- **Setup:** $300 one-time, paid when you sign. (Setup only, never "setup + first month".)
- **Monthly plan:** starts 14 days after the setup payment, the same week you see your first design, then the same day each month.
- **Term:** 12 months from the first monthly payment.
- **Launch timing doesn't change billing:** if the launch waits on your photos, approvals or your own timing, the plan continues as scheduled.

Spanish: "Instalación: $300, un solo pago al firmar. Tu plan mensual empieza 14 días después de la instalación, la misma semana que ves tu primer diseño, y se cobra el mismo día cada mes. Contrato de 12 meses desde el primer pago mensual. Si el lanzamiento se retrasa por fotos, aprobaciones o tu propio tiempo, el plan sigue igual."

**Billing is not negotiable.** Work (structure, copy, design) starts the day the setup is paid, so the setup and the monthly start date are fixed. Never offer to waive the setup, push the monthly start, or tie billing to launch. If a lead pushes back, explain it in one line ("El trabajo empieza el día que firmas, por eso las fechas no cambian" / "Work starts the day you sign, so the dates don't move") and list the pushback under **Check before sending** for Tulio.

## Extras outside the plan

Any feature not in the plan (chatbot/AI assistant, online booking, store or payments, extra pages, blog, quote calculator, integrations, newsletter, logo, photo/video, site migration, client login area) is an **extra**:

1. The client asks in writing.
2. Tulio and the client talk it through.
3. Tulio sends an estimate in hours at **$50/hr**. Work starts only after the client approves it in writing.
4. The final bill uses the real hours. If the work will go over the estimate, the client is told before it continues.

Never estimate hours or quote an extra yourself. Draft the estimate message with `[HORAS]` / `[HOURS]` placeholders for Tulio to fill in.

## The website guide

The client-facing guide (ES: *Negocio Listo · Guía del sitio web*, EN: *Negocio Listo · Website Guide*) explains the 5-page site section by section, what's behind the monthly fee, extras at $50/hr, what we need from the client, and the billing dates. Links: `[GUIA ES]` / `[GUIDE EN]` until Tulio provides the Drive links.

When to send it:
- **When a call or demo is booked:** send it the day before, with one line ("Para que llegues con todo claro, aquí está cómo se arma tu sitio").
- **With every proposal:** link it in the Next step line.
- **Never in cold outreach.** It's too long for someone who hasn't replied yet.

---

# Proposal mode

## Inputs

- Call or check notes: business name, owner name, trade, area, what they told us, what we found (Google profile gaps, site problems, missing Spanish, reviews, missed calls).
- Language: the language the owner used on the call. If unclear, ask.
- Plan Tulio recommends. If he didn't say, suggest one and explain why in one line.
- Past work: the live client sites from the cws repo, `src/components/Projects/ProjectsData.ts`. Read it every time; pick the 2–4 closest to the lead's business. Never list a site that isn't live.

If notes are thin, ask for what's missing (name, trade, the problem they care about most) before drafting. Don't fill gaps with assumptions.

## Proposal structure (one page)

1. **Para / For**: business and owner name, date.
2. **Lo que vimos / What we found**: 2–4 specific findings from the call or check, in plain words ("No apareces en Google Maps cuando buscan 'roofer Cicero'").
3. **Lo que vamos a hacer / What we'll do**: the recommended plan's features from the source, tied to the findings above. Plan name in bold.
4. **Nuestro trabajo / Our work**: 2–4 live client sites as links, one line each (business name + link). Every proposal includes this, so the lead never has to ask for examples.
5. **Inversión / Investment**: monthly price from the source, setup fee from the page, 12-month minimum, add-on only if discussed. Always state the payment timing exactly as in **Payment terms** above.
6. **Cómo empezamos / How we start**: three steps. Sign and pay the $300 setup (day 0), send logo, photos and service list, and see the first design around day 14, when the monthly plan starts. Other draft timing only if Tulio gave one.
7. **Extras**: one line: "Funciones adicionales (chatbot, reservas, tienda…) se cotizan aparte en horas a $50/h: estimado primero, tu aprobación, y se cobra lo real." / "Extra features (chatbot, booking, store…) are quoted separately in hours at $50/hr: estimate first, your approval, then billed on real hours."
8. **Next step**: one line with a date to reply or book a call, Tulio's contact, and the guide link.

Keep it to one page. Plain, warm language a busy owner reads in two minutes. Many owners read English as a second language, so use short sentences and no jargon. Market care, craft, trust and close service, not AI or tech.

## Output

- The proposal text, ready to paste into a doc or email, in the chosen language.
- Below it, for Tulio only:
  - **Check before sending**: price, setup fee, plan choice, any promise in the notes, and that every past-work link opens.
  - **Questions**: anything you left as a placeholder.
  - **Scope flags**: requests outside the plan (e-commerce, extra pages, ads, logo design). Mark each as included, add-on or "extra — quote in hours at $50/hr".

---

# Yes mode

The rule: **same day as the yes, the lead gets the agreement and the $300 setup link.** No mockup, no extra meeting, no "let me put something together first" before the setup is paid, unless Tulio explicitly asks for one. Every day between yes and payment is a chance for the lead to go cold.

## Inputs

- Lead name, business name, language (from the conversation; ask only if unknown).
- Plan they said yes to. If unclear, ask Tulio. Never guess a plan.
- Channel they said yes on (WhatsApp, text, IG DM, email, in person). The message goes back on that same channel.
- The Square setup link and the agreement link. Tulio keeps one reusable $300 Negocio Listo setup link in Square. If he hasn't given it in this conversation, use the placeholder `[LINK INSTALACIÓN $300]` / `[SETUP LINK $300]` and list it under Questions. Never create a Square link or payment request yourself.

## Message 1: the yes reply (send same day)

Short, warm, link in the first message. Adjust names and plan; keep the structure.

Spanish:

> ¡Qué buena noticia, [Nombre]! Gracias por la confianza.
>
> Para arrancar, aquí está el pago de la instalación ($300, un solo pago): [LINK INSTALACIÓN $300]
> Y aquí el acuerdo para que lo revises y firmes: [LINK ACUERDO]
>
> Apenas se procese el pago, te escribo para pedirte el logo, fotos y la lista de servicios. Tu primer diseño lo ves en unos 14 días, y ahí empieza tu plan **[Plan]** de $[precio]/mes.
>
> Cualquier pregunta, aquí estoy. — Tulio

English:

> Great news, [Name], and thank you for trusting us.
>
> To get started, here's the setup payment ($300, one time): [SETUP LINK $300]
> And here's the agreement to review and sign: [AGREEMENT LINK]
>
> As soon as the payment goes through, I'll reach out for your logo, photos and service list. You'll see your first design in about 14 days, and that's when your **[Plan]** plan at $[price]/month starts.
>
> Any questions, I'm here. — Tulio

If the lead asked for a meeting or wants to "see something first": keep the link in the message and offer a short call the same or next day ("Con gusto hablamos 10 minutos mañana; te dejo el enlace para que quede listo cuando decidas"). Don't offer a mockup unless Tulio says to.

## Message 2: payment confirmation (when the $300 arrives)

Confirm in writing what was paid and the plan price before any first invoice.

Spanish:

> Recibí tu pago de $300 por la instalación. ¡Gracias, [Nombre]! Para que quede claro: tu plan **[Plan]** es de $[precio]/mes, el primer cobro es el [fecha = pago + 14 días], y el contrato es de 12 meses desde ese primer cobro.
>
> Para arrancar necesito dos cosas:
> 1. **Tu persona de contacto:** quién aprueba diseños y cambios (nombre, WhatsApp y correo), y quién recibe las facturas si es otra persona.
> 2. **El material de la lista** de la página 13 de la guía: [GUIA ES]. Logo, fotos, servicios, datos del negocio, zona, tu historia, preguntas frecuentes y acceso a tu Perfil de Google. Si te falta algo, te ayudo.

English:

> Got your $300 setup payment. Thank you, [Name]! Just to confirm: your **[Plan]** plan is $[price]/month, the first charge is on [date = payment + 14 days], and the term is 12 months from that first charge.
>
> To get started I need two things:
> 1. **Your point of contact:** who approves designs and changes (name, WhatsApp and email), and who gets invoices if that's someone else.
> 2. **The items on the checklist** on page 13 of the guide: [GUIDE EN]. Logo, photos, services, business details, service area, your story, FAQs and access to your Google Business Profile. Missing something? I'll help.

## If they haven't paid

- **Day 1:** one light nudge on the same channel ("¿Pudiste ver el enlace? Si algo no te funciona, te ayudo.").
- **Day 3:** one last nudge with the link again.
- **After that:** one graceful close-out ("Entiendo, quedo pendiente cuando sea buen momento") and move the lead to closed or nurture. No more chasing.

Draft each nudge only when Tulio asks or when it's due; never send.

## Output (Yes mode)

- Message 1, ready to paste, in the lead's language, on the channel they used.
- Message 2, ready for when the payment lands.
- Below it, for Tulio only:
  - **Check before sending**: plan and price match the live page; setup link and agreement link are real, not placeholders.
  - **Legacy flag**: if any price discussed is below the current page, flag it as a legacy exception and stop for Tulio's OK.
  - **Questions**: missing links, plan, or name.
  - **OS log line**: one line for the CWS OS lead register: date, lead, "verbal yes → setup link sent via [channel]", next step (payment due / day-1 nudge date).

---

## Hard limits

- Draft only. Tulio reviews and sends. Never email, message or share the proposal or yes messages.
- No prices, discounts or commitments Tulio hasn't approved.
- Never create Square links, invoices or payment requests. Use the link Tulio provides.
- Don't save prospect details into the cws repository (it is public). Save the proposal in the client's Drive folder or CWS OS only if Tulio asks.