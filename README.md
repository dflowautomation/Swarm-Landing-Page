# DFlowAutomation — High-Converting AI Workflow Automation Landing Page

A zero-dependency, static HTML/CSS/JavaScript landing page and multi-page site for **[DFlowAutomation](https://www.dflowautomation.com)**, an AI workflow automation and CRM consultancy founded by **Epifanio "Don" Sufrir** (Philippines, serving clients worldwide remotely).

Built for speed, organic search visibility, and conversion — with every **Book a Strategy Call** CTA across all three pages routing directly to [`https://www.dflowautomation.com/#book-call`](https://www.dflowautomation.com/#book-call) and the **Explore All 10 Verified AI Automation Case Studies** archive CTA routing to [`https://www.dflowautomation.com/#projects`](https://www.dflowautomation.com/#projects).

---

## Key Features

- **Dark-Mode Glassmorphism & Interactive `#bgCanvas` Background**: Deep dark canvas (`#0a0a12`), purple (`#a855f7`) to cyan (`#06b6d4`) gradient accents, and a full-viewport interactive particle-network `<canvas id="bgCanvas">` with mouse/touch repulsion, `devicePixelRatio` scaling (capped at `2`), automatic `visibilitychange` pause/resume, and a static frame fallback for `prefers-reduced-motion: reduce`.
- **Interactive AI Automation ROI Calculator (`#roi-calculator`)**: Live sliders, business-size presets (*Solo Founder*, *Growing Team*, *Scaling Agency*), automation coverage toggles (`50%`, `70%`, `85%`), dynamic tier recommendations, and an **Estimated Automation Fee** calculated as **5% of Estimated Annual Value Reclaimed, rounded to the nearest `$10`, with a `$500` minimum floor**.
- **Transparent Engagement Pricing (`#pricing`)**: Balanced 3-column desktop grid covering:
  - **Focused Automation Build**: `Starting at $500` (3–7 days)
  - **Full AI Agent & CRM System**: `$1,000 – $10,000+` (2–6 weeks)
  - **Ongoing Support & Retainer**: `$300 – $500 / mo` (monthly retainer, priority support)
- **Proven Production Case Studies (`#case-studies`)**: Highlights 6 verified production deployments across **n8n**, **Make.com**, and **GoHighLevel**, with `"Explore All 10 Verified AI Automation Case Studies →"` linking directly to the Featured Projects section on [`https://www.dflowautomation.com/#projects`](https://www.dflowautomation.com/#projects).
- **Accessible 12-Item FAQ Accordion (`#faq`)**: Semantic `<h3>` + `<button aria-expanded>` accordions with 1:1 `FAQPage` JSON-LD parity covering coding requirements, n8n vs. Make.com vs. Zapier vs. GoHighLevel, ROI, pricing, data privacy, VAPI voice agents, and Zapier-to-n8n migration.
- **Direct Booking Handoff (17 CTAs)**: All 17 Strategy Call links across `index.html` (11), `privacy.html` (3), and `terms.html` (3) redirect straight to `https://www.dflowautomation.com/#book-call`.
- **Performance & Optimized Media**: Trimmed Google Fonts (`Sora`, `Manrope`, `Playfair Display` italic, `JetBrains Mono`), custom inline SVG hero workflow diagram, optimized `240×240` retina `founder-avatar.jpg` (`7.5 KB`), `1200×630` `og-image.png`, `180×180` `apple-touch-icon.png`, and `favicon.svg` + `favicon.ico`.
- **Technical SEO & Legal Trust Pages**: Complete Open Graph / Twitter Card metadata, JSON-LD `@graph` (`Organization`/`ProfessionalService`, `Service`, `FAQPage`), `robots.txt`, `sitemap.xml`, Cloudflare Pages `_redirects` & `_headers` (301 canonical HTTPS/www + HSTS preload + immutable asset caching), plus dedicated `privacy.html` (`/privacy`) and `terms.html` (`/terms`) pages.

---

## Repository Structure

```text
.
├── index.html                  # Main conversion landing page (Hero, Services, Case Studies, ROI Calculator, Pricing, Testimonials, 12 FAQs, Footer)
├── privacy.html                # Privacy Policy (10 sections, /privacy)
├── terms.html                  # Terms of Service (11 sections, /terms)
├── styles.css                  # Responsive dark-mode glassmorphism stylesheet (375px–1440px+, WCAG AA contrast)
├── script.js                   # Zero-dependency JS (#bgCanvas particle network, mobile drawer, ROI calculator, FAQ accordion, scroll reveal)
├── founder-avatar.jpg          # Optimized 240×240 retina founder portrait (7.5 KB)
├── og-image.png                # Branded 1200×630 Open Graph / Twitter social preview image
├── apple-touch-icon.png        # 180×180 Apple touch icon
├── favicon.svg                 # Scalable vector favicon
├── favicon.ico                 # 32×32 legacy ICO favicon
├── robots.txt                  # Search engine crawl directives & sitemap pointer
├── sitemap.xml                 # XML sitemap covering /, /privacy, and /terms
├── _redirects                  # Cloudflare Pages / static host 301 HTTPS+www canonical host redirects
├── _headers                    # HSTS preload, security headers, and 1-year immutable caching for static assets
├── README.md                   # Repository documentation
└── docs/
    ├── research.md             # Verified brand facts, services, pricing, testimonials & URLs
    ├── copy.md                 # Conversion copywriting & SEO metadata blueprint
    ├── seo-audit-technical.md  # Technical SEO & Core Web Vitals audit
    ├── seo-audit-content.md    # On-page & structured data audit
    ├── seo-audit-keywords.md   # High-intent commercial keyword audit
    ├── seo-audit-links.md      # Internal linking & anchor audit
    ├── seo-audit-ranked.md     # Prioritized SEO fix roadmap
    ├── content-plan-questions.md    # 80 real business AI automation questions across 8 clusters
    ├── content-plan-competitors.md  # 10-query SERP competitor analysis
    ├── content-plan-outlines.md     # 10 prioritized content page outlines
    ├── content-plan-strategy.md     # Dual-hub internal linking & publishing strategy
    ├── content-plan-verification.md # Claim-by-claim content plan verification ledger
    ├── test-report.md          # Desktop (1440×900) & Phone (390×844) browser QA report
    └── verification-report.md  # Independent fix-by-fix verification report
```

---

## Local Preview

Because the site has zero build steps or external package dependencies, you can preview it immediately:

- **Open directly in your browser**: Open `index.html` (or `privacy.html`, `terms.html`) directly in Chrome, Edge, or Firefox.
- **Serve locally with Python**:
  ```bash
  python -m http.server 8080
  ```
  Then visit `http://localhost:8080`.
- **Serve locally with Node.js**:
  ```bash
  npx serve .
  ```

---

## Deployment (Cloudflare Pages / Static Host)

1. Connect this repository to **Cloudflare Pages** (or any static host supporting `_redirects` and `_headers`):
   - **Build command**: *(none — leave blank)*
   - **Build output directory**: `/` (repository root)
2. Bind the custom domain `www.dflowautomation.com` (and apex `dflowautomation.com`) so `_redirects` enforces 301 redirects to `https://www.dflowautomation.com`.
3. **Post-Deploy Checklist**:
   - Confirm `http://dflowautomation.com`, `https://dflowautomation.com`, and `http://www.dflowautomation.com` all 301-redirect cleanly to `https://www.dflowautomation.com/`.
   - Confirm `/robots.txt`, `/sitemap.xml`, `/privacy`, `/terms`, and `/og-image.png` return HTTP `200`.
   - Submit `https://www.dflowautomation.com/sitemap.xml` in **Google Search Console** and request indexing for `/`.

---

## Contact & Official Links

- **Website**: [https://www.dflowautomation.com](https://www.dflowautomation.com)
- **Book a Free 30-Min Strategy Call**: [https://www.dflowautomation.com/#book-call](https://www.dflowautomation.com/#book-call)
- **Featured Projects**: [https://www.dflowautomation.com/#projects](https://www.dflowautomation.com/#projects)
- **WhatsApp**: [+63 995 447 0799](https://wa.me/639954470799)
- **Email**: [dflowautomation@gmail.com](mailto:dflowautomation@gmail.com)
- **LinkedIn**: [Epifanio "Don" Sufrir](https://linkedin.com/in/don-sufrir/)
