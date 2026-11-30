# Keyword SEO Audit: DFlowAutomation (Live Site vs. Local Landing Page)

**Audit Date:** November 30, 2026  
**Auditor:** `keyword-seo`  
**Scope:**
- **Live Site (Production):** `https://www.dflowautomation.com/` and `https://www.dflowautomation.com/projects.html` (plus client-side `script.js` inspection)
- **Local Landing Page (Staging):** `d:\Home\dflowautomation\Swarm Landing Page\index.html`

> **Audit Mode:** Read-only analysis. No production or local code files were modified.

---

## Executive Summary

The **Local Landing Page (`index.html`)** is a major SEO upgrade over the **Live Site**—replacing an empty JS-typed `<h1>`, client-side-only projects/testimonials, and zero structured data with static crawlable HTML, a keyword-aligned `<title>`, 6 static case studies, 10 FAQs, and 3 JSON-LD schema graphs (`Organization`/`ProfessionalService`, `Service`, `FAQPage`).

However, **both versions still miss substantial high-intent buyer search demand**:
1. **Live Site Critical Gaps:** Empty raw-HTML `<h1>` (populated only via JS typing loop), 100% JS-injected portfolio/testimonials (invisible to non-JS crawlers and thin on `/projects.html`), no JSON-LD, no canonical tag, and personal-brand-heavy `<title>` (`Epifanio 'Don' Sufrir – AI Automation Specialist`) that wastes prime title real estate.
2. **Local Landing Page Gaps:** While much stronger on core platform names (`n8n`, `Make.com`, `Zapier`, `GoHighLevel`), it completely misses or severely under-targets high-converting commercial queries including **"AI automation agency"**, **"n8n consultant / hire n8n developer"**, **"AI voice agent / AI receptionist"**, **"WhatsApp AI chatbot for business"**, **"RAG / knowledge-base AI assistant"**, **"Zapier alternative self-hosted n8n / migration"**, **"AI sales automation"**, and **"lead qualification automation"**.
3. **Single-Page Ceiling:** Relying on a single landing page caps keyword breadth. High-intent vertical and platform queries (e.g., VAPI voice agents, GoHighLevel specialist, n8n self-hosted migration) require dedicated service/comparison pages in Phase 2 to rank competitively.

---

## 1. Current Keyword Coverage Audit

### 1A. Live Site (`https://www.dflowautomation.com/` & `/projects.html`)

#### Live Home Page (`https://www.dflowautomation.com/`)

| Element | Exact Content / Terms Extracted | SEO Assessment |
| :--- | :--- | :--- |
| **`<title>`** | `DFlowAutomation \| Epifanio 'Don' Sufrir – AI Automation Specialist` | Brand + personal name consumes ~60% of title. Only 1 non-branded term (`AI Automation Specialist`). Misses `workflow automation`, `n8n`, `AI agents`, `agency`. |
| **`meta description`** | `DFlowAutomation by Epifanio 'Don' Sufrir: Smart AI workflows that scale your business. AI Automation Specialist specializing in n8n, Make.com, Zapier & CRM integrations.` | Includes `AI workflows`, `AI Automation Specialist`, `n8n`, `Make.com`, `Zapier`, `CRM integrations`. Misses `GoHighLevel`, `AI agents`, `chatbots`, and CTA. |
| **`meta keywords`** | `AI automation, workflow automation, CRM integration, n8n, Make.com, Zapier, AI agent, business automation` | Obsolete tag (ignored by Google), though indicates original seed terms. |
| **`<h1>`** | **EMPTY in raw HTML** (`<span id="typingText"></span>`). JS cycles through: `Automate. Integrate. Elevate`, `AI Automation Expert`, `Workflow Architect`, `CRM Specialist`, `n8n Developer`. | **Critical SEO defect.** Search engines parsing initial HTML see an empty `<h1>`. Even with JS rendering, the cycling text is unstable and unanchored to a single primary keyword. |
| **`<h2>` Headings** | `Epifanio "Don" Sufrir`, `Services I Offer`, `Featured Projects`, `What Clients Say`, `Ready to Put Your Growth on Autopilot?`, `Frequently Asked Questions`, `Let's Work Together` | **Zero AI automation keywords in any `<h2>`.** Purely generic/navigational headings. |
| **`<h3>` Headings** | `AI Agent Development`, `Workflow Automation`, `CRM Integration`, `AI Chatbot Development`, `API Integration`, `Business Process Optimization`, `What to Expect`, `Book A Strategy Call`, `Reach Out Directly` | Good core service head terms in Services section, but lacks platform/solution modifiers (e.g., n8n, Make.com, Voice AI, WhatsApp, GoHighLevel). |
| **Hero / Body Copy** | `Smart AI workflows`, `n8n`, `Make.com`, `Zapier`, `AI Agents`, `CRM`, `cutting-edge AI automation`, `CRM workflow solutions`, `Serverless Architecture`, `OpenAI / Claude Integration`, `Memory & Context Management`, `Tool-calling Pipelines`, `n8n Self-hosted Workflows`, `Make.com Scenarios`, `Zapier Automations`, `GoHighLevel Setup`, `HubSpot Automation`, `Custom CRM Workflows`, `FB Messenger Bots`, `WhatsApp Automation`, `Lead Qualification Bots`, `REST & GraphQL APIs`, `Webhook Management`, `Process Mapping`, `Bottleneck Analysis`, `ROI-driven Automation`. | Thin overall copy; Projects (`#projectsGrid`) and Testimonials (`#testimonialsTrack`) are **empty containers in raw HTML** and only injected by `script.js` (hiding VAPI, Perplexity AI, Zendesk, Xero, Asana, PandaDoc, Klaviyo, Superchat, Google Gemini from raw HTML). |
| **FAQs (8 items)** | Tools (`n8n` self-hosted, `Make.com`, `Zapier`, `OpenAI`, `Anthropic`, `LangChain`, `GoHighLevel`, `HubSpot`), timeline (`3–7 days`, `2–6 weeks`), no coding required, ROI (`30–60 days`, `10–40 hours/week`), ongoing support/retainers, pricing (`$300`, `$1,000–$10,000+`), 50+ tools (`Slack`, `Notion`, `Airtable`, `Google Workspace`, `Shopify`, `WordPress`), data security (`n8n self-hosting`). | Useful base terms, but generic questions ("How long does a typical project take?", "How do you price your services?") lack long-tail search modifiers like "AI automation cost" or "n8n vs Make.com vs Zapier". |
| **JSON-LD / Schema** | **None.** | Missing `Organization`, `ProfessionalService`, `Service`, `FAQPage`, `Review`. |

#### Live Projects Archive (`https://www.dflowautomation.com/projects.html`)

| Element | Exact Content / Terms Extracted | SEO Assessment |
| :--- | :--- | :--- |
| **`<title>`** | `Projects Archive \| DFlowAutomation – Epifanio "Don" Sufrir` | Generic title. Misses `AI Automation Case Studies`, `n8n`, `Make.com`, `GoHighLevel`, `Zapier`. |
| **`meta description`** | `Detailed case studies and portfolio of AI agent development, workflow integrations, and CRM funnels built by Don Sufrir.` | Decent (`AI agent development`, `workflow integrations`, `CRM funnels`), but misses platform keywords. |
| **`<h1>`** | `Projects Archive` | **Generic.** Zero AI automation keywords in `<h1>`. |
| **Body Copy** | Filter buttons (`All`, `n8n`, `Make.com`, `Zapier`, `GoHighLevel`) + empty `<div id="projectsGrid">`. All 10 case studies (FB Page AI Chatbot, AI Math Solver, Zendesk Ticketing, Auto Sort Gmail Attachments, Asana-Xero Sync, Lead Qualifier + Voice Agent + Proposal Generator, Zapier+Asana CRM, Perspective Lead Routing, Facebook 3-Step Funnel, Conversational AI FB Messenger Appointment Bot) are **injected solely via `script.js`**. | **Severe thin-content risk.** Raw HTML has almost no indexable body copy (~150 words outside nav/footer). |
| **JSON-LD / Schema** | **None.** | Missing `CollectionPage` / `ItemList` / `CreativeWork`. |

---

### 1B. Local Landing Page (`d:\Home\dflowautomation\Swarm Landing Page\index.html`)

| Element | Exact Content / Terms Extracted | SEO Assessment |
| :--- | :--- | :--- |
| **`<title>`** | `DFlowAutomation \| AI Workflow Automation, Agents & n8n Experts` | **Strong improvement.** Targets `AI Workflow Automation`, `AI Agents`, and `n8n Experts` (61 chars — optimal SERP length). |
| **`meta description`** | `Scale your business on autopilot with DFlowAutomation. Custom AI agents, n8n, Make.com, Zapier & GoHighLevel workflows. Book your free 30-min strategy call.` | Well-crafted (156 chars). Covers `Custom AI agents`, `n8n`, `Make.com`, `Zapier`, `GoHighLevel workflows` + CTA. |
| **`<h1>`** | `AI Workflow Automation That Runs Your Business on Autopilot` | **Static, crawlable, keyword-front-loaded.** Targets primary head term `AI Workflow Automation`. |
| **`<h2>` Headings** | 1. `Your Team Shouldn't Be the Glue Between Disconnected Tools`<br>2. `Smart AI Workflows Engineered for Measurable Business Outcomes`<br>3. `Real Results from Real Businesses`<br>4. `Calculate How Much Time & Money Manual Work Is Costing You`<br>5. `From Bottleneck to Live System — With Zero Surprises`<br>6. `Trusted by Entrepreneurs & Creators Who Value Their Time`<br>7. `Get Your Custom AI Automation Roadmap — 100% Free`<br>8. `Honest Answers Before You Automate`<br>9. `Ready to Put Your Growth on Autopilot?` | **Major missed opportunity.** Only 2 of 9 `<h2>`s contain AI/automation keywords (`Smart AI Workflows`, `Custom AI Automation Roadmap`). Case Studies, ROI Calculator, Pricing, Testimonials, and FAQ `<h2>`s use brand/emotional phrasing instead of searchable commercial modifiers (e.g., "AI Automation Case Studies", "AI Automation ROI Calculator", "AI Automation Pricing"). |
| **`<h3>` Headings** | **Services:** `AI Agent Development`, `Workflow Automation (n8n, Make.com & Zapier)`, `CRM Integration & Customization`, `AI Chatbot Development`, `API Integration & Custom Connectors`, `Business Process Optimization`.<br>**Case Studies:** `Facebook Page AI Sales & Support Chatbot`, `Autonomous Lead Qualifier, AI Voice Agent & Proposal Generator`, `Facebook 3-Step Lead Funnel & No-Show Prevention System`, `Zendesk AI Customer Support Ticketing & Triage System`, `Asana-to-Xero Accounting Sync Automation`, `Conversational AI FB Messenger Appointment Bot`.<br>**Process/Pricing:** `Free 30-Minute Strategy Call & Audit`, `Custom Build & Production Testing`, `Smooth Launch, Walkthrough & Ongoing Support`, `Focused Automation Build`, `Full AI Agent & CRM System`, `Ongoing Support & Retainer`. | **Much stronger than Live Site.** All 6 Services and 6 Case Studies are static HTML `<h3>`s with real terms (`AI Voice Agent`, `AI Sales & Support Chatbot`, `Zendesk AI Customer Support`, `Asana-to-Xero Accounting Sync`, `n8n, Make.com & Zapier`). However, Voice AI, WhatsApp, and GoHighLevel don't have top-level Service `<h3>` ownership. |
| **Body Copy & Stack Marquee** | Adds rich static coverage of: `self-hosted n8n`, `Make.com scenarios`, `GoHighLevel CRM systems`, `Google Gemini`, `OpenAI`, `Claude`, `LangChain`, `VAPI Voice AI`, `Perplexity AI`, `HubSpot`, `WhatsApp Business API`, `FB Messenger API`, `Slack`, `Notion`, `Airtable`, `Xero`, `Asana`, `Zendesk`, `Shopify`, `PandaDoc`, `Klaviyo`, `Superchat`, `WordPress`, `Agentic AI systems`, `sub-5-second AI lead response`, `error-handling branches`, `execution logging`, `monthly retainer plans`. | High topical breadth for tools and integrations. Missing commercial buyer descriptors (`agency`, `consultant`, `hire`, `for small business`, `SMB`, `RAG`, `AI receptionist`, `Zapier alternative`, `migration`). |
| **FAQs (10 items)** | Upgraded questions include: `use AI automation`, `difference between n8n, Make.com, Zapier, and GoHighLevel`, `automate my specific stack (Notion, Airtable, Shopify, HubSpot, Slack, Xero)`, `realistic ROI`, `How much does AI automation actually cost`, `kinds of businesses`, `data secure with AI workflows` (`self-hosted n8n`), `workflow breaks in production`, `basic Zapier tutorials, or real Agentic AI systems`, `Free 30-Minute Strategy Call`. | Strong commercial FAQ coverage (cost, comparison, security, ROI, Agentic AI). Still missing FAQs on **AI voice agents / AI receptionists**, **WhatsApp AI chatbots**, **RAG / internal knowledge base AI**, and **migrating from Zapier/Make to self-hosted n8n**. |
| **JSON-LD / Schema** | 3 graphs: `["Organization", "ProfessionalService"]` (with `founder`, `priceRange`, `aggregateRating`, 2 `Review`s), `Service` (`AI Workflow Automation & CRM Integration` with 6 `Offer` items), and `FAQPage` (all 10 FAQs). | **Huge upgrade over Live Site.** Note: `AI Automation and CRM Workflow Consultancy` appears in JSON-LD description, and `AI Voice Agent` / `VAPI` is absent from the `OfferCatalog`. |

---

### 1C. Side-by-Side Coverage Comparison (Live vs. Local)

| SEO Keyword Dimension | Live Site (`/` & `/projects.html`) | Local Landing Page (`index.html`) |
| :--- | :--- | :--- |
| Primary keyword in `<title>` | Weak (`AI Automation Specialist` only) | Strong (`AI Workflow Automation, Agents & n8n Experts`) |
| Crawlability of `<h1>` | **Broken** (empty in raw HTML; JS-typed) | Strong (static `AI Workflow Automation...`) |
| Keywords in `<h2>` headings | **0 / 7** `<h2>`s have target keywords | **2 / 9** `<h2>`s have target keywords (still under-optimized) |
| Case study keywords in raw HTML | **0 / 10** (JS-injected only) | **6 / 10** in static HTML (`VAPI`, `Zendesk`, `Xero`, `Messenger`, `GoHighLevel`) |
| Structured Data (JSON-LD) | **None** | Present (`Organization`/`ProfessionalService`, `Service`, `FAQPage`) |
| "AI Automation Agency" / "Consultant" | Missing | Missing from visible copy ("Consultancy" in JSON-LD only) |
| "AI Voice Agent" / "AI Receptionist" | Hidden in JS only (`Voice Agent`) | Mentioned in Case Study 2 & FAQ 9; absent from `<title>`, Services, and Schema |
| "WhatsApp AI Chatbot" | Generic (`WhatsApp Automation` bullet) | Mentioned inside Service 4 body/chip; no dedicated heading or case study |
| "Zapier Alternative / n8n Migration" | Missing | Implied in FAQ 5 ("legacy tools"), exact phrase missing |
| "RAG / Knowledge-Base AI Assistant" | Missing | Missing |

---

## 2. Missing & Underused High-Intent AI Automation Terms

The following search terms represent real B2B/SMB buyer demand that DFlowAutomation's actual capabilities (n8n, Make.com, GoHighLevel, VAPI, OpenAI/Claude/Gemini, WhatsApp/Messenger, CRM/API) already fulfill, but which are **missing or severely underused** across both the live site and local landing page.

### Cluster A: Agency, Consultant & Hire-Intent Terms (Highest Commercial Value)
1. **`AI workflow automation agency` / `AI automation agency`** — Completely missing as a self-descriptor on both live and local sites (local only says "agencies" as a client type). High-volume buyer query for outsourcing end-to-end builds.
2. **`n8n consultant` / `n8n automation expert` / `hire n8n developer`** — Local uses `n8n Experts` in `<title>` only; `n8n consultant` and `hire n8n developer` are missing everywhere.
3. **`Make.com automation agency` / `Make.com consultant`** — Missing from both sites despite Make.com being a core service and case study platform.
4. **`GoHighLevel automation specialist` / `GoHighLevel expert` / `GHL automation agency`** — Missing from both sites despite 2 GoHighLevel case studies and GHL being featured in hero/services.
5. **`AI automation consultant` / `AI automation consulting services`** — Only "Consultancy" appears in local JSON-LD; absent from visible headings and copy.
6. **`custom AI agents for SMBs` / `AI automation for small business` / `done-for-you AI automation`** — Local says "Done-For-You" in FAQ 1 and Founder strip, but never pairs it with `AI automation for small business` or `custom AI agents for SMBs`.

### Cluster B: AI Voice Agents & Phone Automation (High-Growth Transactional Demand)
7. **`AI voice agent` / `AI voice agent for business`** — Live hides it in JS; Local mentions it only in Case Study 2 and FAQ 9 (not in `<title>`, Services H3, or JSON-LD `OfferCatalog`).
8. **`AI receptionist` / `AI phone receptionist` / `24/7 AI answering service`** — **100% missing** from both live and local sites, even though DFlowAutomation builds VAPI voice agents for lead qualification and booking.
9. **`VAPI voice agent developer` / `VAPI AI integration` / `Retell AI voice agent`** — Local mentions `VAPI` as a tool chip, never as a searchable service phrase (`VAPI voice agent development` / `VAPI integration`).
10. **`AI appointment setter` / `automated outbound calling AI`** — Missing from both sites despite Case Study 2 literally being an outbound VAPI voice qualifier.

### Cluster C: Chatbots, Messaging & RAG / Knowledge-Base AI
11. **`WhatsApp AI chatbot for business` / `WhatsApp automation agency`** — Local mentions `WhatsApp Business API` in Service 4 body, but misses the exact high-intent buyer phrase `WhatsApp AI chatbot for business`.
12. **`RAG AI assistant` / `custom knowledge-base AI assistant` / `AI chatbot trained on your business data`** — **100% missing** from both sites. Buyers increasingly search for "RAG chatbot" or "internal knowledge base AI assistant" (connecting Notion/Drive/PDFs/Slack to LLMs without hallucinations).
13. **`AI customer support automation` / `customer support AI chatbot`** — Local has a Zendesk case study (`Zendesk AI Customer Support Ticketing & Triage System`), but misses the broader commercial head terms `AI customer support automation` and `customer support AI chatbot`.

### Cluster D: Sales, Lead Qualification & CRM Workflow Automation
14. **`lead qualification automation` / `AI lead qualification`** — Live has `Lead Qualification Bots` once; Local has `outbound lead qualification` once. Neither targets `lead qualification automation` in headings or dedicated copy.
15. **`CRM workflow automation` / `HubSpot automation specialist`** — Local uses `CRM Integration & Customization`, missing the exact high-intent query `CRM workflow automation` and `HubSpot automation specialist`.
16. **`AI sales automation` / `AI outbound sales automation` / `automated lead enrichment`** — **100% missing** from both sites, even though Case Study 2 (Perplexity AI research + VAPI call + PandaDoc proposal) is a textbook AI sales automation pipeline.
17. **`AI proposal generator` / `automated client onboarding`** — Local mentions "Proposal Generator" in Case Study 2, but misses `automated client onboarding` (even though Asana + Drive + Gmail setup is in the Zapier case study).

### Cluster E: Migration, Self-Hosting & Comparison Intent
18. **`Zapier alternative self-hosted n8n` / `Zapier to n8n migration` / `Make.com to n8n migration`** — **100% missing** from both sites. Local FAQ 5 alludes to cutting "per-task costs compared to legacy tools" without naming Zapier/Make migration or `Zapier alternative`. Massive bottom-of-funnel buyer segment escaping high SaaS bills.
19. **`self-hosted n8n setup service` / `private AI workflow automation`** — Local uses `self-hosted n8n` well, but lacks service-intent modifiers (`setup service`, `deployment`, `private AI`).
20. **`n8n vs Make.com vs Zapier`** — Local FAQ 2 asks "What is the difference between n8n, Make.com, Zapier, and GoHighLevel", which is good, but lacks a dedicated SEO comparison page to capture high-volume research traffic.

### Cluster F: Pricing, ROI & Industry Verticals
21. **`AI automation pricing` / `AI workflow automation cost`** — Local has a Pricing section (`#pricing`) and FAQ 5 ("How much does AI automation actually cost"), but the Pricing `<h2>` (`From Bottleneck to Live System — With Zero Surprises`) omits `Pricing` and `AI Automation` entirely.
22. **`AI automation ROI calculator`** — Local has an interactive ROI calculator (`#roi-calculator`), yet the `<h2>` (`Calculate How Much Time & Money Manual Work Is Costing You`) omits `AI Automation ROI Calculator` (only present in the small uppercase eyebrow).
23. **`AI automation for agencies` / `AI automation for e-commerce` / `AI automation for service businesses`** — Only mentioned briefly in a comma-separated list in Local FAQ 6; no dedicated sections or vertical landing pages.
24. **`accounting workflow automation` / `Xero automation` / `back-office automation`** — Local has the Asana-to-Xero case study, but misses the commercial category terms `back-office automation` and `accounting workflow automation`.

---

## 3. Keyword-to-Page Mapping

| # | Missing / Underused Keyword | Search Intent | Priority | Current Status (Live / Local) | Recommended Placement |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **AI workflow automation agency** / **AI automation agency** | Transactional / Commercial | **High** | Missing / Missing | **Existing `index.html`**: `<title>` or Hero subhead, About/Founder strip, JSON-LD `description` & `alternateName`. |
| 2 | **n8n consultant** / **hire n8n developer** / **n8n automation expert** | Transactional | **High** | JS-only / Title-only | **Existing `index.html`**: Service 2 `<h3>` & body + FAQ 2.<br>**New Page**: `/services/n8n-automation-consultant/` |
| 3 | **AI voice agent** / **VAPI voice agent** / **AI receptionist** | Transactional / Commercial | **High** | JS-only / Weak (CS2, FAQ9) | **Existing `index.html`**: Add to Service 4 (`AI Chatbots & Voice Agents`) or new Service card, JSON-LD `OfferCatalog`, new FAQ.<br>**New Page**: `/services/ai-voice-agents-vapi/` |
| 4 | **GoHighLevel automation specialist** / **GHL automation agency** | Transactional | **High** | Missing / Missing | **Existing `index.html`**: Service 3 (`CRM Workflow Automation & GoHighLevel`) `<h3>` & body.<br>**New Page**: `/services/gohighlevel-automation-specialist/` |
| 5 | **Make.com automation agency** / **Make.com consultant** | Transactional | **High** | Missing / Missing | **Existing `index.html`**: Service 2 body & Case Studies intro.<br>**New Page**: `/services/make-com-automation-agency/` |
| 6 | **WhatsApp AI chatbot for business** | Transactional / Commercial | **High** | Weak / Weak | **Existing `index.html`**: Service 4 `<h3>`/body + new FAQ.<br>**New Page**: `/services/whatsapp-ai-chatbot/` |
| 7 | **Zapier alternative self-hosted n8n** / **Zapier to n8n migration** | Commercial / Transactional | **High** | Missing / Missing | **Existing `index.html`**: FAQ 5 & Why DFlowAutomation gain bullet.<br>**New Page**: `/services/zapier-to-n8n-migration/` (or `/guides/zapier-alternative-self-hosted-n8n/`) |
| 8 | **Lead qualification automation** / **AI lead qualification** | Commercial | **High** | Weak / Weak | **Existing `index.html`**: Hero subhead, Case Study 2 copy, Service 1/4 copy. |
| 9 | **CRM workflow automation** | Commercial | **High** | Weak / Weak | **Existing `index.html`**: Service 3 `<h3>` (upgrade from "CRM Integration & Customization" to "CRM Workflow Automation (GoHighLevel & HubSpot)"). |
| 10 | **Custom AI agents for SMBs** / **AI automation for small business** | Commercial | **High** | Missing / Missing | **Existing `index.html`**: Hero subhead, Service 1 body, FAQ 6. |
| 11 | **AI automation consultant** / **AI automation consulting** | Transactional | **High** | Missing / JSON-LD only | **Existing `index.html`**: Founder strip (`AI Automation Consultant & Specialist`) and Meta Description / Hero eyebrow. |
| 12 | **AI sales automation** / **automated lead enrichment** | Commercial | **Medium** | Missing / Missing | **Existing `index.html`**: Case Study 2 description & Service 1 copy.<br>**New Page**: `/solutions/ai-sales-automation/` |
| 13 | **RAG AI assistant** / **knowledge-base AI assistant** | Commercial / Informational | **Medium** | Missing / Missing | **Existing `index.html`**: Service 1 (`AI Agent & RAG Assistant Development`) chip/body + new FAQ.<br>**New Page**: `/services/rag-knowledge-base-ai-assistant/` |
| 14 | **AI automation pricing** / **AI workflow automation cost** | Commercial | **Medium** | Weak / Weak | **Existing `index.html`**: Pricing section `<h2>` (e.g., `Transparent AI Automation Pricing — With Zero Surprises`) + FAQ 5. |
| 15 | **AI automation ROI calculator** | Commercial / Informational | **Medium** | Missing / Eyebrow-only | **Existing `index.html`**: ROI section `<h2>` (e.g., `AI Automation ROI Calculator: See What Manual Work Costs You`). |
| 16 | **AI customer support automation** / **customer support AI chatbot** | Commercial | **Medium** | Missing / Weak (CS4) | **Existing `index.html`**: Case Study 4 copy & Service 4 copy. |
| 17 | **Self-hosted n8n setup service** / **private AI workflows** | Transactional | **Medium** | Missing / Partial | **Existing `index.html`**: Pricing Tier 2 bullet, FAQ 7.<br>**New Page**: `/services/n8n-automation-consultant/` (dedicated section) |
| 18 | **Make.com to n8n migration** | Transactional / Commercial | **Medium** | Missing / Missing | **New Page**: `/guides/make-vs-n8n-migration/` (and mention in FAQ 2/5). |
| 19 | **n8n vs Make.com vs Zapier** | Informational / Commercial | **Medium** | Missing / Partial (FAQ 2) | **Existing `index.html`**: Keep FAQ 2.<br>**New Page**: `/guides/n8n-vs-make-vs-zapier/` (high-traffic comparison hub linking to `#book-call`). |
| 20 | **AI appointment setter** / **automated appointment booking** | Commercial | **Medium** | Missing / Partial (CS6) | **Existing `index.html`**: Case Study 3 & 6 descriptions, Service 4 copy. |
| 21 | **AI automation for agencies** / **for e-commerce** / **for service businesses** | Commercial | **Medium** | Missing / Brief (FAQ 6) | **Existing `index.html`**: Expand FAQ 6.<br>**New Pages (Phase 2)**: `/industries/agencies/`, `/industries/ecommerce/`. |
| 22 | **Back-office automation** / **accounting workflow automation** (`Xero automation`) | Commercial | **Low** | Missing / Weak (CS5) | **Existing `index.html`**: Case Study 5 description & Service 2 copy.<br>**Existing `/projects.html`**: Static HTML case study cards. |
| 23 | **Automated client onboarding** | Commercial | **Low** | Missing / Missing | **Existing `/projects.html`**: Static HTML card for Zapier + Asana + Drive + Gmail onboarding build. |
| 24 | **HubSpot automation specialist** | Transactional | **Low** | Missing / Weak | **Existing `index.html`**: Service 3 body & chips (already mentions HubSpot; reinforce with "HubSpot workflow automation"). |

---

## 4. Prioritized Recommendations (Ready for Review)

### Phase 1: Immediate On-Page Wins on `index.html` (No New Pages Needed)
1. **Optimize `<h2>` Headings for Search Intent:** Update generic `<h2>`s on `index.html` to naturally incorporate high-intent terms without losing editorial voice:
   - Case Studies `<h2>`: *"AI Automation Case Studies: Real Results from Real Businesses"*
   - ROI Calculator `<h2>`: *"AI Automation ROI Calculator: What Manual Work Is Costing You"*
   - Pricing `<h2>`: *"Transparent AI Automation Pricing & Process — Zero Surprises"*
2. **Elevate Voice AI, WhatsApp & RAG in Services + JSON-LD:**
   - Expand Service 4 (`AI Chatbot Development`) or add Voice AI explicitly: **"AI Chatbots & Voice Agents (WhatsApp, Messenger & VAPI)"** and mirror it in JSON-LD `hasOfferCatalog`.
   - Upgrade Service 3 (`CRM Integration & Customization`) to **"CRM Workflow Automation (GoHighLevel & HubSpot)"**.
   - Add **RAG / Knowledge-Base AI Assistants** and **Lead Qualification Automation** into Service 1 (`AI Agent Development`) copy and chips.
3. **Capture Agency, Consultant & Migration Intent:**
   - Naturally weave **`AI workflow automation agency`**, **`n8n consultant`**, and **`custom AI agents for SMBs`** into the Hero subhead, Founder strip, and Service 2 copy.
   - Update FAQ 5 to explicitly include **`Zapier alternative`** and **`Zapier/Make to self-hosted n8n migration`**.
   - Add 2–3 new FAQs (both HTML and `FAQPage` JSON-LD) covering: (a) **AI voice agents / VAPI AI receptionists**, (b) **WhatsApp AI chatbots for business**, and (c) **RAG / internal knowledge-base AI assistants**.

### Phase 2: Fix Live `/projects.html` & Launch Dedicated Service/Comparison Pages
1. **Make `/projects.html` Static & Keyword-Rich:** Render all 10 case studies directly in static HTML (not JS-only), update `<title>` to *"AI Automation Case Studies (n8n, Make.com, GoHighLevel, Zapier) | DFlowAutomation"* and `<h1>` to *"AI Workflow Automation Case Studies"*, and add `CollectionPage`/`ItemList` JSON-LD.
2. **Build 4 High-Intent Service Spoke Pages** (linking bidirectionally with `index.html` and `/projects.html`):
   - `/services/n8n-automation-consultant/` (targets `n8n consultant`, `hire n8n developer`, `self-hosted n8n setup`, `Zapier to n8n migration`)
   - `/services/ai-voice-agents-vapi/` (targets `AI voice agent`, `AI receptionist`, `VAPI integration`, `AI appointment setter`)
   - `/services/gohighlevel-automation-specialist/` (targets `GoHighLevel automation specialist`, `GHL CRM automation`)
   - `/services/whatsapp-ai-chatbot/` (targets `WhatsApp AI chatbot for business`, `Messenger AI chatbot`, `lead qualification automation`)
3. **Build 1 Flagship Comparison Guide:** `/guides/n8n-vs-make-vs-zapier/` to capture mid-funnel research traffic and convert visitors into Free 30-Min Strategy Calls.
