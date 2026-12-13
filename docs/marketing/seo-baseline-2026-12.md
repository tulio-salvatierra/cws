# CWS site SEO baseline: December 2026

CWS-SEO-BASELINE-20261212. The "before" for Cicero Web Studio's own site, so a monthly
re-measure can turn into a case study. Re-run the same checks the same way each month
(see "How to re-measure") and add a column; don't edit the baseline numbers.

## Baseline numbers (Dec 12, 2026)

| Metric | Baseline | Source |
|---|---|---|
| Google search clicks, 3 months | 13 | Search Console export, Web, Sep 5 – Dec 4 |
| Google search impressions, 3 months | 491 | same |
| Impressions by month | Sep 111 · Oct 173 · Nov 204 | same (Chart.csv) |
| Average position (US) | 7.5 | same (Countries.csv) |
| Impressions by device | Desktop 435 · Mobile 55 · Tablet 1 | same |
| Pages with impressions | 20 (incl. 6 dead URLs, now redirected) | same |
| Ahrefs Domain Rating | 4.7 | Ahrefs free DR endpoint |
| Google reviews | 7, rated 5.0 | Google Business Profile, Dec 12 screenshot |
| GBP customer interactions | 268 (profile's own counter, period not shown) | same |
| GBP category | Website designer | same |
| Lighthouse mobile, homepage (lab) | Perf 60 · SEO 100 · A11y 89 · BP 96 · LCP 8.6 s · 13.5 MB | Local production build, Lighthouse 12, simulated mobile |
| Lighthouse mobile, /services (lab) | Perf 57 · SEO 92 · CLS 0.198 | same |
| Lighthouse mobile, /negocio-listo (lab) | Perf 74 · SEO 100 · LCP 5.0 s | same |
| Lighthouse mobile, /chicago-web-design (lab) | Perf 81 · SEO 100 · LCP 3.8 s | same |
| Lighthouse mobile, /landing/cicero-web-design (lab) | Perf 73 · SEO 100 · LCP 4.1 s | same |

Lab caveat: the cloud session can't reach the live domain or the PageSpeed API (rate
limited without a key), so Lighthouse ran on a local production build. It has no CDN
or Brotli, so absolute numbers run slower than live. Compare month to month using the
same method; for real-user numbers, run PageSpeed Insights on the live URLs by hand.

Competitor Domain Ratings (Ahrefs, same day), sites that show for "web design Cicero IL"
and "web design Berwyn IL": codewcg.com 54, seodesignchicago.com 61, cyberoptik.net 69,
ezmarketing.com 70, straightnorth.com 72, milemarkmedia.com 73, freshysites.com 79.
They are national agencies with city pages; the map pack is where a one-person local
studio can beat them, not the organic links.

## Name, address and phone check (GBP vs site vs schema)

| Field | Google Business Profile | Site before | Schema before |
|---|---|---|---|
| Name | Cicero Web Studio LLC | Cicero Web Studio | Cicero Web Studio |
| Address | 4922 W Berenice Ave, Chicago, IL 60641 | Footer: "Chicago, IL. 60641"; directions link to the full address | **Cicero, IL**, no street, no ZIP |
| Phone | (786) 314-6121 | 786-314-6121 | +1-786-314-6121 |
| Social profiles | n/a | footer uses the real URLs | **3 of 4 sameAs URLs differed** from the footer (Facebook, YouTube, LinkedIn) |

Fixed on the branch: one NAP source (`src/data/business.js`) for both schemas and the
footer; schema now Chicago 60641 with street, geo, the Maps listing (`hasMap`, `sameAs`)
and `legalName` "Cicero Web Studio LLC"; sameAs uses the footer's profile URLs. A test
(`src/lib/__tests__/businessNap.test.js`) fails if they drift from the profile.

## Fixes ranked by impact

On-site, done in the PR (safe, reviewable):

1. Schema and footer match the Google profile (above).
2. Homepage weight: three below-the-fold videos loaded eagerly (about 10 MB). They now
   load near the viewport. Lab page weight 13.5 MB to 3.2 MB. Also shortens the intro
   loader, which waits for the window `load` event.
3. Four broken internal links on /services ("Learn More" to /services/1–4, no such
   route). Now "Ask about <service>" to /contact. /services SEO score 92 to 100.
4. Unknown paths showed a blank 200 page (soft 404). Now a noindex "page not found".
5. 308 redirects for /es/negocio-listo (13 impressions) and the removed AI blog post
   (81 impressions) to /blog.

Off-site, for the owner (these move the map pack more than any code):

6. Reviews: 7 is thin. Ask every past client and each Negocio Listo signing. Target 15
   by end of February; reply to every review.
7. Profile completeness: services list, service areas (Cicero, Berwyn, Oak Park,
   Elmwood Park, NW side), a weekly post, 10+ real work photos (today it shows one site
   screenshot and street view), secondary categories if they fit (e.g. "Internet
   marketing service").
8. Citations and links (DR 4.7): a "Website by Cicero Web Studio" footer link on every
   client site; Bing Places and Apple Business Connect; Yelp; BBB (it ranks for "web
   design Cicero IL"); Cicero and Berwyn chambers. Same NAP everywhere, exactly as above.

Next on-site, needs an owner call first:

9. Intro loader and the 1.8 MB main JS bundle: the loader logo is the mobile LCP
   (8.6 s lab). Splitting the admin out of the public bundle and shortening the loader
   is the big performance win, but it changes the site's feel.
10. Content gaps from the Search Console export: a "web design Berwyn" page (the Berwyn
    page today targets e-commerce), a Spanish page for the free Google profile check,
    a hosting FAQ line, a "hire a web designer" section on /chicago-web-design.

## How to re-measure (monthly, with the monthly SEO checkup)

1. Search Console: export Performance, Web, last 3 months, unfiltered. Record clicks,
   impressions, impressions by month and device, position.
2. GBP: screenshot Performance (calls, website clicks, directions, searches) and review
   count. Start this in January so there is a first month to compare.
3. Ahrefs free DR for cicerowebstudio.xyz and the competitors above.
4. Lighthouse: same five pages, local production build, same command. Live PageSpeed
   Insights by hand if possible.
5. Add a dated column to the table above; never overwrite the baseline.
