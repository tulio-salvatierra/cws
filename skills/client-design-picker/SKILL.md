---
name: "client-design-picker"
description: "Build a CWS-branded interactive design review page for a new website client and publish it on cicerowebstudio.xyz/review with no login: references, colors, fonts, layouts, live preview, email-back answers."
---

# Client Design Picker (CWS)

A one-scroll, phone-first page a non-technical client taps through in 10-15 minutes to pick the look of their website. It replaces a PDF mood board. Answers come back by email (one tap), so the page needs no database.

**Clients never see claude.ai.** A Claude artifact needs a Claude login, even with "anyone with the link". Client pages are hosted at `https://www.cicerowebstudio.xyz/review/<slug>` (see Publishing).

## Template
Start from the newest live review page in `~/CWS/cws-review/<client-slug>/index.html` on Tulio's Mac (connected folder `~/CWS`); ask Tulio which one is the current template. Prefer the cws-review copy: it already has the email button, the font link and noindex. Copy the HTML into a new file and change only the content. Never overwrite the template.

What stays the same:
- CWS frame: black #0B0B0B, orange #FF5000 (black text on orange, never white), Clash Display headlines, Clash Grotesk body, loaded with one link: `https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=clash-grotesk@400,500,600&display=swap`. Do NOT embed fonts as base64 (it makes the page ~150KB instead of ~37KB and too heavy to deploy). Page is always dark.
- `<meta name="robots" content="noindex, nofollow">` right after the charset meta.
- Sections: header with "Cicero Web Studio" mark, how-it-works tiles, sticky progress bar, Step 1 references, Step 2 colors, Step 3 fonts plus live preview, Step 4 layout plus note, Step 5 send back (who's answering, anything else, summary, buttons).
- Send-back buttons: primary `Email my answers to CWS` (mailto info@cicerowebstudio.xyz, subject "<Client> — website picks", body = the summary, built on click), secondary outlined `Copy my answers` as fallback. Header tile and helper text tell the client to tap Email and press send.
- No Claude-only features (no window.claude, no artifact capabilities). localStorage only for the client's draft, in try/catch; change KEY per client.
- The client's own options (palettes, font samples, live preview) keep their own colors, never CWS colors.

## Steps
1. Gather context first: the client's Drive `00 CONTEXT.md`, Project docs (meeting notes, design references, SEO plan), current decisions (services, audience, area, language), any existing mockup. Check for stale facts before reusing them.
2. References: for each site the client sent, open it (share.google and similar short links are blocked for WebFetch, so use the built-in browser and request access per site). Write per card: name, url, `where` (city · what they do), `why` (one sentence on why it works for this client's buyers), `keep` (4-6 concrete patterns as plain-language checkboxes). Mark items that need assets the client lacks yet with "(once you have ...)".
3. Colors: 3 directions grounded in the client's world (trade materials, city, audience). One can come from an existing mockup, tagged "From our first draft". Each needs hBg, hFg, acc, accFg, surf, ink, 5 swatches and a one-line story. Check contrast of accFg on acc.
4. Fonts: 4 Google Font pairs (display + body), each with a one-line story. Prefer one with a local or industry story. Add every family to the Google Fonts link.
5. Layouts: 3 options, one marked "Our recommendation", with a wireframe made of divs and 4 bullet points each.
6. Live preview copy: client's real headline, kicker, services, area. Placeholders for unknowns: [Your Company], sample phone, sample certifications, with a note under the preview.
7. Replace names, the footer, the mailto subject and the localStorage KEY.
8. Test before publishing: `node --check` on the extracted script, then load it in headless Chromium at 390px wide: no page errors, the Email button's href contains the summary, both buttons look right.

## Publishing (standard practice)
Client pages contain client details, so they live ONLY in the separate Vercel project `cws-review`, never in the public `tulio-salvatierra/cws` repo. The main site proxies `/review/*` to `cws-review.vercel.app` (vercel.json rewrite, PR #57). No main-site change is needed per client.

1. Slug: `<client-first-word>-<6 random hex>` (e.g. `sherry-429f81`), so the URL can't be guessed.
2. Put the page at `~/CWS/cws-review/<slug>/index.html` on Tulio's Mac (request access to `~/CWS` if not connected; write with device_commit_files). That folder is git-excluded locally because `~/CWS` is a clone of the public repo; check `.git/info/exclude` still lists `cws-review/` and never commit it.
3. Deploy: Tulio runs `cd ~/CWS/cws-review && npx vercel --prod` (the folder is already linked to the `cws-review` project). Do not try to create a Vercel project through the connector: it has no permission (403).
4. Verify with no login from outside Claude, e.g. `curl -sSL` on Tulio's machine: final URL is `https://www.cicerowebstudio.xyz/review/<slug>`, status 200, `x-robots-tag: noindex`, page title correct, Email button present. Always give clients the `www` URL (the bare domain 308-redirects).

Known traps (already hit once):
- `npx vercel` run inside a git repo auto-connects the Vercel project to that repo. `cws-review` must have NO Git connection (Settings > Git); if one appears, disconnect it before any push to `main`, or a main-site push can overwrite the review pages.
- `cws-review` must keep Vercel Authentication OFF (Settings > Deployment Protection), or clients hit a Vercel login. Leave protection ON for the main `cws` project. Only Tulio changes these settings.
- Claude's WebFetch can't reach cicerowebstudio.xyz; verify on Tulio's machine or with web_fetch_vercel_url.

## Copy rules
Plain words for a non-technical owner. Name things by what they see ("phone number in the top bar"), not web jargon. No em-dash asides.

## Scope flags (tell Tulio, don't put on the page)
Flag reference patterns beyond the client's plan: customer portals, multi-step estimate forms, city pages, before/after sliders, stats needing data they don't have, logo design. Only show certification logos the client actually holds.

## Sending
Draft (never send) a short email as a reply in the client's existing thread, keeping the same To and Cc: what it is, the www link, about 15 minutes on a phone, answer as a team, tap "Email my answers to CWS" and press send (Copy my answers as backup), and a due date that protects the homepage-draft date. Suggest a text heads-up too. When updating a Gmail draft, the HTML body is replaced whole: keep the signature, and expect the quoted history to drop (the thread keeps it). Tulio sends.