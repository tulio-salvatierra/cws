---
name: "monthly-seo-checkup"
description: "Run the monthly SEO checkup for a CWS client site: results, indexing, priority pages, Google Business Profile, rankings, one fix, and a short client update."
---

# Monthly SEO checkup (CWS clients)

Goal: show the client real results each month and ship one improvement, without building new systems. About 60 to 90 minutes per client.

## Before starting
- Find the client's baseline doc (Project doc or Drive `00 CONTEXT.md`). If none exists, this run creates it: `seo-checkup-YYYY-MM.md` in the client's Project.
- Know the 2 or 3 money pages (the services that pay) and the 5 to 10 target keywords. Example: a skin clinic = facials page, its signature treatment page, homepage.
- Note every deploy since last month (PRs merged, GBP edits). Ranking moves right after a deploy are often temporary; say so instead of calling it a trend.
- Use the same date ranges every month: last 28 days vs previous 28 days, plus last 3 months for the trend.

## 1. Results (what the client cares about)
Ask Tulio for screenshots or numbers when there is no connector.
- **Search Console > Performance:** clicks, impressions, CTR, average position, this period vs previous.
- **Target queries:** clicks, impressions, position for each. Flag queries at position 8 to 20 with real impressions (page 2, close to page 1): next month's best opportunity.
- **Pages:** which URL Google shows for each target query. A money keyword landing on the homepage instead of its service page is a finding.
- **Leads:** `booking_click` / call / form events in GA4 or GTM, if installed. Otherwise ask the client: how many new clients said they found you on Google or Maps?
- **Google Business Profile > Performance:** calls, website clicks, direction requests, searches.
- Ignore queries with 1 or 2 impressions, and queries for services the client does not offer (e.g. Botox or dermatology for an esthetician).

## 2. Indexing health
- Search Console > Indexing > Pages: indexed count, new errors, and the report's last-updated date (it lags; don't judge recent changes from it).
- Sitemaps: status OK, discovered count matches the real number of pages.
- URL Inspection on each money page: indexed, and Google-selected canonical = the page itself. Request indexing after any change.
- Manual actions and Security issues: should be empty.
- Core Web Vitals report: any page group marked Poor.

## 3. Money pages (check live, don't assume)
For each priority page, fetch the live page:
- Status 200, canonical points to itself, robots = index, in the sitemap.
- Title under 60 characters with service + city. One H1 with service + city.
- Content is still true: hours, prices, services, credentials. Never invent prices, credentials, outcomes or ranking promises.
- Structured data present (LocalBusiness on the homepage; Service + FAQPage on service pages).
- Booking path works: click the button and confirm it reaches the real booking system.
- Raw HTML vs rendered: if headings and text only appear after JavaScript runs, note it as a risk; fix only if Search Console shows indexing trouble.
- Mobile check at phone width.

## 4. Local presence (often the biggest lever)
- GBP matches the website exactly: name, address, phone, hours, services list, booking link.
- New reviews this month: count, rating, and every review answered.
- Ask the client to request reviews that name the service ("me hice un facial").
- Photos or a post added this month (optional, nice to have).

## 5. Rankings (secondary)
- Semrush Position Tracking set to the client's city, not a default country. Note visibility and target keywords vs last month, and the top 3 competitors.
- Semrush (fixed keywords, one location) and Search Console (averaged real searches) don't match; report Search Console as the main number.
- Don't trust Tulio's own Google searches from Chicago for an out-of-town client: results are localized.

## 6. Pick one fix and ship it
- Choose ONE change with the best expected payoff: usually the money page closest to page 1, or a GBP mismatch.
- Invisible fixes (title tags, sitemap dates, schema) need Tulio's OK only. Visible copy or anything in the client's voice needs the client's OK first.
- Branch, PR with preview, Tulio approves, merge, verify live, request indexing.

## 7. Write it down
Create or update `seo-checkup-YYYY-MM.md` in the client's Project with the same sections every month: results table, indexing, money pages, GBP, rankings, fix shipped, open asks. Same format each month so trends are easy to read.

## 8. Client update
Short WhatsApp or email in the client's language, in Tulio's own voice (no studio sign-off for clients he knows). Format:
- One honest win (a number that went up, or a fix that went live). Never overstate: say "working on it" rather than claim a position that a live search might contradict.
- What was done this month (1 line).
- One ask at a time (a detail, a photo, a review request). Clients get overwhelmed by lists.
Draft only; Tulio sends.

## Scope guard
If the monthly checkup isn't part of a paid plan for this client, flag it to Tulio before doing it. No pricing, commitments or client contact without his OK.