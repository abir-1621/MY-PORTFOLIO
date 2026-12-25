# Discoverability and recruiter readiness audit

## Scope and evidence

Reviewed the portfolio source following production commit `3c35afa`, along with
Google Search Central guidance. The live pages could not be inspected: the web
tool could not retrieve them, shell network access was rejected, and browser
policy explicitly blocked the canonical-domain visit. This is a source audit
with attempted live verification, not a completed crawl or visual audit.

The owner selected `https://md-abir.vercel.app` as primary and confirmed an
August 2026 start at HPF. The existing training-time and team-growth claims belong
to the Bangladesh startup; they remain there and were not repurposed as HPF results.

## Fixes applied

| Finding | Change | Evidence |
| --- | --- | --- |
| Canonical and sharing URLs used the old custom domain | Updated current HTML, JSON-LD, configuration, sitemap, robots, feed, publishing templates and llms.txt to the chosen domain | Regression checks verify each sitemap page and canonical/OG URL |
| HPF date lacked a year | Updated homepage and portfolio data to Aug 2026 | Owner confirmation; automated assertion |
| Homepage positioning did not lead with the primary professional descriptor | Search title and description now identify AI automation and the existing case studies | Hero content is untouched |
| Modification dates did not reflect the redesigned pages | Removed stale dates from the redesigned pages and sitemap | No fabricated freshness timestamps |
| Portrait and small illustrations were being used as primary share previews | Generated 1200 × 630 cards for home, work, InvoxAI, Project Vetting and MED; aligned OG/Twitter metadata | Dimensions checked automatically; homepage card visually inspected |
| Ask About Me only returned excerpts and depended on JavaScript | Added eight curated answers with source links in static HTML, plus local question matching | No-JavaScript content, references and interaction checks |
| Recruiter questions could imply unpublished personal details | Salary, availability and work-authorization questions direct visitors to contact | Regression cases include salary and visa questions |

## Still needs live or account verification

1. In Vercel, verify that `md-abir.vercel.app` is the production alias for this
   project. If the old custom domain is still attached, redirect it permanently
   to the primary domain while preserving paths. Do not remove a working domain
   before confirming its configuration. The alias and redirect were not verified here.
2. Verify ownership in Google Search Console for the primary URL, submit
   `/sitemap.xml`, and inspect the homepage and main case-study URLs. Record
   indexing status and Google's chosen canonical. No submission was performed here.
3. Check Bing Webmaster Tools ownership and sitemap status. No account access or
   submission was available in this audit.
4. Confirm production HTTP responses, redirect chains, robots delivery, résumé
   download, contact-form delivery and social previews. Automated file checks
   do not establish these live behaviors. No test email was sent.
5. Complete desktop/mobile visual and performance checks. Current tests validate
   behavior and content, not rendered layout or Core Web Vitals.

## Recruiter content and distribution

- Publish a first article about one concrete engineering decision, its constraint,
  and evidence. InvoxAI's reviewer workflow or RyoGas's offline approach are useful
  starting points. Review any employer-sensitive detail before publishing.
- For each case study, add verified ownership, scope, implementation status and
  outcomes as evidence becomes available. Do not infer metrics from the demos.
- Keep the working-student status visible. Confirm target roles and availability
  when they change; the curated answers are maintained content, not live inference.
- Update the portfolio URL on LinkedIn, GitHub and the résumé when appropriate.
  Share each published article with one specific lesson and a link. No social
  accounts were edited and no posts were sent during this task.
- Establish a Search Console baseline, then compare impressions, clicks, queries
  and indexed pages over subsequent weeks. Use consistent campaign parameters
  for shared links if an analytics system is configured. No analytics or tracking
  was installed, and no increase in reach has yet been measured.

## AI discoverability

Readable, accurate public content and ordinary SEO are the foundation. The
curated answers help visitors and expose useful text to crawlers, but do not
guarantee that external LLMs will recommend this profile. `llms.txt` is an optional
navigation aid, not a Google indexing or ranking mechanism. No special AI schema
or FAQ rich-result eligibility is claimed.

Reference: [Google Search Central guidance on AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
