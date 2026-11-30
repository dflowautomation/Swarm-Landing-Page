# Technical SEO Audit Report — DFlowAutomation

**Auditor:** `tech-seo` (Technical SEO Auditor)  
**Scope:**
1. **Live Website:** `https://www.dflowautomation.com/` (including `/projects.html`, `/robots.txt`, `/sitemap.xml`, `style.css?v=2.5.0`, `script.js?v=2.5.0`, and referenced assets)
2. **Local Landing Page:** `d:\Home\dflowautomation\Swarm Landing Page\index.html`, `styles.css`, `script.js`, `favicon.svg`

**Audit Mode:** Read-only diagnostic audit (no source files modified).

---

## Executive Summary

| Dimension | Live Website (`www.dflowautomation.com`) | Local Landing Page (`index.html`) |
| :--- | :--- | :--- |
| **Crawl & Indexability** | **Critical** — 4 indexable protocol/host duplicates (`http`/`https` × `www`/apex), missing `sitemap.xml` (404), comment-only `robots.txt`, missing `<link rel="canonical">`, JS-only `<h1>` (`|`), JS-rendered `/projects` archive, `307` redirects on `.html` | **Good foundation, deployment gaps** — Valid canonical, static semantic `<h1>`–`<h3>` & content, JSON-LD `@graph` present; **missing** `robots.txt` & `sitemap.xml` in repo, JSON-LD schema gaps & self-serving review policy issue |
| **Core Web Vitals & Speed** | **Critical** — `images/avatar.jpg` is **3.26 MB** (8.88s load), 6 Google Font families (20 weights), Font Awesome 102.5 KB CSS, render-blocking mid-body `email.min.js` + `mqttws31.min.js` + 110 KB unminified `script.js`, live MQTT WebSockets + `ipapi.co` call + `<canvas>` RAF loop, `Cache-Control: max-age=0` on all static assets | **Much improved, 2 major drags** — Zero 3rd-party JS, deferred 18.7 KB `script.js`, inline SVG hero; **still loads the 3.26 MB `avatar.jpg`** for an 84×84 avatar & `og:image`, plus 5 render-blocking Google Font families (15 weights) and 45 KB unminified `styles.css` |
| **Broken Links & Assets** | **High** — `favicon.ico` (404), `favicon.svg` (404), `og-image.png` (404), `sitemap.xml` (404), 4 dead footer social links (`href="#"`) on both pages, 307 redirect chains on `projects.html` and `index.html`, legacy `dflowautomation.site` URLs in `script.js` | **High** — 3 links to `projects.html` hit `307` redirect, 10 self-domain links use `target="_blank" rel="noopener noreferrer"` (self-looping on deploy), broken `/#contact` fragment link (`L1698`), missing PNG/ICO favicon fallbacks |

---

# Part 1: Live Website Audit (`https://www.dflowautomation.com`)

## 1.1 Crawl & Indexability Problems (Live Site)

### [Critical] 1. Four Indexable Protocol & Host Duplicates (No HTTP→HTTPS or Apex→WWW Redirects)
All four protocol/subdomain variants return `HTTP 200 OK` with identical HTML and **no `Strict-Transport-Security` (HSTS) header** and **no `<link rel="canonical">`**:

| URL Tested | HTTP Status | Redirect Location | HSTS Header |
| :--- | :---: | :---: | :---: |
| `http://dflowautomation.com/` | **200 OK** | None | Missing |
| `http://www.dflowautomation.com/` | **200 OK** | None | Missing |
| `https://dflowautomation.com/` | **200 OK** | None | Missing |
| `https://www.dflowautomation.com/` | **200 OK** | None | Missing |

- **SEO Impact:** Splits PageRank/link equity across 4 duplicate URLs, risks insecure HTTP indexing, and causes canonicalization confusion.
- **Fix:** Enable Cloudflare **Always Use HTTPS** (301), configure a Cloudflare Redirect Rule `https://dflowautomation.com/*` → `301 https://www.dflowautomation.com/$1`, enable HSTS, and deploy self-referencing `<link rel="canonical">` tags on all pages.

### [Critical] 2. Missing `sitemap.xml` (404) & Non-Functional `robots.txt`
- `https://www.dflowautomation.com/sitemap.xml` returns **`HTTP 404 Not Found`**.
- `https://www.dflowautomation.com/robots.txt` returns `HTTP 200 OK` (1,248 bytes), but contains **only** Cloudflare's auto-injected EU Directive 2019/790 comment block — **zero `User-agent:`, `Allow:`, `Disallow:`, or `Sitemap:` directives**.
- **Fix:** Add a real `robots.txt` (`User-agent: *`, `Allow: /`, `Sitemap: https://www.dflowautomation.com/sitemap.xml`) and a valid `sitemap.xml` listing canonical URLs (`https://www.dflowautomation.com/` and `https://www.dflowautomation.com/projects`).

### [Critical] 3. Empty/Broken `<h1>` in Initial HTML & Client-Side JS-Rendered Content
- **Live Homepage (`/`):** Line 88–92 renders:
  ```html
  <h1 class="hero-title"><span class="typing-wrapper"><span id="typingText"></span><span class="typing-cursor">|</span></span></h1>
  ```
  Googlebot's initial HTML crawl sees **`<h1>|</h1>`**. Additionally, Featured Projects (`#projectsGrid`, L263–265) and Testimonials (`#testimonialsTrack`, L290–292) are **empty HTML containers** populated only by `script.js?v=2.5.0`.
- **Live Projects Archive (`/projects`):** HTML is only 9,163 bytes (207 lines). `#projectsGrid` (L100–102) is completely empty in raw HTML; all 10 case studies and their detail modals (`#projectModal`) are injected client-side from `script.js?v=2.5.0`, leaving zero crawlable case study text or individual URLs in initial HTML.
- **Fix:** Render `<h1>`, case studies, and testimonials as static server/HTML markup (already addressed in the local landing page for `/`; needs equivalent static rendering for `/projects`).

### [Critical] 4. Missing Canonical Tags, Zero JSON-LD Structured Data & Incomplete Social Meta
- Neither `/` nor `/projects` contains a `<link rel="canonical">` tag.
- Neither `/` nor `/projects` contains **any** `application/ld+json` structured data (`0` blocks).
- Live `/` has only `og:title`, `og:description`, `og:type` (L12–14) — **missing** `og:url`, `og:image`, `og:site_name`, and all `twitter:*` tags. Live `/projects` has **zero** Open Graph or Twitter Card tags.
- Both pages still include deprecated `<meta name="keywords">` (L10).

### [High] 5. Cloudflare Pages `307 Temporary Redirect` on `.html` URLs
- `https://www.dflowautomation.com/projects.html` → **`307 Temporary Redirect`** → `/projects` (200 OK).
- `https://www.dflowautomation.com/index.html` → **`307 Temporary Redirect`** → `/` (200 OK).
- Live `/` links to `projects.html` (L267) and live `/projects` has **33 internal links** pointing to `index.html` / `index.html#...`. Because `307` is temporary, search engines do not cleanly consolidate link equity as with `301`, and every navigation incurs an extra redirect hop.
- **Fix:** Update all internal links to clean URLs (`/` and `/projects`) and configure `_redirects` with `301` permanent redirects for `.html` legacy URLs.

### [Medium] 6. Heading Hierarchy & Semantic Issues (Live Site)
- Live `/` skips heading levels (`<h3>` → `<h4>` in hidden booking modal L610, footer uses `<h4>` L830/839/847 directly under `<h2>`).
- Live `/projects` jumps directly from `<h1>` (L83) to `<h4>` (L137/146/154) with zero `<h2>` or `<h3>` elements.
- Live `/` copyright footer says `© 2025` (stale year, L856 and `/projects` L163).

---

## 1.2 Slow Pages & Core Web Vitals (Live Site)

### [Critical] 7. Unoptimized 3.26 MB Founder Image (`images/avatar.jpg`) — Severe LCP/Bandwidth Drag
- `https://www.dflowautomation.com/images/avatar.jpg` is **3,255,916 bytes (3.11 MiB / 3.26 MB)** and took **8,878 ms** to download in our live fetch.
- On live `/` (`L128`), `<img src="images/avatar.jpg" ...>` has **no `width`**, **no `height`**, and **no `loading="lazy"`** — causing both massive bandwidth waste and **CLS** (Cumulative Layout Shift) risk.
- Other JS-loaded project/testimonial images are also unoptimized PNGs/JPEGs (66 KB – 229 KB each, e.g., `images/n8n-project3.png` = 229 KB, `images/n8n-project1.png` = 228 KB, `images/Ezekiel.jpg` = 225 KB) with no WebP/AVIF conversion or `srcset`.

### [High] 8. Heavy Render-Blocking CSS & Excessive Web Fonts
- **6 Google Font families (20 weights/styles)** loaded render-blocking at L19–21 (and `/projects` L16–18): `Sora` (5 weights), `Manrope` (4), `Orbitron` (3), `JetBrains Mono` (2), `Playfair Display` (3), `Lora` (3) — Google Fonts CSS alone is **37,711 bytes**.
- **Font Awesome 6.5.0 full stylesheet** (`https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css`, **102,526 bytes** CSS + icon webfonts) loaded render-blocking at L24 (and `/projects` L21) for a handful of UI icons.
- **Unminified `style.css?v=2.5.0`** (**72,715 bytes**) loaded render-blocking at L26.
- Total render-blocking CSS payload: **~213 KB** before first paint.

### [High] 9. Blocking Third-Party Scripts, Unminified 110 KB JS & Runtime Main-Thread Overhead (INP Risk)
- **Mid-body synchronous script**: `<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js">` at L329 (1,444 ms fetch, no `defer`/`async`) blocks HTML parsing mid-document.
- **Synchronous Paho MQTT client**: `<script src="https://cdnjs.cloudflare.com/ajax/libs/paho-mqtt/1.0.1/mqttws31.min.js">` (29,950 bytes, 2,602 ms fetch, no `defer`) at L1045 (and `/projects` L202).
- **Unminified `script.js?v=2.5.0`**: **110,265 bytes (2,726 lines)** loaded without `defer` at L1046 (and `/projects` L203).
- **Runtime overhead (INP / battery / network):** `script.js` opens WebSocket connections to public MQTT brokers (`broker.emqx.io`, `broker.hivemq.com`) for a live presence/community chat widget, calls `https://ipapi.co/json/` on load, runs 3 `setInterval` timers, and animates a full-viewport `<canvas id="bgCanvas">` via `requestAnimationFrame` on both `/` and `/projects`. (Note: no Spline 3D viewer is present on the current live HTML/JS; the 3D robot chatbot at L863–985 is CSS-only.)

### [Medium] 10. Zero Browser Caching (`max-age=0`) & Uncompressed Static Responses
- Cloudflare Pages returns `Cache-Control: public, max-age=0, must-revalidate` on `style.css?v=2.5.0`, `script.js?v=2.5.0`, and `images/avatar.jpg` (even though CSS/JS use `?v=2.5.0` cache-busting query strings).
- Add a `_headers` file for Cloudflare Pages setting `Cache-Control: public, max-age=31536000, immutable` on versioned CSS/JS/images.

---

## 1.3 Broken Links & Assets (Live Site)

| Asset / Link | Location | HTTP Status | Issue |
| :--- | :--- | :---: | :--- |
| `/sitemap.xml` | Root | **404** | Missing XML sitemap |
| `/favicon.ico` | Root (auto-requested by browsers) | **404** | No favicon declared in `<head>` or present at root |
| `/favicon.svg` | Root | **404** | Not deployed on live site |
| `/og-image.png` | Root | **404** | No OG preview image exists |
| Footer social links (4× `href="#"`) | `/` L823–826 & `/projects` L130–133 | Dead `#` | Facebook, LinkedIn, GitHub, YouTube icons all link to `#` (missing `aria-label` too) |
| Booking confirm link (`href="#" target="_blank"`) | `/` L617 | Dead `#` | Opens current page in new tab if clicked before JS populates |
| External `target="_blank"` missing `rel` | `/` L319, L321, L617, L766, L773 | — | Missing `rel="noopener noreferrer"` |
| `https://dflowautomation.site` & `/favicon.ico` | `script.js?v=2.5.0` | Stale domain | Legacy `.site` domain references left in production JS |
| Unencoded spaces in image filenames | `script.js?v=2.5.0` | Hygiene risk | `images/1. GHL Project 1.png` … `images/8. GHL Project 1.png`, `images/GHL Project 2.png`, `images/zapier-project 7-1.png` (spaces in URLs break naive crawlers/parsers) |

---

# Part 2: Local Landing Page Audit (`Swarm Landing Page`)

**Files audited:** `index.html` (100,368 bytes / 1,721 lines), `styles.css` (45,128 bytes / 2,279 lines), `script.js` (18,659 bytes / 477 lines), `favicon.svg` (924 bytes).

> **Overall Assessment:** The local landing page is a **major technical upgrade** over the live site — static semantic HTML (`<h1>`–`<h3>`), `<link rel="canonical">`, full Open Graph + Twitter Card tags, deferred 18.7 KB `script.js` with zero third-party JS/MQTT/Font Awesome bloat, self-contained inline SVG hero, `prefers-reduced-motion` support, and JSON-LD `@graph`. However, several **Critical** and **High** technical SEO issues remain before deployment.

---

## 2.1 Slow Pages & Core Web Vitals (Local Landing Page)

### [Critical] 1. Still Loads the 3.26 MB `avatar.jpg` for an 84×84 Avatar & `og:image`
- **Locations:** `index.html:18` (`og:image`), `index.html:25` (`twitter:image`), `index.html:51` (JSON-LD `founder.image`), and `index.html:626` (`<img src="https://www.dflowautomation.com/images/avatar.jpg" width="84" height="84" loading="lazy">`).
- **Evidence:** The image is **3,255,916 bytes (3.26 MB)** and took **8.88 seconds** to fetch. Rendering a 3.26 MB JPEG inside an `84×84` px circular container wastes **>99.5% of transferred bytes**. Using it as `og:image` / `twitter:image` with `twitter:card="summary_large_image"` also causes poor social card cropping and slow/failed unfurls on LinkedIn, X, and WhatsApp.
- **Fix:**
  1. Compress and resize a local `images/avatar.webp` (and `.jpg` fallback) at `168×168` px (2× retina for 84px display, target **<15 KB**), add `decoding="async"`, and reference it locally.
  2. Create a dedicated `1200×630` branded `og-image.png` (or `.jpg`, **<200 KB**) and add `og:image:width`, `og:image:height`, and `og:image:alt`.

### [High] 2. Render-Blocking 5-Family Google Fonts Request (15 Weights) & Unminified 45 KB CSS
- **Locations:** `index.html:28–30` (`preconnect` + Google Fonts stylesheet) and `index.html:32` (`styles.css`, 45,128 bytes).
- **Evidence:** `index.html:30` requests **5 Google Font families** (`JetBrains Mono` 3 weights, `Manrope` 4 weights, `Orbitron` 2 weights, `Playfair Display` 2 italic weights, `Sora` 4 weights = **15 font faces**, 23,696 bytes CSS alone).
  - `Orbitron` is used **only** for the 15-character brand wordmark (`D` + `FlowAutomation`).
  - `Playfair Display` is used **only** for single italic accent words (`.editorial-em`), including inside the above-the-fold `<h1>` (`Autopilot`), increasing FOUT/CLS risk on LCP text.
- **Fix:** Subset `Orbitron` via Google Fonts `&text=DFlowAutomation` (or render the logo as inline SVG), trim unused weights (e.g., `Sora:wght@600;700`, `Manrope:wght@400;600;700`, `JetBrains Mono:wght@400;600`), consider non-blocking font loading or self-hosted WOFF2 with `font-display: swap`, and minify `styles.css` (and `script.js`) for production.

### [Medium] 3. Above-the-Fold Scroll-Reveal Flicker Risk (`[data-reveal]`)
- **Locations:** `index.html:471` (`.metrics-strip` has `data-reveal`), `styles.css:2240–2249` (`.js-ready [data-reveal] { opacity: 0; }`), `script.js:461–476`.
- **Evidence:** Because `script.js` is `defer`, the browser paints `.metrics-strip` at `opacity: 1`, then `script.js` adds `.js-ready` to `<html>`, briefly hiding `.metrics-strip` to `opacity: 0` until `IntersectionObserver` fires on the next frame. On desktop viewports where `.metrics-strip` is above the fold, this causes a visible flash and can degrade perceived LCP/CLS.
- **Fix:** Remove `data-reveal` from `.metrics-strip` (L471) so above-the-fold hero content is never hidden by JS.

### [Medium] 4. Heavy `backdrop-filter: blur()` Usage & 100 KB Unminified HTML
- **Locations:** `styles.css:320, 377, 512, 783, 884` (`backdrop-filter: blur(10px–16px)` applied to sticky header, secondary buttons, 5 metric cards, and 14+ `.glass-card` elements).
- **Evidence:** Combined with continuous CSS animations (`.marquee__track`, `.svg-flow-line`, `.pulse-dot::after`), excessive `backdrop-filter` layers can cause GPU repaint jank on mid/low-tier mobile devices.
- **HTML weight:** `index.html` is **100,368 bytes** unminified (contains 14 duplicated star `<svg>` paths at L1219–1244 and 12 duplicated checkmark `<svg>` paths at L1119–1191). Deduplicating via `<svg><symbol>` and minifying HTML/CSS/JS will trim ~25–35% of total transfer size.

---

## 2.2 Broken Links, Redirect Chains & Asset Gaps (Local Landing Page)

### [High] 5. Broken Fragment Link (`/#contact`) & 10 Self-Looping `target="_blank"` Links
- **Broken fragment:** `index.html:1698` links to `https://www.dflowautomation.com/#contact` — **no `id="contact"` exists** anywhere in local `index.html`. Once deployed, this link fails to scroll to any section.
- **Self-looping absolute links (`target="_blank" rel="noopener noreferrer"`):** 10 links point to `https://www.dflowautomation.com/...` with `target="_blank"`:
  - `L946`, `L1685`, `L1696` → `https://www.dflowautomation.com/projects.html` (also triggers **`307 Temporary Redirect`** → `/projects`)
  - `L1311`, `L1435`, `L1652`, `L1697` → `https://www.dflowautomation.com/#book-call` (reloads the same page in a new tab!)
  - `L1684` → `https://www.dflowautomation.com/#services`
  - `L1695` → `https://www.dflowautomation.com`
  - `L1698` → `https://www.dflowautomation.com/#contact` (broken fragment)
- **Fix:** Replace same-page links with relative anchors (`#services`, `#book-call`, `#top`), update `projects.html` links to `/projects` (same tab, no `target="_blank"`), and either remove `/#contact` or point it to `#book-call`.

### [Medium] 6. Missing Favicon Fallbacks (`favicon.ico` & `apple-touch-icon`)
- **Location:** `index.html:9` declares `<link rel="icon" type="image/svg+xml" href="favicon.svg" />`.
- **Evidence:** `favicon.svg` (924 bytes) is clean and valid, but there is **no `favicon.ico`** (32×32) and **no `apple-touch-icon.png`** (180×180) in the workspace. Safari/iOS home-screen bookmarks and legacy crawlers requesting `/favicon.ico` will continue receiving `404`.
- **Fix:** Generate `favicon.ico` and `apple-touch-icon.png` from `favicon.svg` and add `<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png" />`.

### [Low] 7. External Link Check Summary (Local Landing Page)
- `https://linkedin.com/in/don-sufrir/` (`L641, L1324, L1707`) → `200 OK` (valid; uses `rel="noopener noreferrer"`).
- `https://wa.me/639954470799` (`L1316, L1438, L1705`) → Valid WhatsApp deep-link format (`rel="noopener noreferrer"` present; note local Windows curl/Python TLS store flagged intermediate root, standard browsers resolve `wa.me` normally).
- `mailto:dflowautomation@gmail.com` (`L1320, L1441, L1706`) → Valid `mailto:` URI.

---

## 2.3 Crawl, Indexability & Structured Data (Local Landing Page)

### [High] 8. Missing `robots.txt`, `sitemap.xml`, and Cloudflare `_headers` / `_redirects` in Workspace
- Deploying this workspace directly to Cloudflare Pages will leave `/sitemap.xml` at **404**, `/robots.txt` without crawl/sitemap directives, `.html` URLs on **307**, and static assets on `Cache-Control: max-age=0`.
- **Fix:** Add `robots.txt`, `sitemap.xml`, `_redirects` (301 for `index.html`/`projects.html` and non-www→www if managed via Pages), and `_headers` (cache control + security headers) to the project root.

### [High] 9. JSON-LD Structured Data Errors, Policy Violations & Content Mismatches (`index.html:35–248`)
JSON syntax is valid, but Google Rich Results / Schema.org compliance has 4 concrete issues:
1. **Self-serving `aggregateRating` & `review` on `Organization` / `ProfessionalService` (`L61–95`):** Google Search Central's Review Snippet guidelines explicitly disallow self-serving reviews on `LocalBusiness` (`ProfessionalService`) and `Organization` entities hosted on the business's own site — Google will ignore or flag these in Search Console. Additionally, `Review` entries at `L70` and `L83` omit `datePublished`.
2. **Missing required `ProfessionalService` (`LocalBusiness`) fields (`L40–96`):** `ProfessionalService` requires `image` and `address` (e.g., `PostalAddress` with `addressCountry: "PH"`) and recommends `logo` in Google's Rich Results Test. Currently none of those three properties are present on the `#organization` node.
3. **`email` format (`L44`):** Uses `"mailto:dflowautomation@gmail.com"` instead of `"dflowautomation@gmail.com"`.
4. **`FAQPage` text drift (`L161–245` vs `L1468–1635`):** Google requires `FAQPage` structured data text to match the visible page text. Several questions/answers differ between JSON-LD and HTML:
   - Q3 JSON-LD (`L182`): `"Can you automate my specific tools like Notion, Airtable, Shopify, HubSpot, Slack, or Xero?"` vs HTML (`L1504`): `"3. Can you automate my specific stack (Notion, Airtable, Shopify, HubSpot, Slack, Xero, etc.)?"`
   - Q5 JSON-LD (`L198`): `"How much does AI automation actually cost, and will I get hit with surprise API or task bills?"` vs HTML (`L1538`): `"5. How much does AI automation actually cost — will I get hit with surprise API or task bills?"`
   - Q9 JSON-LD (`L230`): `"Is this just basic Zapier tutorials, or real Agentic AI systems?"` vs HTML (`L1606`): `"9. Is this just hype and basic Zapier tutorials, or real Agentic AI systems?"`
   - Answers in Q1, Q2, Q4, Q5, Q7, Q8, Q9, Q10 also have minor wording differences.
5. **Missing `WebSite` & `WebPage` nodes:** Adding `@type: "WebSite"` and `@type: "WebPage"` to `@graph` improves entity linking (`publisher` / `mainEntity` / `about`).

### [Medium] 10. Minor HTML Semantics & Meta Hygiene (`index.html`)
- **Unassociated `<label>` (`index.html:1007`):** `<label id="coverage-label">Target automation coverage</label>` is not associated with a labelable form control (it labels a `role="radiogroup"` of `<button>`s). Replace `<label>` with `<span class="slider-group__label" id="coverage-label">` to pass W3C HTML validation.
- **Hidden `<h3>` in DOM outline (`index.html:1426`):** `#form-confirm` is hidden (`display: none`) until submission, yet places `<h3>Your Audit Details Are Ready!</h3>` in the static document outline.
- **Missing Open Graph image metadata & robots hint:** Add `og:image:width`, `og:image:height`, `og:image:alt`, `og:locale="en_US"`, and `<meta name="robots" content="index, follow, max-image-preview:large" />`.
- **Mobile usability:** `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` (`L5`), responsive breakpoints, `overflow-x: clip`, touch-friendly button sizes (`≥42px`), and accessible mobile drawer (`aria-expanded`, Escape close) are all well implemented.

---

## Prioritized Technical SEO Action Plan

### P0 — Critical (Fix Before / At Launch)
1. **Enforce single canonical host & protocol on Cloudflare:** 301 redirect `http://` → `https://` and `dflowautomation.com` → `www.dflowautomation.com`; enable HSTS.
2. **Optimize `avatar.jpg` (3.26 MB → <15 KB WebP/JPG) & create dedicated `og-image.png` (`1200×630`, <200 KB):** Update `index.html:18, 25, 51, 626` and add `og:image:width`/`height`/`alt`.
3. **Add `robots.txt` and `sitemap.xml`** to the repo root (and deploy).
4. **Fix `/projects` static rendering** (live `/projects` is currently empty HTML with JS-injected cards) and replace all `projects.html` / `index.html` links with clean URLs (`/projects`, `/`) + `301` redirects in `_redirects`.

### P1 — High (Immediate Local `index.html` Polish)
5. **Fix 10 self-looping `target="_blank"` links & broken `/#contact` anchor** in local `index.html` (`L946, L1311, L1435, L1652, L1684–1685, L1695–1698`).
6. **Repair JSON-LD (`index.html:35–248`):** Add `image`, `logo`, `address` to `#organization`; fix `email` format; sync `FAQPage` strings verbatim with visible HTML; remove or reconsider self-serving `aggregateRating`/`review` on `Organization`/`ProfessionalService`; add `WebSite`/`WebPage` nodes.
7. **Trim Google Fonts payload (`index.html:30`):** Subset `Orbitron` (or inline SVG logo), reduce font weights from 15 to ~8–9.

### P2 — Medium (Performance & Validation Polish)
8. **Remove `data-reveal` from `.metrics-strip` (`index.html:471`)** to prevent above-the-fold opacity flicker.
9. **Add `favicon.ico` & `apple-touch-icon.png`** fallbacks alongside `favicon.svg`, and add `decoding="async"` to `<img>`.
10. **Add Cloudflare `_headers`** for long-lived caching (`max-age=31536000, immutable` on versioned assets) and minify CSS/JS for production.
11. **Fix `<label id="coverage-label">` (`index.html:1007`)** to `<span>` and change hidden `#form-confirm` `<h3>` (`L1426`) to `<p>`.
