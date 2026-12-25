# Md Abir — Portfolio

A responsive, accessible portfolio for a data and AI engineer and product builder. The site uses semantic HTML, custom CSS, and vanilla JavaScript, with static HTML generated locally for blog articles.

## Local preview

Run a static server from the repository root:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open `http://localhost:4173`.

Project links use the `.html` paths so they also work with Python's basic local server. Vercel's `cleanUrls` setting redirects these to the extension-free canonical URLs in production.

## Project structure

```text
.
├── index.html              # Main portfolio
├── work.html               # Full project archive
├── article.html            # Redirect for legacy article links
├── blog.html               # Generated blog index
├── blog/                   # Generated articles and share cards
├── posts/                  # Published Markdown snapshots
├── publishing/             # Local publishing tools and tests
├── work/
│   ├── invoxai.html        # InvoxAI case study
│   ├── ielts-anywhere.html # IELTS Anywhere case study
│   ├── ryogas.html         # RyoGas case study
│   └── friends-and-fund.html
├── css/
│   └── styles.css          # Design system and responsive layouts
├── js/
│   ├── portfolio-data.js   # Profile and project data
│   ├── render.js           # Retained content-rendering helper
│   └── main.js             # Navigation and reveal behavior
├── assets/                 # Profile image, logos, and favicon
├── BRAND_GUIDELINES.md     # Personal visual and writing system
├── brand-tokens.json       # Machine-readable brand tokens
├── AGENTS.md               # Instructions for AI and coding agents
├── robots.txt              # Crawler access and sitemap location
├── sitemap.xml             # Canonical indexable URLs
├── llms.txt                # Experimental machine-readable site summary
└── vercel.json             # Static Vercel configuration
```

## Content updates

The homepage content is written directly in `index.html` so search engines, accessibility tools, and browsers without JavaScript receive the complete page. Keep `js/portfolio-data.js` aligned when the same project facts are used by the article reader or future tooling.

Each shipped project has a static page in `work/`. When adding an indexable page, give it a unique title, description, canonical URL, one H1, accurate JSON-LD, and a standard HTML link from an existing page. Add the canonical URL to `sitemap.xml` with an honest modification date.

## Write and share an article

Use Node 22.12+ and run `npm ci` once in this folder. The website itself remains static.

1. Run `npm run blog -- new my-first-post`. Pick a short lowercase slug with hyphens. It becomes the permanent URL.
2. Open `.drafts/my-first-post.md` in your editor. Fill in the three quoted values, then write below the second separator. Use the title field for the page heading.

```markdown
---
title: "Your article title"
category: "Engineering"
description: "A short summary for readers and search previews."
project: ryogas
---

Start with a question or observation.

## What I tried

Write your article here.
```

The optional project field accepts `invoxai`, `ryogas`, `ielts-anywhere`, `med` or `project-vetting`. Two or more second-level headings generate a contents list. Use normal Markdown for links, tables and code. Use `![Description](../assets/your-image.webp)` for public illustrations. Files under `assets/` are public even if their article is still a draft.

3. Run `npm run blog -- preview my-first-post` and open `.drafts/my-first-post.html`. Check the social card in the sidebar. Repeat after edits.
4. When ready, run `npm run blog -- publish my-first-post`. This creates or updates the public Markdown snapshot in `posts/`, the article and PNG in `blog/`, the index, homepage previews, RSS feed, legacy redirects and sitemap. Publication dates default to UTC and persist across revisions.
5. Review the generated files, then use your usual Git and deployment workflow. The command only writes local files. Verify the article and card on the canonical domain before using LinkedIn, X, Share or Copy link. Review your social post before sending it.

Continue editing the draft for revisions. On another checkout, `new` restores the last published version if a draft does not exist. `npm run blog -- build` refreshes generated pages from published snapshots only. Run `npm test` to check the workflow. Removing a post requires removing both its Markdown snapshot and generated HTML and PNG before rebuilding.

Draft files and previews are excluded from Git and Vercel uploads. Keep a separate private backup. A plain file server can still serve hidden files, so only run it on loopback. The blog uses the existing portfolio domain in `publishing/pages.mjs` for sharing and SEO.

## Verification

Run JavaScript syntax checks after editing:

```bash
node --check js/portfolio-data.js
node --check js/render.js
node --check js/main.js
```

Also validate `sitemap.xml`, `vercel.json`, local links, and embedded JSON-LD after SEO changes. Preview the homepage and both case studies at desktop and mobile widths before deployment.

After deployment, verify the canonical domain in Google Search Console and Bing Webmaster Tools, submit `sitemap.xml`, and inspect each URL. `llms.txt` is supplemental and is not a substitute for crawlable pages, original content, or reputable links.

The generated files can be deployed as a static Vercel site. Run `npm run build` and `npm test` locally before reviewing a release. Desktop and mobile browser verification is still pending.

## Ask About Me

The current interface searches published source passages locally and links each result to its page. It identifies itself as source search. It does not call an AI provider yet.

Run `node publishing/knowledge.mjs` after editing portfolio or project content. Blog builds and publication also regenerate `js/knowledge.js`. Only the homepage experience/profile sections, indexable project pages and articles with a published Markdown snapshot enter this index. Drafts are excluded.

AI-generated answers are deferred to future scope. Source search remains available without an API account. A future integration will need a server endpoint, provider configuration, usage controls and source validation.
# Discoverability and curated answers

The primary public URL is `https://md-abir.vercel.app`. Keep canonical tags,
structured data, `robots.txt`, the sitemap, feed and `publishing/pages.mjs`
aligned when changing domains. `npm test` checks the indexable pages.

Edit `publishing/answers.json` to maintain the sourced answers in Ask About Me,
then run `npm run build`. The answers render as ordinary HTML and remain readable
without JavaScript. The browser matches supported questions to these answers,
then falls back to searching public portfolio excerpts. It does not call an LLM,
send questions to a server, or answer unpublished availability, salary or visa questions.

`npm run build` also generates five 1200 × 630 social cards and their metadata
using `publishing/discoverability.mjs`. Build locally and commit the generated
HTML, JavaScript and images; Vercel serves the static output without building it.

See [DISCOVERABILITY_AUDIT.md](DISCOVERABILITY_AUDIT.md) for completed fixes and
the remaining domain, indexing and recruiter-readiness checks.
