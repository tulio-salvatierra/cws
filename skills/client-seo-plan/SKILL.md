---
name: "client-seo-plan"
description: "Write a client-facing SEO plan for a CWS client (first 90 days, seasonal prep, how we measure, monthly rhythm, report layout, GBP care) and save it to the client's 05 SEO folder. Use at signing or before launch."
---

# Client SEO plan

Goal: one short doc the client reads in five minutes and comes away knowing what CWS does for their search presence every month, when, and how they'll see results. It sells the monthly plan by showing the work, not by promising rankings. The first one written (Nov 2026) is in that client's `05 SEO` folder; ask Tulio which to use as the model.

This skill writes the plan. The work itself is done by `local-seo-sprint` (setup sprint + monthly cycle) and reported by the "Monthly SEO reports (all clients)" scheduled task. The plan must describe exactly that cadence, never a different one.

## Where it's saved (same place for every client)
Every client's SEO files live in their Drive folder, studio account info@cicerowebstudio.xyz: `Clients/<Business Name>/05 SEO/` (the `Clients` folder). Create `05 SEO` if it's missing. Save as Google Docs:
- `seo-plan-YYYY-MM-DD — <business or trade>`: the client-facing plan (the version sent).
- `keywords-YYYY-MM-DD — <business or trade>`: the keyword research behind it (internal: searches/month with source and date range, findings, page-by-page plan).
- `seo-profile.md` and `baseline-YYYY-MM-DD.md` stay as `local-seo-sprint` defines them.
A newer version is a new dated file; never overwrite or delete an older one. Link the Claude Doc used for drafting at the top of the Drive copy.

## Inputs (check before asking)
Read the client's Drive folder first: `05 SEO/seo-profile.md`, `05 SEO/keywords-*`, `00 CONTEXT.md`, `00 STATUS.md`, plus CWS OS and project memory. Ask only for what's missing:
- Business, contacts who will read it, language (English / Spanish / both)
- Trade, service area, the services they offer and don't offer, the 1-2 money services
- Launch date (or target), what's still pending from the client
- Plan tier (Básico / Crecer / Destacado) so the plan only lists what that tier includes
- Keyword research, if Tulio has done it (use his numbers, source and date range exactly)
- Their busy months, if they've said

## Format
A living doc (Claude Docs) named "Your SEO Plan — <business or trade>", in the client's language, then a copy saved to `05 SEO` (above). Spanish is written as Spanish, never machine-translated. Sections, in this order:
1. **Intro (no heading).** What the plan is, who it's for, the goal in one sentence ("when <customer type> in <area> searches for <service>, you show up and they call"). Say plainly that rankings take time and are never promised.
2. **The first 90 days.** Numbered: research (keywords and competitors, Tulio's own task), build it in (one page per money service, GBP prepared), launch (Search Console submitted, site and GBP linked, baseline recorded), first monthly cycle. Note that missing client items don't block the work (placeholders).
3. **What your customers search** (when keyword research exists). Table: What people type | Searches / month | Page that answers it, with the source and date range, plus 2-3 plain findings.
4. **Seasonal plan.** Table: When customers search | Why | What we prepare, and when. Prep 6-8 weeks before each season. Build rows from the trade (see Seasonal patterns), mark them as a starting plan to be checked against Search Console after launch, and invite the client to tell us their busy months.
5. **How we measure.** Table: Tool | What it tells us | What you see. Search Console, Google Business Profile, calls and form leads, rank tracking (Semrush) only if the client has a project. Same comparison every time: last 28 days vs previous 28 and vs launch.
6. **Your monthly rhythm.** Review on the 3rd, report by the 5th (matches the scheduled task). One improvement per month. Small technical fixes need no client OK; anything in their words or about their business does. GBP upkeep all month.
7. **What each report shows.** Table of sections with blank values: headline, leads, search, close to page 1, Google profile, what we did, one ask.
8. **Google Business Profile care.** Same details everywhere, one post a month, real photos, every review answered, honest review requests that name the service, Google's suggested edits checked.
9. **What we need from you.** Checklist of the client's pending items, plus a bold line on what we never do: promise rankings or dates, buy or fake reviews, publish without their OK.

## Seasonal patterns (starting points; confirm with the client and with Search Console after launch)
- Kitchen hood / exhaust cleaning: steady all year on schedules tied to cooking volume (NFPA 96); fire inspections; new restaurant openings.
- Air duct / HVAC: spring (allergies, pre-summer maintenance) and late summer to fall (before heating season).
- Industrial cleaning: plant shutdown windows; ask the client when their customers shut down.
- Roofing, painting, landscaping, exterior work: late winter prep for spring demand; fall for repairs before winter.
- Plumbing / heating: fall and first cold snaps.
- Restaurants and food: holidays, summer patios, local events.
- Beauty and wellness: holidays, wedding and prom season, New Year.
- Tax and immigration paperwork: tax season starts in January; prep in November.
If the trade isn't listed, write fewer rows and ask the client rather than guess.

## Writing rules
- Short sentences, plain words; many readers use English as a second language. Market care, craft and close service, not AI or tech.
- No invented numbers, search volumes, rankings, prices, timelines or credentials. Example searches in quotes are illustrations unless they come from the keyword research.
- Only list services in the client's plan tier; anything extra is flagged to Tulio as a likely scope change, not written into the plan.
- Use the plan's report day and budget exactly as `local-seo-sprint` defines them.

## Output
- The doc, saved to `05 SEO` as above, then for Tulio only: questions left open, scope flags, and whether the client's `seo-profile.md` needs creating (status `setup`) so the monthly task picks them up after launch.
- Draft only. Tulio reviews and sends it himself.