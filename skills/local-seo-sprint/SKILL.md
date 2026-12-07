---
name: "local-seo-sprint"
description: "Local SEO sprint for CWS clients: one-time setup sprint and the monthly cycle, tracked per client in their Drive 05 SEO folder."
---

# Local SEO sprint

Goal: get each client's 1-2 money services ranking in their city, then keep it moving monthly without breaking the $50/h floor. Works for any CWS client website; everything is tracked per client. Ship the smallest end-to-end version; no dashboards or new systems.

## Where client info lives (Google Drive, studio account info@cicerowebstudio.xyz)
Each client's folder `Clients/<Business Name>/` (the `Clients` folder) holds everything for that client:
- `05 SEO/seo-profile.md` — the client's registry entry, one `field: value` per line: slug, client, site, plan, status (`setup` / `active` / `paused` / `ended`), city/area, money services, languages, GBP access, Search Console, Semrush project, notes. Use `?` for unknowns; never guess. Never delete a profile.
- `05 SEO/baseline-<YYYY-MM-DD>.md` — written once; each month appends a dated section. Never start a second baseline for the same client.
- `05 SEO/keywords-<YYYY-MM-DD> — <client>` — keyword research (searches/month with source and date range, findings, page-by-page plan). Read it before choosing target keywords; new research = a new dated file.
- `05 SEO/seo-plan-<YYYY-MM-DD> — <client>` — the client-facing SEO plan (`client-seo-plan` skill). The monthly cycle follows its rhythm (review on the 3rd, report by the 5th).
- `00 STATUS.md` (handoff skill) and `00 CONTEXT.md` (client context) sit at the folder root.
- The list of SEO clients = every `05 SEO/seo-profile.md` in the Clients folder. The monthly scheduled task "Monthly SEO reports (all clients)" (3rd of each month) reports on every profile with `status: active`, nothing else.
- Find a client's folder by `client_projects.links.drive_folder` in CWS OS, else by name under the Clients folder (treat & / and as equal). If the Drive connector shows a different owner than info@cicerowebstudio.xyz, stop and ask Tulio to reconnect Drive with the studio account.
- Edit a file by reading it, then saving the full updated content back to the same file (don't create a duplicate). If the connector can't write, give Tulio the full file to upload.
- **One-time migration:** the old registry was `claude/seo/clients.md` (+ `claude/seo/<slug>/baseline-*.md`) in the CWS planning Project. If a client has no `seo-profile.md` in Drive but has a row there, copy the row and baseline into `05 SEO/` first (content unchanged), then mark the old row `moved to Drive <date>`. Don't delete the old files.

## 0. Pick the client and mode
1. Open the client's Drive folder and read `05 SEO/seo-profile.md` (migrate first if needed, see above).
   - **No profile (new client):** create `05 SEO/seo-profile.md` with status `setup` and whatever is known; ask only for what's missing (Inputs below). Mode = setup sprint.
   - **Status `setup`, or no baseline in `05 SEO/`:** setup sprint (steps 1-5).
   - **Status `active` and a baseline:** monthly cycle (step 6).
   - **`paused` / `ended`:** stop and tell Tulio.
2. Setup sprint is once per client, covered by the setup fee. Monthly cycle has a hard budget of 2.5 h/client/month including the 30-min edit cap; if a request won't fit, flag it as a likely scope change and stop for Tulio.

## Inputs (ask only for what's missing)
Check the client's `seo-profile.md`, `00 CONTEXT.md`, `00 STATUS.md`, project memory and docs first.
- Client name + slug, live domain, repo (or 'no repo / not our stack')
- City/region, service area, the 1-2 money services
- Current service lineup: what they DO and DON'T offer
- Booking URL / phone / contact method
- Languages: English only, or EN + ES (and who supplies the Spanish copy)
- GBP: exists and we have access / exists, no access / doesn't exist
- Search Console access (yes/no); Semrush project name (if any)
Write every answer back to `seo-profile.md`.

## Guardrails (always)
- No purchases: no Semrush units/trials/plan restarts, no ads, no domains, no paid citation services.
- Never type passwords or create accounts. If the built-in browser isn't signed in, open the login page and ask Tulio to sign in, then continue. In unattended runs, record 'no data: not signed in' and move on.
- GBP and anything public: show the exact change list and get an explicit OK before saving. Ask about conflicts (hours, founding year, service area) instead of guessing.
- Code: branch + draft PR. Ask before pushing unless already told go. Never merge or deploy to production.
- Client repos may be public: never commit client private details (contacts, contracts, internal notes). Client-facing review pages go to `cws-review`, not a repo (see `client-design-picker`).
- Copy: use the client's own text where it exists. Any copy Claude writes is a draft, marked as such in the PR body, and needs Tulio/client OK before the PR leaves draft. SEO suggestions on client-owned text go in handoff notes.
- Don't invent prices, timings, guarantees, licenses, years in business, metrics or claims. Reuse only what the site/client states. Flag trademarked service names for confirmation.
- Spanish is written as its own copy, never machine-translated. If no Spanish copy is supplied, ship English only and list Spanish as a follow-up.
- Reviews: ask customers for honest reviews only. No scripted wording, no incentives, no asking only happy customers.
- Never mix clients: one client's data, drafts and docs stay in that client's files.

## 1. Baseline
1. Semrush MCP (`projects`, then `position_tracking`). On `no_api_units`, don't retry; use the built-in browser: request access to semrush.com, go to semrush.com/projects, open the project's Position Tracking link (`/tracking/landscape/<campaign>.html`), then 'View all keywords' (Overview).
2. If there's no Semrush project, don't create one; ask Tulio. Fallback: Google the money service + city in a clean window and note where the client appears (organic and map pack).
3. Record per keyword: position, KD, local volume, ranking URL. Plus visibility, avg position, top 3 competitors.
4. Key signal: keywords ranking on the homepage instead of the service page usually means a canonical/SPA problem (step 2).
5. Quick technical check: robots.txt allows crawl, sitemap.xml exists and lists service URLs, Search Console access (yes/no), NAP (name/address/phone) identical on site footer, contact page and GBP.
6. If Search Console access exists (built-in browser, read-only): last 28 days clicks, impressions, avg position, top queries/pages.
7. Save as `05 SEO/baseline-<YYYY-MM-DD>.md` in the client's Drive folder.

## 2. Fix the site
If there's no repo or it isn't a stack CWS controls, skip the code: write the changes below as a change list in the baseline doc and stop there.

Otherwise clone the repo and read its instructions (CLAUDE.md, AGENTS.md, README, SEO notes). Then:

**Canonical/meta in raw HTML.** For client-rendered SPAs (Vite/React), fetch a service URL's raw HTML. If the title/canonical are the homepage's, add a post-build step that writes `dist/<route>/index.html` per route with its own title, description, canonical, og/twitter tags. Keep titles/descriptions in one plain data file (no imports) that both the client SEO component and the script read. Vercel serves the static file before the catch-all rewrite. Make the script throw if a tag isn't found.

**Focused service pages** (the 1-2 money services):
- Title `<Service> in <City>, <ST> | <Brand>` (<=60 chars); description <=160 with city + benefit + the CTA verb that fits the business (Book online / Call for a quote / Get a free estimate).
- H1 = service; subhead = 'in <City>, <ST>' (or the service area).
- Sections, adapted to the business type:
  - intro: experience, location or service area, who it's for
  - key facts (known facts only): duration or turnaround, what's included, how often
  - how it works, step by step
  - comparison with the sibling service (cross-linked), if there is one
  - after the service: aftercare for treatments; care, warranty or what to expect for home and trade services
  - 6 FAQs, including 'Where are you located?' or 'What areas do you serve?'
  - related services
- CTA in the hero, mid-page, and after the FAQ; a tracked tap-to-call link.
- Bilingual clients with supplied Spanish copy: a separate ES route per page with its own meta, plus `hreflang` en/es/x-default on both versions.

**Internal links:** every other service page links to the money pages (inline + a related-services block). The homepage links to them high on the page.

**Tracking:** push a `booking_click` (or `lead_click` for quote-based businesses) dataLayer event with `booking_source` (`service:<slug>:<spot>`) and `booking_method` (online/phone). Remind Tulio to add the GTM trigger.

**Schema:** LocalBusiness (most specific subtype) on the homepage with NAP, hours and area served, matching GBP exactly. Service schema with name + url on service pages. Remove page-specific JSON-LD (FAQ, Service) on route change so it doesn't leak across SPA routes.

Run lint + build. Note but don't fix unrelated issues (heavy images/fonts): flag them as follow-ups.

## 3. Preview
- Commit with the session attribution lines. Shallow clones: `git fetch --depth=1 origin main` before pushing.
- `gh pr create` may fail (GraphQL blocked). Use REST: `gh api repos/<owner>/<repo>/pulls -f title=... -f head=... -f base=main -F draft=true -F body=@file`.
- If the stop hook says 'no remote branch' after a push, add a fetch refspec for the branch and `git branch -u origin/<branch>`.
- Vercel: `list_deployments` by branch, then `web_fetch_vercel_url` on a service URL to verify raw title + canonical (+ hreflang if ES). Use `get_access_to_vercel_url` for a share link and check the render in the browser (headings, internal links, CTAs, console errors). Claude's WebFetch can't reach most client domains; for production checks use `curl -sSL` on Tulio's machine.

## 4. Google Business Profile
**No GBP yet:** don't create it. Draft the full profile in the baseline doc (primary + secondary categories, services, description, hours, storefront vs service-area, links) and hand creation and verification to the client/Tulio. Continue once access is shared.

**GBP exists, no access:** draft the change list and ask Tulio to request manager access.

**GBP with access:**
1. Browser: business.google.com/locations (request access to business.google.com, accounts.google.com, google.com). Tulio signs in if needed.
2. The editor runs in an iframe. Open it directly for clean reads/edits:
   - Info: `https://www.google.com/local/business/<id>/editprofile/info?hl=en`
   - Services: `https://www.google.com/local/business/<id>/editprofile/services?hl=en`
   (Get `<id>` from the 'See your profile' link `/n/<id>/profile`.)
3. Compare against the site: categories, services, description, hours, phone, website, menu/services link, booking link, social links, opening date, NAP.
4. Propose one change list and get OK (AskUserQuestion). Typical:
   - Remove services they no longer offer
   - Add missing services as custom services with <=300-char descriptions; add Google's preset for the money service if one exists
   - Rewrite description (<=750, no URLs/phone): lead with money services, list only real services, experience, area served, languages spoken if bilingual
   - Menu/services link -> /services page
5. Editing tips: click by `find` refs, not coordinates (layout shifts). Delete flow = open service -> 'Delete service' -> confirm 'Delete'; re-`find` refs each step. Description/link edits show 'pending review' (~10 min).
6. Don't post review replies or Posts without approved exact text.

## 5. Log and hand off (setup sprint)
- Update the client's baseline doc with: PR link, preview verified date, GBP changes, items left unchanged and why, and a recheck date (30 days after merge).
- Update `seo-profile.md`: fill the blanks you learned and set status `active` once the client is on a monthly plan (Tulio confirms). From then on the monthly task picks the client up automatically.
- Update the client's `00 STATUS.md` (handoff skill format) with the SEO outcome and next steps.
- Remind Tulio to log hours on the client's project in Operations (whole hours).
- Final reply: what changed; blockers list (real vs waiting on client/Tulio, smallest action to clear each); next ranking levers (merge, request indexing in Search Console, honest reviews, homepage H1/title).

## 6. Monthly cycle (Negocio Listo, <=2.5 h per client)
Run separately for each client; never mix clients.
1. Rankings: same keywords as the baseline (Semrush MCP, else built-in browser, else the fallback check).
2. Built-in browser, read-only, where the profile says we have access: Search Console (last 28 days clicks, impressions, avg position, top queries/pages) and GBP (new reviews, performance numbers, Google-suggested edits).
3. Append a dated `## YYYY-MM` section to the client's baseline doc: changes vs last month and vs baseline, top movers, data gaps. Don't create a new doc.
4. Draft for approval (nothing goes live without OK): one GBP Post and replies to new reviews.
5. Pick ONE improvement for the month that fits the budget (fix a slipping page's title/description, add an FAQ the client confirmed, add a missing GBP service, fix a NAP mismatch). In unattended runs, recommend it only; code changes follow steps 2-3 when Tulio says go.
6. Draft a 5-line client update (what we did, what moved, what's next) in the client's language from the profile. Tulio sends it.
7. Log hours used, fill any profile blank you confirmed, and flag anything requested beyond the plan as scope: correction / included revision / likely scope change / unclear.