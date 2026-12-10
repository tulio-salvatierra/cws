---
name: "new-client-setup"
description: "Set up a new CWS client in the CWS OS database, Google Drive (incl. the SEO profile and status doc in the client folder) and client review pages, or reconcile them. Use when Tulio starts a project for a new customer or asks to sync/reconcile clients."
---

# New client setup + reconcile (Cicero Web Studio)

Keep it lean: solo operator, only what's needed.

## Ground rules
- **CWS OS database owns the records** (who the client is, project status, scope, pricing). **Google Drive owns the files.** Never infer or change a status from Drive.
- The join key between them is the Drive folder URL stored in `client_projects.links.drive_folder`. Never match on names alone ("&" in the DB vs "and" in Drive is a common mismatch).
- Do not modify the database schema. Inserts/updates only.
- The Google Sheets CWS Client Dashboard is no longer written to; the OS replaces it.
- **SEO profile + status live in the client's Drive folder:** `05 SEO/seo-profile.md` (the client's registry entry; the monthly SEO reports run on every profile with `status: active`), `05 SEO/baseline-*.md`, and `00 STATUS.md` at the folder root. The profile's slug matches `client_projects.slug`. Only Tulio's confirmation sets a profile to `active`. (The old `claude/seo/clients.md` in the CWS planning Project is retired; see local-seo-sprint for the one-time migration.)
- **Client-facing pages** (design pickers, review pages) are never Claude artifacts (they need a Claude login) and never go in the public `tulio-salvatierra/cws` repo. They live in the `cws-review` Vercel project and are served at `https://www.cicerowebstudio.xyz/review/<slug>` (see the `client-design-picker` skill, Publishing).
- If a database call fails with a permission error, stop that step, say so, and finish the Drive and Project steps; don't guess database state.

## References
- Supabase project: `cws-os-staging` (id `ddbhxqkckzpwzwvnoxqt`)
- Workspace id: the CWS workspace id (read it from `workspace_members`)
- created_by (Tulio's auth user): Tulio's auth user id — read it from existing `clients.created_by` rows
- Drive account: **info@cicerowebstudio.xyz**; the `Clients` folder
- Review pages: local folder `~/CWS/cws-review` on Tulio's Mac (git-excluded), Vercel project `cws-review` (team t00lio's team), deployed by Tulio with `npx vercel --prod`
- Allowed values:
  - `clients.status`: active | inactive
  - `operations_projects.project_type`: website_build | website_refresh | photography_video | marketing_support | other
  - `operations_projects.status`: setup | in_progress | waiting_on_client | waiting_on_cws | completed | paused
  - `client_projects.stage`: prospect | discovery | build | review | launched | paused | ended
  - SEO profile `status`: setup | active | paused | ended

---

## Mode A — New client

### 1. Gather inputs (one message, only what's missing)
Business name (used as the folder name), contact name, email, phone, preferred language (Spanish or English — drives the docs' language), project name, project type, services in scope (web, SEO/GBP, photo/video, AI automation, branding), plan (Negocio Listo tier, or one-off).

**Point of contact (always):** one decision-maker who approves designs and changes (name, WhatsApp/phone, email), plus a backup if they have one, the channel they prefer, and the billing contact if it's a different person. Only the decision-maker's approval counts as approval; feedback from anyone else is input, not a yes. Write all of this into the brief and into `00 STATUS.md` under Key facts.

If the scope includes SEO/GBP or a Negocio Listo plan, also ask (only what's missing): website/domain (or 'not built yet'), city/service area, the 1-2 money services, GBP status (exists + access / exists, no access / none), Search Console access, Semrush project name.

### 2. Preflight
- Get metadata for the Clients folder. If it isn't found or the owner isn't info@cicerowebstudio.xyz, the connector is on Tulio's personal account — stop and ask Tulio to reconnect Google Drive with the studio account.
- Query `clients` for a similar name (ilike) and the same email. If a match exists, reuse it — never duplicate.
- Search Drive: `parentId = '<Clients folder id>' and mimeType = 'application/vnd.google-apps.folder'`. If a folder exists, reuse it and only add what's missing.
- If the client's folder exists, check for `05 SEO/seo-profile.md` and `00 STATUS.md`. Reuse them — never duplicate.

### 3. Drive
Create `Clients/<Business Name>` with subfolders:
- `01 Docs` — briefing, proposal, contracts, invoices
- `02 Brand` — logos, color/type specs, brand assets
- `03 Website` — copy, sitemap, screenshots, site exports
- `04 Media` — photos, video, raw and edited
- `05 SEO` — SEO profile and baselines (create only if SEO/GBP or a Negocio Listo plan is in scope)

At the folder root, create `00 STATUS.md` (handoff skill structure: Snapshot, Key facts, Decisions, Done, Open questions, Next steps, Links) with today's setup as the first Done entry.

In `01 Docs`, in the client's language:
- **Briefing de proyecto — <Business Name>** / **Project Brief — <Business Name>**: business overview, contact, services in scope, goals, audience, pages/deliverables, open questions.
- **Propuesta de trabajo — <Business Name>** / **Proposal — <Business Name>**: scope, deliverables, timeline, pricing (leave pricing blank for Tulio), next steps.
Use an existing client's briefing/proposal docs (ask Tulio which) as the structural template (copy and clear client-specific content) rather than writing from scratch.

Upload anything Tulio attached into the matching subfolder. If an attachment arrives empty, say so and ask him to re-attach.

**Asset intake (website builds and Negocio Listo).** Add this checklist under Open questions in `00 STATUS.md`. It's the same list as page 13 of the client guide, so the client and Tulio track the same items. Tick an item when its file lands in Drive:
logo · service/product list · work photos · owner/team photos · business details (exact name, address, phone, email, hours) · service area · short story · FAQs · Google Business Profile access · reviews to feature.
Also record the access CWS needs: domain/registrar, old site (if any) and social links. Billing doesn't wait for assets: if items are missing, the plan still runs on its dates (DEC-040).

### 4. CWS OS database (one transaction)
1. Insert `clients` (workspace_id, name, contact_email, contact_phone, status 'active', created_by).
2. Insert `operations_projects` (workspace_id, client_id, name, project_type, status 'setup', created_by).
3. Insert `client_projects` (slug = kebab-case business name, client_name = contact name, business_name, stage 'discovery', scope from inputs, links = {"drive_folder": <folder URL>, "brief": <doc URL>, "proposal": <doc URL>}).
Show Tulio the rows before running the insert.

### 5. SEO profile (only if SEO/GBP or a Negocio Listo plan is in scope)
1. Create `05 SEO/seo-profile.md` in the client's folder, one `field: value` per line: slug = the `client_projects.slug`, client, site, plan, status `setup`, city/area, money services, languages, GBP access, Search Console, Semrush project, notes. Use `?` for unknowns.
2. Add `"seo_profile": <file URL>` and `"status_doc": <00 STATUS.md URL>` to `client_projects.links` in the same update as step 4.
3. Offer the next step in one line: run the `local-seo-sprint` setup sprint now, or once the site is live. Don't start it unasked.

### 6. Design review page (only if a website build is in scope)
Offer in one line: build the client's design picker with the `client-design-picker` skill once their references are in. When built, it gets an unguessable slug and is published to `https://www.cicerowebstudio.xyz/review/<slug>` via `cws-review` (Tulio runs one deploy command). Add `"review_page": <that URL>` to `client_projects.links`. Never share a claude.ai artifact link with a client.

### 7. Report
Folder link, doc links (incl. `00 STATUS.md`), the three DB row ids, the SEO profile (if added), and anything still needed from Tulio.

---

## Mode B — Reconcile ("sync clients", "reconcile Drive and the OS")

1. Pull `clients` (with their `operations_projects`) and `client_projects`; list folders under the Clients folder; find every `05 SEO/seo-profile.md` and `00 STATUS.md`.
2. Pair each client to a folder: first by `client_projects.links.drive_folder`, then by fuzzy name match (treat & / and, case, punctuation as equal) — fuzzy pairs are proposals for Tulio to confirm. Pair SEO profiles to `client_projects` by slug.
3. Produce one table: client | in DB | Drive folder | linked? | status doc? | SEO profile (status) | action.
4. Proposed actions:
   - In DB, no folder → create the folder + subfolders.
   - Folder, not in DB → ask Tulio: add as client, mark as lead, or ignore. Never auto-insert.
   - Paired but not linked → write `links.drive_folder` (create a `client_projects` row if none exists, stage chosen by Tulio).
   - Missing standard subfolders or `00 STATUS.md` → add them; never move or rename existing files.
   - Old registry row in `claude/seo/clients.md` with no Drive profile → migrate it (see local-seo-sprint).
   - SEO profile `active` but client `inactive` or project `paused`/`ended` → propose setting the profile to `paused`/`ended` (Tulio confirms; the monthly report keeps running until he does).
   - Client on a Negocio Listo plan with no SEO profile → propose adding one (status `setup`).
5. If the database can't be read (permission error), say so and reconcile Drive folders against their SEO profiles only, using each folder's `00 CONTEXT.md` for plan details.
6. Confirm the action list with Tulio, then execute and report what changed.