# DFlowAutomation Master Ranked SEO Audit (Big → Small)

Synthesized from all 4 specialist audits:
- Technical SEO: [seo-audit-technical.md](seo-audit-technical.md)
- Content SEO: [seo-audit-content.md](seo-audit-content.md)
- Keyword SEO: [seo-audit-keywords.md](seo-audit-keywords.md)
- Internal Links SEO: [seo-audit-links.md](seo-audit-links.md)

> **Status**: Audit complete. **Zero site files have been modified.** Awaiting user review & approval before fixing items one-by-one and verifying each fix with `@verifier`.

---

## Tier 1 — CRITICAL (Biggest Traffic, Crawl & Indexation Blockers)

| Rank | ID | Problem | Scope | Impact & Evidence | Fixable Locally? |
|---|---|---|---|---|---|
| **1** | **SEO-01** | **4 Indexable Protocol/Host Duplicates + Missing Canonicals** | Live Site (+ Deploy Config) | `http://`, `http://www.`, `https://`, and `https://www.` all return `200 OK` with no HSTS and no `<link rel="canonical">` on live `/` & `/projects`. Splits PageRank and causes duplicate-content indexing. | Partial: add Cloudflare `_redirects` + `_headers` (HSTS) in workspace; enforce HTTPS/www redirect in Cloudflare Dashboard. (Local `index.html` already has canonical.) |
| **2** | **SEO-02** | **Broken `<h1>` (`<h1>|</h1>`) & JS-Only Content on Live Site** | Live Site | Live `/` renders `<h1>|</h1>` (1 char) because `#typingText` is JS-typed; live `/projects.html` has only 138 raw HTML words (33 in `<main>`), empty `#projectsGrid`, and 842 words trapped in click-only `#projectModal`. Zero JSON-LD on live site. | **Yes** — deploying local `index.html` fixes live `/` immediately; building a static `projects.html` fixes `/projects`. |
| **3** | **SEO-03** | **Missing `sitemap.xml` (404) & Incomplete `robots.txt`** | Live Site + Local Workspace | `/sitemap.xml` returns `404`; live `/robots.txt` has only Cloudflare's EU AI comment block (no `User-agent`, `Allow`, or `Sitemap`). Local workspace doesn't ship `robots.txt` or `sitemap.xml` yet. | **Yes** — create `robots.txt` and `sitemap.xml` in workspace. |
| **4** | **SEO-04** | **3.26 MB Unoptimized `avatar.jpg` Used for 84×84 Avatar & `og:image`** | Live Site + Local `index.html` | `images/avatar.jpg` is **3,255,916 bytes** (~8.88s fetch) and is referenced in local `index.html` for both the `84×84` founder avatar (`L626`) and `og:image`/`twitter:image` (`L18, L25`). Severe LCP/bandwidth penalty & wrong social aspect ratio. | **Yes** — generate/compress a `<20 KB` local founder avatar + a dedicated `1200×630` `og-image.png` (or SVG/PNG). |
| **5** | **SEO-05** | **10 Self-Domain Links Using `target="_blank" rel="noopener noreferrer"` + Broken `/#contact` Fragment** | Local `index.html` | 10 links to `https://www.dflowautomation.com/...` open new tabs on the same domain, strip internal referrers, and `L1698` points to `/#contact` (no `id="contact"` exists). | **Yes** — convert internal links to relative paths/anchors without `target="_blank"`, fix `/#contact` → `#book-call`. |
| **6** | **SEO-06** | **Cloudflare `307` Redirect Chains on `.html` URLs & Inbound `/projects` Anchor Breakage** | Live Site + Local `index.html` | `/projects.html` → `307 /projects` and `/index.html` → `307 /` hit 3 links in local `index.html` (`L946, L1685, L1696`) and 34 on live site. Live `/projects` also links to `index.html#about`, `#projects`, `#contact` which will break when local `index.html` deploys. | **Yes** — link cleanly to `/projects` (not `/projects.html`) and add backward-compatible anchor IDs or ship a matching static `projects.html`. |

---

## Tier 2 — HIGH (Ranking, Rich Results, Core Web Vitals & Internal Link Equity)

| Rank | ID | Problem | Scope | Impact & Evidence | Fixable Locally? |
|---|---|---|---|---|---|
| **7** | **SEO-07** | **JSON-LD Policy & Schema Compliance Issues** | Local `index.html` (`L35–248`) | `#organization` (`ProfessionalService`) misses required `image`/`address` + `logo`; `email` has invalid `mailto:` prefix; self-serving `aggregateRating`/`review` on `Organization`/`LocalBusiness` violates Google rich-result guidelines; `FAQPage` answers drift from visible HTML (`Q3, Q5, Q9`). | **Yes** — fix JSON-LD schema & align `FAQPage` text 1:1 with visible HTML. |
| **8** | **SEO-08** | **Missing High-Intent AI Automation Keywords in `<h2>`s, Services, FAQs & Schema** | Local `index.html` + Live Site | Only 2/9 `<h2>`s contain AI automation keywords. High-intent buyer terms missing/underused: `AI workflow automation agency`, `n8n consultant` / `hire n8n developer`, `AI voice agent` / `AI receptionist` / `VAPI voice agent` (missing from Services & OfferCatalog despite live VAPI case study), `GoHighLevel automation specialist`, `Make.com automation agency`, `WhatsApp AI chatbot for business`, `Zapier to n8n migration`, `RAG / knowledge-base AI assistant`, `AI sales automation`. | **Yes** — weave priority keywords naturally into `<h2>`s, Services, JSON-LD `OfferCatalog`, and 2–3 new FAQs (Phase 1); optionally build spoke pages (Phase 2). |
| **9** | **SEO-09** | **Weak Internal Cross-Linking & JS `<button>` ROI CTA** | Local `index.html` + Live Site | Zero contextual cross-links inside the 6 service cards, 6 case study cards (no card `id`s), testimonials, or all 10 FAQs (FAQ 9 mentions "live Projects Archive" without linking `/projects`). ROI CTA (`L1056`) is a `<button>` instead of crawlable `<a href="#book-call">`. Live site has 11 dead `href="#"` links and 5 external `_blank` links missing `rel="noopener noreferrer"`. | **Yes** — add contextual cross-links (Services → Case Studies → ROI → `#book-call`), add case-study `id`s, link `/projects` in FAQ 9, convert ROI CTA to `<a href="#book-call">`. |
| **10** | **SEO-10** | **Render-Blocking Font Overload (5–6 Google Font Families / 15–20 Weights) & Live Script Drag** | Live Site + Local `index.html` | Live site loads ~213 KB render-blocking CSS + Font Awesome (102.5 KB) + mid-body `email.min.js` + Paho MQTT WebSockets + `ipapi.co` + `<canvas>` RAF loop + `Cache-Control: max-age=0`. Local `index.html` still loads 5 Google Font families (15 weights, `L30`) render-blockingly. | **Yes** — trim local Google Fonts to only actually-used families/weights (e.g., `Sora`, `Manrope`, `Playfair Display` italic, `JetBrains Mono` = 3–4 lean weights) and add `_headers` for long-lived static asset caching. |
| **11** | **SEO-11** | **Single-Page Ceiling & Missing Dedicated Topic Pages** | Live Site + Local Workspace | A single landing page cannot outrank dedicated pages for `n8n automation agency`, `GoHighLevel automation`, `AI voice agents (VAPI)`, `WhatsApp AI chatbots`, `n8n vs Make vs Zapier`, or individual case-study deep dives. `/projects.html` omits 4 of 10 builds in local `index.html`. | **Yes** (if approved) — build static `projects.html` (all 10 builds crawlable) and/or dedicated service/comparison spoke pages. |
| **12** | **SEO-12** | **E-E-A-T Proof & Trust Page Gaps** | Live Site + Local `index.html` | Only 2 testimonials (both FB Messenger bots — none for n8n/GHL/VAPI/Make); 5 of 6 case studies lack quantified before/after metrics; 66-word founder bio; no Privacy Policy / Terms / Data Security page. | Partial: add Privacy Policy / Terms pages & expand factual founder/security detail locally; gathering more client testimonials requires real client quotes from Don. |

---

## Tier 3 — MEDIUM (Heading Semantics, Accessibility & Crawl Hygiene)

| Rank | ID | Problem | Scope | Impact & Evidence | Fixable Locally? |
|---|---|---|---|---|---|
| **13** | **SEO-13** | **Heading & Semantic Hygiene Issues** | Local `index.html` | 10 FAQ questions lack `<h3>` wrappers inside `<div class="faq-item">`; hidden confirmation panel uses `<h3>` (`L1426`) which appears in document outline while hidden; unassociated `<label id="coverage-label">` (`L1007`). | **Yes** — wrap FAQ buttons in `<h3>`, use `<p>`/`<div>` for hidden confirmation title, associate coverage label cleanly with `aria-labelledby`. |
| **14** | **SEO-14** | **Above-the-Fold `data-reveal` LCP/Flicker Risk** | Local `index.html` (`L471`) | `.metrics-strip` is above the fold on desktop (`1440×900`) and has `data-reveal`, risking opacity-0 paint delay if JS loads late. | **Yes** — remove `data-reveal` from above-the-fold `.metrics-strip`. |
| **15** | **SEO-15** | **Missing `favicon.ico` & `apple-touch-icon.png`** | Live Site + Local Workspace | Live site returns `404` on `/favicon.ico` & `/favicon.svg`; local workspace has `favicon.svg` but no `favicon.ico` or `apple-touch-icon.png` fallback for Safari/iOS/legacy crawlers. | **Yes** — add `apple-touch-icon` / fallback icon links and files. |

---

## Tier 4 — LOW (Minor Cleanup & Hygiene)

| Rank | ID | Problem | Scope | Impact & Evidence | Fixable Locally? |
|---|---|---|---|---|---|
| **16** | **SEO-16** | **Stale `dflowautomation.site` Domain References in Live `script.js`** | Live Site Only | Live `script.js?v=2.5.0` still references legacy `dflowautomation.site` URLs. | Resolved when replacing live site with local build. |
| **17** | **SEO-17** | **Generic/Repeated Anchor Text & Footer Link Balance** | Local `index.html` | Some repeated CTA labels across sections; adding descriptive keyword context to secondary links improves semantic relevance. | **Yes** — refine anchor text cleanly during internal-link pass. |
