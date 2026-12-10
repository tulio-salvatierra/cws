---
name: "lead-angle-check"
description: "Check a CWS sales lead's website, Google Business Profile and social presence, then pick the sales angle (no site, unlinked site, weak profile, outdated site, upsell, or no angle). Use on new lead batches or before calling a lead. Send mode: when a prospect says yes to the free 10-minute Google profile check, draft the check they receive."
---

# Lead angle check

Goal: for each lead, know in one line what to pitch and why, backed by what you actually saw. Leads come from the Chicago business-license batches (`source.provider = chicago_business_licenses`) and other sources in CWS OS (`leads` table). Many new licenses belong to businesses that already have a site, or a site that isn't connected to their Google profile; that gap is often the best opener.

## Inputs
- Lead name, address, phone and any `source` notes (website, contact_source, opportunity_hypothesis) from CWS OS. Supabase connector first; read-only unless Tulio says save.
- The Negocio Listo plans and prices from the live page (`src/data/negocioListo.js`).

## Check (about 5 minutes a lead; record only what you saw)
1. **Google Business Profile.** Search the name + address. Note: exists or not, claimed or not if visible, website field (empty / points to their site / points elsewhere), hours present, photo count roughly, rating and review count, last post if shown, name matches the license.
2. **Website.** Search the name + city and the domain if known, even when GBP has no link. Note: found or not, URL, HTTPS, works on a phone, copyright year or last visible update, broken pages or contact form, Spanish when the customers clearly speak Spanish, booking or quote path.
3. **Social.** Facebook / Instagram / TikTok: exists, last post date. Only note what's public.
4. **Ownership signals.** New license at an old address, "new ownership" in reviews, or a name that differs from Google: possible takeover or rebrand.

## Pick the angle (first rule that matches wins; no scores or probabilities)
| # | What you saw | Angle | Pitch |
| --- | --- | --- | --- |
| 1 | New owner or rebrand: Google name, photos or phone are the old business's | Rebrand fix | Update the Google profile and launch a site under the new name (Básico) |
| 2 | No website found anywhere | No website | Website + Google profile (Básico) |
| 3 | Website exists but GBP has no link or links elsewhere | Unlinked site | Free fix as the opener (connect them), then the plan for upkeep and local SEO |
| 4 | No GBP, unclaimed, or missing basics (hours, photos, services) | Weak Google profile | Google profile setup and local SEO (Básico) |
| 5 | Site outdated: no HTTPS, broken on phones, stale for 2+ years, broken contact path, or English-only for a Spanish-speaking clientele | Outdated site | Rebuild on Negocio Listo; show one concrete fix on the call |
| 6 | Site and GBP fine, but few or old reviews, or rating under 4.0 | Reviews | Crecer (review-request system, monthly posts) |
| 7 | Site and GBP fine, reviews fine, but not found for service + city, or no recent posts | Visibility | Crecer or Destacado (posts, FAQ pages, AI search) |
| 8 | Everything in place and active | No clear angle | Don't pitch now. Park for 90 days; recheck if reviews or posts go stale |

If two rules nearly tie, pick the cheaper fix as the opener and note the second as the upsell.

## Output
One table per batch, best openers first (rules 1-4 before 5-7, rule 8 last):
Lead | Angle | What we saw (2-3 facts with links) | Opener line for the call | Upsell

The opener line is one sentence in the owner's likely language (Spanish if the business clearly serves Spanish speakers), naming the specific gap, e.g. "I noticed your website isn't linked to your Google profile, so people who find you on Maps can't see it." Never claim a ranking, a lost-customer number or anything you didn't see.

## Saving (only when Tulio says save)
Merge into the lead's `source` JSON in CWS OS (the column is text holding JSON: `source = (source::jsonb || patch)::text`), keeping every existing key. CEO Today's "Leads this week" reads exactly these fields:
- `angle`: one of `Rebrand fix`, `No website`, `Unlinked site`, `Weak Google profile`, `Outdated site`, `Reviews`, `Visibility`, `No clear angle` (anything else is ignored)
- `website_status`: `none`, `facebook_only`, `ordering_page`, `not_linked`, `links_elsewhere`, `outdated` or `own_site`
- `website`: the URL or a short description of what Google links to (null if none)
- `angle_facts`: the 2-3 facts, as an array of short strings
- `angle_opener`: the opener line; for `No clear angle`, the park note instead
- `angle_upsell`: the plan to pitch, short
- `angle_checked_at`: YYYY-MM-DD
Never change status, contact fields or classification.

## Fastest reliable check
Open each lead's Google Maps listing by place id (`https://www.google.com/maps/place/?q=place_id:<id>` from `contact_source`) in the browser and read the info panel: website link (or the "Add website" prompt), rating, review count, hours. Search results alone don't show the website field. Earlier batch notes can be stale (Nov 2026: two "no site" leads did have sites), so trust the live listing.

## Send mode: the free 10-minute Google profile check
Use when a prospect replied yes to the free check offered in a DM or email ("sí", "dale", "ok send it"). Same day: the check is what turns a reply into a call.

1. Run the Check above on this one business (live listing first). If the first message said they're **not on Google**, there is no profile to review: the check becomes "how you'd show up on Google" (what a new profile needs, what nearby competitors have).
2. Draft one message in their language, short enough to read on a phone:
   - One line of thanks, using their name if known.
   - **3 findings, max**, each a fact you saw + why it costs them customers, in plain words. Good: "Tu perfil no tiene horario, así que Google a veces dice 'puede estar cerrado'." Never a ranking, a lost-sales number or a guess.
   - **1 quick win they can do themselves today** (add hours, add 3 work photos, answer the last review). Giving one away builds trust.
   - One yes/no question that books the 15-minute call ("¿Te llamo mañana a las 4 para enseñarte el resto?"). Exactly one question.
3. No prices, plans, packages or links in this message. Price comes after the call, through `negocio-listo-proposal`.
4. Output for Tulio: business, language, the message, the source for each finding (listing URL or page + date checked), and flags (anything unverified, time words tied to a send date). Draft only; Tulio sends.
5. After the call, hand the notes to `negocio-listo-proposal`.

## Limits
- Read-only research: no contacting, no form fills, no account creation, no purchases.
- Facts only from pages you opened; mark anything unchecked as unknown.
- Don't save lead details into the public cws repository.