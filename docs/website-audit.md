# Runtime Solutions — Website Audit (Phase 1)

Audit date: 14 December 2026
Legacy site: https://legacy.runtime-solutions.com/
Design reference: https://nexgeno.in/

---

## 0. Scope, method and limits (read first)

**Method.** Pages were retrieved with a text-extraction fetcher (rendered text, links, meta tags). No screenshots, no DevTools, no mobile device emulation. The sitemap.xml and robots.txt of the legacy site were **not** retrieved (the fetcher only opens URLs it has already seen in a page or message).

**What was fully inspected (7 legacy URLs + reference):**
Home, Brand/Content/Influencer service, Tours & Travel industry, About, Contact, Technology Portfolio, Blog index. `/faq` returned a client error. Nexgeno home page was inspected as the reference.

**What was NOT inspected in this pass.** Every other route was discovered from the navigation, footer and in-page links, and is listed below with status **F — unavailable for inspection / needs manual verification**. These are *not* assumed empty. Fields for them are left blank on purpose.

**What text extraction cannot tell us** (all listed in the manual checklist, §8): colours, fonts, image quality, animation and scroll behaviour, sticky header behaviour, mobile layout, whether forms exist inside embedded iframes, real load performance, and whether `href="#"` items open a JavaScript popup.

**Status key**
- A Fully populated · B Populated but needs redesign · C Thin content · D Missing content or incomplete · E Broken link / error · F Unavailable for inspection — needs manual verification

---

## 1. Executive summary

1. **The legacy site is noindex.** Every inspected page carries `robots: noindex, nofollow`. It is either a staging copy or deliberately hidden. The page content and links point at a second host, `www.runtime-solutions.com` (videos, images, and in-body links to /marketing/, /ui-ux/, /digital-transformation/, /innovations/). The relationship between `legacy.` and `www.` must be confirmed before any redirect plan is final.
2. **Sixteen navigation items have no destination.** Education/E-Learning, all 6 Products, Our Work › Technology, and About › Company, Certifications, SSL Certificates, Development Methodology, Career, Our Clients, Reviews and Blog all link to `#`. Products, Certifications, Clients, Reviews and Careers are therefore not reachable from the legacy navigation. They may exist elsewhere; they have to be checked manually.
3. **Our Work, Portfolio, Services and Blog overlap.** Our Work contains service-style pages (Design, Marketing, Digital Transformation, UI/UX) that the homepage links to as SEO landing pages, Portfolio repeats Marketing and Technology, and Blog and SSL Certificates each appear twice in the menu.
4. **Newer pages are good content on a weak shell.** The service/industry pages published in November 2026 have real, structured copy (offerings, why-us, process, FAQ). They also have placeholder icons (the same Facebook icon on every card), dead `#` CTAs, no enquiry form, and one page with the wrong hero heading.
5. **Enquiry paths are weak.** The Contact page shows no form, phone or email in the extracted content. Calls to action are `#` or `#form` with no form found. The homepage has no form.
6. **Proof is missing from the homepage.** No client logos, testimonials, review ratings, FAQs, blog or stats appear on it. A Reviews item exists in the menu but has no destination.
7. **Claims are inconsistent and unapproved.** "14 years" (homepage) vs "Since 2010" (16 years in 2026) vs "15 years just below the horizon" (About); "over 1500 brands / reach exceeding 100 million" on service pages.
8. **Copy-paste and tooling artefacts are live in body text**: inline labels such as "Runtime Solutions – CURRO ERGO SUM." and links carrying `?utm_source=chatgpt.com`.

---

## 2. Page inventory

"Loads / Content" are only filled where the page was fetched. Blank = not inspected.

### 2.1 Core

| # | Page | URL | Parent nav | Loads | Content | Status | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Home | / | — | Yes | Yes | B | Video-led, brand-first copy; no proof/enquiry sections |
| 2 | About | /about/ | About Us | Yes | Founder letter only | C | No team, history, values, offices detail, CTA |
| 3 | Contact | /contact/ | About › Overview | Yes | Logo + map link only | D | No form/phone/email detected; verify manually |
| 4 | FAQs | /faq | About › Insight | Fetch error | | E | Client error from fetcher; verify in browser |
| 5 | Blog index | /blog | Our Work; About › Insight | Yes | Yes | B | 12 posts on page 1 of 5; card defects (see §3.7) |

### 2.2 Services (nav: Services › Services)

| # | Page | URL | Loads | Content | Status |
|---|---|---|---|---|---|
| 6 | Brand, Content & Influencer Strategy | /brand-content-influencer-strategy/ | Yes | Yes | B |
| 7 | UI UX, Web & Custom Tech Solutions | /ui-ux-web-custom-tech-solutions/ | | | F |
| 8 | Full-Funnel Marketing | /full-funnel-marketing/ | | | F |
| 9 | Digital Strategy & Consulting | /digital-strategy-consulting/ | | | F |
| 10 | E-Commerce & Business Evolution | /e-commerce-business-evolution/ | | | F |
| 11 | AI, Automation Tech | /ai-automation-technology/ | | | F |
| 12 | Website Maintenance | /website-maintenance/ | | | F |
| 13 | SSL Certificates | /ssl-certificates/ | | | F |

### 2.3 Industries (nav: Services › Industries)

| # | Page | URL | Loads | Content | Status |
|---|---|---|---|---|---|
| 14 | Tours & Travel | /tours-travel-website-design-and-development/ | Yes | Yes | B (wrong hero H1 — see §3.3) |
| 15 | Service Provider | /service-provider-website-design-and-development/ | | | F |
| 16 | Pharmaceutical | /pharmaceutical-website-design-and-development/ | | | F |
| 17 | Hospitals | /hospitals-website-design-and-development/ | | | F |
| 18 | Education / E-Learning | no URL (`href="#"`) | | | F — dead nav item |
| 19 | Healthcare | /healthcare-website-design-and-development/ | | | F |
| 20 | Real Estate | /real-estate-website-design-and-development/ | | | F |
| 21 | Recruitment | /recruitment-website-design-and-development/ | | | F |
| 22 | Manufacturing | /manufacturing-website-design-and-development/ | | | F |
| 23 | Logistics & Distribution | /logistics-distribution-website-design-and-development/ | | | F |

### 2.4 Solutions and Products

| # | Page | URL | Parent nav | Status |
|---|---|---|---|---|
| 24 | Chat Application | /chat-application-custom-chat-application-development/ | Services › Solutions | F |
| 25 | Hotel Booking System | /hotel-booking-system-custom-hotel-booking-solution/ | Services › Solutions | F |
| 26 | AI Recruitment | no URL (`#`) | Our Products | F — dead nav item |
| 27 | FRAMS | no URL (`#`) | Our Products | F — dead nav item |
| 28 | Chatbot For Your Site | no URL (`#`) | Our Products | F — dead nav item |
| 29 | LMS | no URL (`#`) | Our Products | F — dead nav item |
| 30 | Ecommerce Solutions | no URL (`#`) | Our Products | F — dead nav item |
| 31 | Survey Application | no URL (`#`) | Our Products | F — dead nav item |

### 2.5 Our Work and Portfolio

| # | Page | URL | Parent nav | Status |
|---|---|---|---|---|
| 32 | Design | /design/ | Our Work (also in footer) | F |
| 33 | Technology (Our Work) | no URL (`#`) | Our Work | F — dead nav item |
| 34 | Marketing (Our Work) | /marketing/ | Our Work | F — homepage links to the www host version as an SEO-services page |
| 35 | Digital Transformation | /digital-transformation/ | Our Work (also in footer) | F — homepage links to the www host version as "website design company in Mumbai" |
| 36 | UI/UX | /ui-ux/ | Our Work | F — homepage links to the www host version as "UI/UX design agency" |
| 37 | Portfolio › Marketing | /marketing-portfolio/ | Portfolio | F |
| 38 | Portfolio › Technology | /technology-portfolio/ | Portfolio | B (inspected, §3.6) |
| 39 | Portfolio › SEO | /seo-portfolio/ | Portfolio | F |
| 40 | Portfolio › Government | /government-projects/ | Portfolio (also in footer) | F |
| 41 | Portfolio › Innovations | /innovations/ | Portfolio | F — homepage links to the www host version ("Data to Decisions") |

### 2.6 Project detail pages (linked from Technology Portfolio) — all F

URL pattern `/project/<slug>/`. Titles and service tags are as listed on the portfolio page; the pages themselves were not opened.

milestone-tech · sun-pharmaceuticals · nexus-malls · procurement-australia · the-home-studio · indian-oil · neutopia-australia · medikabazaar · red-bangle · banking-mobile-application (listed as "Alizz Islamic Bank") · hydrogen-for-life · amplify-chicago · jaro-education · tata-nexon-super-striker-ipl-game (listed as "Tata Motors")

Portfolio listings for Marketing, SEO, Government and Innovations probably have their own project pages. Not visible without opening them.

### 2.7 Company / insight items in the About menu with no destination — all F, dead nav items

Company · Certifications · SSL Certificates (duplicate of #13) · Development Methodology · Career · Our Clients · Reviews · Blog (duplicate of #5).

### 2.8 Blog posts (page 1 of 5 inspected for listing only; posts not opened) — F

/training-your-ai-chatbot-from-website-data-to-custom-documents/ · /how-ai-chatbots-are-transforming-customer-support/ · /comprehensive-guide-to-how-to-redesign-your-website-without-hurting-seo/ · /voice-search-optimization-why-its-important-in-todays-digital-world/ · /why-storytelling-is-important-in-digital-marketing/ · /why-every-website-needs-an-seo-audit-before-running-ads/ · /shopify-vs-woocommerce-vs-magento-which-is-the-best-e-commerce-platform-for-your-business/ · /complete-guide-to-social-media-management-hacks-in-2025/ · /ppc-campaigns-in-ai-search-engines-a-guide-on-how-to-advertise-with-googles-ai-overviews-chatbots/ · /pwas-vs-native-apps-which-is-better-for-your-business-in-2026/ · /llm-seo-explained-future-proofing-your-content-for-ai-search-in-2025/ · /seo-to-aio-how-ai-is-flipping-search-on-its-head/

Blog pages 2–5 and the category URLs (/category/technology/, /category/seo/, /category/digital-marketing/, /category/ecommerce-marketing/, /category/social-media-marketing/, /category/performance-marketing/, /category/ppc/) were not opened. The blog filter bar also lists an **Awards** category; no Awards post appears on page 1.

---

## 3. Detailed findings — inspected pages

### 3.1 Home — /
- **SEO:** title "Home - Runtime Solutions"; description "We brainstorm around your brand, craft strategies based on custom requirements and deliver on-point solutions."; canonical self; robots noindex,nofollow; OG image is the logo PNG; GTM container present; meta generator reads "Wix.com Website Builder" while URLs and markup (wp-content, elementor) look like WordPress/Elementor — **verify the real platform**.
- **Structure:** extracted heading order is an H1 "Home", then a second H1 "DISRUPTING THE DIGITAL SPACE / SINCE 2010". Check the DOM for two H1s.
  1. Hero: "Disrupting the digital space since 2010" + CTA "Let's Build What's Next" → /contact/.
  2. "Our Foundation Guide — Building a Digital Future": three principles (Brand First, Driven by Innovation, Constant value addition).
  3. Four video capability blocks: Design (Creative Crucible), Paid Marketing (Performance Partners), SEO (Visibility Optimised), Web Development (Identity building).
  4. UI/UX "Enhancing experiences" with Learn More.
  5. Innovations "Data to Decisions" with Learn More.
  6. Footer.
- **Media:** six MP4 files referenced, all on the www host; Runtime logo 120×47; Google Partner badge; a membership certificate image whose file name is a WhatsApp export (WhatsApp-Image-2025-09-25…jpg), used in both header and footer.
- **CTAs:** one real (/contact/), two "Take Action" buttons with `href="#"`, two "Learn More" to the www host.
- **Forms:** none. **Chat:** floating 💬 launcher with iframe to chatbot.runtime-solutions.net/embed.html.
- **Footer:** only 6 links (Design, Digital Transformation, Government Projects, Contact, About, Blog), postal address (Laxmi Mall, Andheri W, Mumbai 400053), Facebook, LinkedIn, YouTube, Instagram, "© 2026 Runtime Solutions Pvt Ltd", Back to Top. No phone, email, services, industries, privacy or terms links.
- **Missing:** clients, testimonials, reviews, industries, products, FAQs, blog preview, stats, enquiry form.
- **Duplicates:** "14 years of experience" contradicts "since 2010".
- **Mobile:** not assessable.

### 3.2 Brand, Content & Influencer Strategy — /brand-content-influencer-strategy/
- **SEO:** title in ALL CAPS "BRAND, CONTENT & INFLUENCER STRATEGY - Runtime Solutions"; description present and well formed; noindex; OG image is a generic stock-style PNG (185-Social-Media-Influencer.png) also used on the Tours & Travel page. Published 12 Nov 2026.
- **Structure:** hero (H1 "Brands Built to Be Seen, Remembered and Chosen.") → 8 service cards → "From Brand Strategy to Brand Experience" → 6 "Why choose" cards → 5-step process → 10 FAQs → "Elevate your marketing" band → closing CTA.
- **Duplicate sections:** the hero text and the 8-card block each appear twice in the extracted output (likely desktop/mobile variants — **verify visually**).
- **Images/icons:** all 14 cards use the same file, `icons8-facebook.svg` — a placeholder (a Facebook logo on brand cards). Process numbers are SVG circles. No project imagery, no client logos.
- **CTAs:** "Build Your Brand With Runtime" → `#`; "Talk to Runtime" → `#`. **Forms:** none detected.
- **Content defects:** inline labels "Runtime Solutions – CURRO ERGO SUM." pasted into body copy; FAQ answers link to www pages with `?utm_source=chatgpt.com`; "Runtime already handles…" is written as an internal note.
- **Claims needing approval:** "over 1500 brands", "reach exceeding 100 million", "several millions in client campaign spends", sectors list.
- **Status:** B.

### 3.3 Tours & Travel — /tours-travel-website-design-and-development/
- **SEO:** title and description well formed and specific; noindex; shares the generic OG image. Published 20 Nov 2026.
- **Hero defect:** an H1-level heading reads **"Secure Your Website With the Right SSL Certificate."** directly above the real H1 "Tours & Travel Website Design and Development" — a copy-paste from the SSL page.
- **Structure:** hero → "Our Portfolio / Relevant Runtime Work" (two cards: *Vacations Exotica*, *Tourism Sector Campaigns* — text only, no link or image) → 5 offerings → 4 "why us" → 4-step process → 5 FAQs → marketing band → CTA.
- **CTAs:** "Secure Your Website" (wrong label), "Get Connected", "Talk to Runtime" → all `#form`; **no form found** on the page.
- **Note:** one portfolio card refers to a "digital transformation project listed in Runtime's case studies" with no link.
- **Status:** B.

### 3.4 About — /about/
- **SEO:** title "About - Runtime Solutions"; description cut off mid-sentence ("Our work today has surpassed"); noindex; OG image is the founder photo (1367×2048 webp). Last modified Feb 2026.
- **Content:** "About Us" heading; founder card (Arjun Chatterjee, Founder & CEO); two paragraphs on technology and marketing offerings; offices stated as Mumbai HQ with Kolkata, Nagpur and Dubai; "A letter from the founder"; sign-off "Curro Ergo Sum".
- **Missing:** team, timeline, values, awards, certifications, client proof, CTA, breadcrumbs. Footer lists only the Mumbai address.
- **Status:** C.

### 3.5 Contact — /contact/
- **SEO:** title "contact - Runtime Solutions" (lowercase); description "Contact US Open in Google Maps" (scraped from page); noindex.
- **Content:** H1 "Contact US", a logo image, and an "Open in Google Maps" link. No form, phone number, email, address text or opening hours were found in the rendered text; the address appears only in the footer.
- **Caveat:** a form or embedded map may exist inside an iframe that text extraction cannot see. **Verify in a browser.**
- **Status:** D (pending manual check).

### 3.6 Technology Portfolio — /technology-portfolio/
- **SEO:** `<title>` "Tech Solutions & Success Stories | Runtime" but og:title "Technology - Portfolio - Runtime Solutions" (inconsistent); description is just "TATA MOTORS"; noindex.
- **Content:** H1 "TECHNOLOGY"; filter All / B2B / B2C; 14 project links with title and a run-together list of service tags (e.g. Red Bangle: "Website Development Updates and Upgrades Bug Fixing Performance Optimization SEO Optimization"); each tile image alt text is the generic "Project Logo".
- **Missing:** intro copy, outcomes/metrics, CTA, links back to service pages, any indication of which clients have approved public display.
- **Status:** B.

### 3.7 Blog — /blog
- **SEO:** title "BLOG - Runtime Solutions"; description "CURRO ERGO SUM."; og:description is the start of a blog post; noindex.
- **Content:** H1 "Blog Posts"; category filter (Awards, Digital marketing, Ecommerce Marketing, Performance Marketing, PPC, SEO, Social Media Marketing, Technology, All); 12 posts (Aug 2025 – Oct 2026) on page 1 of 5; numbered pagination.
- **Card defects:** the Voice Search post card contains the entire article body as its excerpt; one card ("Social Media Management Hacks in 2025") has an empty link label; each post link appears up to three times in the markup.
- **Missing:** featured images (could not verify), search, author, read time, related posts, newsletter signup.
- **Status:** B.

### 3.8 FAQs — /faq
Fetch returned a client error. May be a tool limitation or a genuine broken URL (the menu link has no trailing slash, unlike other URLs). Service pages contain FAQ blocks of their own, and some answers link to www.runtime-solutions.com/faq/. **Status E, pending manual check.**

---

## 4. UI component audit

| Component | Finding | Evidence |
|---|---|---|
| Desktop header | Logo + three-level mega menu + "Take Action" + membership certificate image | All pages |
| Mobile header | Not assessable; markup contains three copies of the full menu (desktop, sticky, mobile) | All pages |
| Navigation dropdowns | Services panel nests Services/Industries/Solutions columns, with an inner "Services" heading under "Services"; many leaf items `#` | Home |
| Mega menu | Single pattern; no descriptions or icons observed | Home |
| Logo visibility | Logo at 120×47 in header and footer; a differently styled logo in the "Elevate your marketing" band | Brand page |
| Sticky header | A second header copy exists; behaviour unverified | Markup |
| Hero banners | Home uses video; service/industry pages use text hero + one stock-style image | Home, Brand, Tours |
| Page headings | Two H1s on Home; wrong H1 on Tours & Travel; all-caps titles on some pages, lowercase on others | §3 |
| Buttons | Primary CTAs are `#` or `#form`; label mismatch ("Secure Your Website" on a travel page) | Brand, Tours |
| Cards | Service cards share one Facebook placeholder icon; no hover/state information available | Brand |
| Product displays | None reachable | Nav |
| Service displays | Card grids in the newer pages; the homepage uses video blocks instead | Home, Brand |
| Image galleries | None observed | — |
| Client logo section | None observed on any inspected page | — |
| Testimonials | None observed | — |
| Blog cards | Defective excerpt and label handling | Blog |
| Contact forms | None detected | Contact, Tours, Brand |
| Footer | Short link list, address, socials, partner and membership badges; no legal links | All pages |
| Chat widget | Emoji-launcher + external iframe on another domain (.net) | All pages |
| Animations / scroll | Cannot be assessed | — |

**Inconsistencies between pages:** page-title casing; OG image reuse; hero patterns (video vs image); footer is consistent but the header nav changes the Blog URL (`/blog` vs `/blog/`); in-body links go to a different host.

---

## 5. Navigation audit

- Top-level order: Services · Our Products · Our Work · Portfolio · About Us · Take Action.
- **Dead items (`href="#"`):** 16 — Education/E-Learning; Products ×6; Our Work › Technology; About › Company, Certifications, SSL Certificates, Development Methodology, Career, Our Clients, Reviews, Blog; plus the "Take Action" button (×2).
- **Duplicates:** Blog (Our Work and About › Insight); SSL Certificates (Services and About › Overview); Contact sits under About › Overview.
- **Overlap:** Our Work (Design, Technology, Marketing, Digital Transformation, UI/UX) vs Services (UI/UX, Digital Strategy, Marketing) vs Portfolio (Marketing, Technology, SEO, Government, Innovations).
- **Unclear labels:** "Our Work" vs "Portfolio"; "Overview" and "Insight" as grouping labels.
- **Footer** does not mirror the main nav.

## 6. SEO audit (inspected pages)

- noindex,nofollow on all 7 pages — decide before launch.
- Title format varies: "Home - …", all caps, lowercase, pipe vs hyphen.
- Descriptions: good on Home/Brand/Tours; poor on Contact ("Contact US Open in Google Maps"), Technology Portfolio ("TATA MOTORS"), Blog ("CURRO ERGO SUM."); About truncated.
- Duplicate/generic OG image on Brand and Tours.
- Two H1s on Home; wrong H1 on Tours.
- Cross-host linking to www.runtime-solutions.com.
- Platform meta tag (Wix) conflicts with WordPress-style paths — confirm.
- sitemap.xml / robots.txt not retrieved.
- Structured data: not checked.

## 7. Claims and assets requiring company approval before reuse

"Since 2010"; "14 years of experience"; "15 years just below the horizon"; "over 1500 brands"; "reach exceeding 100 million"; "several millions in client campaign spends"; offices in Kolkata, Nagpur and Dubai; founder name/title/photo; Google Partner badge (partner ID in link); ESC India membership certificate (file is an informal WhatsApp image); every client and project name on the Technology Portfolio (Milestone Tech, Sun Pharmaceuticals, Nexus Malls, Procurement Australia, The Home Studio, Indian Oil, Neutopia Australia, MedikaBazaar, Red Bangle, Alizz Islamic Bank, Hydrogen for Life, Amplify Chicago, JARO Education, Tata Motors); Vacations Exotica; blog authorship.

## 8. Manual verification checklist

1. Is `legacy.` a staging copy of `www.`? Which host is production? Which one should redirect?
2. Fetch sitemap.xml and robots.txt of both hosts.
3. Open every F page in §2 and fill the page table (hero, images, CTAs, forms, footer, mobile).
4. What do the 16 `#` menu items do — popups, unfinished pages, or pages living only on www?
5. Does /faq load in a normal browser?
6. Contact page: form, phone, email, map embed — present in iframe?
7. Mobile layouts at 360, 390, 768 px; hamburger menu; sticky header; chat widget overlap.
8. Image quality (logo, certificate image, project thumbnails, blog thumbnails).
9. Do the products (AI Recruitment, FRAMS, Chatbot, LMS, Ecommerce, Survey) have live pages or demos anywhere?
10. Blog pages 2–5, category pages, and the Awards category.
11. What is behind the Education/E-Learning item?
12. Check JS console/network errors and page weight (six MP4 files on the homepage).
13. Confirm what the chat widget is connected to and who owns it.
14. Confirm the real CMS (Wix vs WordPress/Elementor).

---

## 9. Final recommendations

### 9.1 Recommended navigation
**Services** (8, grouped) · **Industries** (10) · **Products** (6) · **Solutions** (2) · **Our Work** (Portfolio, Case Studies) · **About Runtime** (About, Certifications, Methodology, Careers) · **Insights** (Blog, FAQs, Clients, Reviews) · **Contact** (button: "Talk to us").
Keep Products and Solutions as separate top-level mega-menu groups only if the six products are real. If they are not live yet, show Solutions only until content is approved.

### 9.2 Recommended homepage section order
1. Sticky header with Contact CTA
2. Hero (headline, one-line value statement, primary CTA, secondary "View our work")
3. Services selector (8 services, interactive)
4. Capability showreel (re-use the existing capability videos only if the files are approved and optimised)
5. Industries selector (10 industries, linking through)
6. Selected work (3–6 approved projects)
7. Products and Solutions strip
8. Client logos (approved list only)
9. Credentials (Google Partner, ESC India — once verified)
10. Testimonials and review ratings (**no content exists yet; to be supplied**)
11. Latest insights (3 posts)
12. FAQ (5–6 general questions)
13. Contact CTA band + short enquiry form
14. Footer (full sitemap, offices, legal)

### 9.3 Page templates
| Template | Pages that can share it |
|---|---|
| T1 Home | Home (unique) |
| T2 Section hub | Services, Industries, Products, Solutions, Work indexes |
| T3 Offering detail | 8 services, 10 industries, 6 products, 2 solutions (variants of one template; the legacy service and industry pages already share the structure: hero → offerings → why us → process → FAQ → marketing band → CTA) |
| T4 Portfolio gallery | Portfolio, Our Work hub (filtered) |
| T5 Case study | 14+ project pages |
| T6 Insights list + article | Blog index, article pages |
| T7 Company content | About (variant), Certifications, Methodology |
| T8 Careers | Careers |
| T9 Logo/proof wall | Clients, Reviews |
| T10 FAQ accordion | FAQs |
| T11 Contact | Contact (unique) |
| T12 Utility | 404, privacy, terms |

**Unique designs needed:** Home, Contact, About (founder-led), Our Work hub. Everything else can use shared templates with data-driven content.

### 9.4 Content needing company approval
See §7. In addition: product descriptions (none found), certification wording, careers openings, testimonials and review ratings, team photos and bios, any statistics.

### 9.5 Pages needing manual inspection
All F items in §2, and the verification items in §8, in the order: FAQs → Products (6) → Our Work pages → remaining Services → Industries → Solutions → Portfolio pages → Project pages → About-menu dead items.

### 9.6 Technical decisions to confirm before Phase 2
1. **Component includes.** The structure uses `components/*.html` loaded by `js/component-loader.js` via `fetch()`. That works on a web server only (not by opening files from disk), delays header/footer render, and means every page has no header/footer for crawlers that do not run JavaScript. Options: keep it as designed, or add a tiny build step that inlines components at deploy time. Both stay within HTML/CSS/vanilla JS output; the second needs approval because it adds tooling.
2. **Form handling.** `js/api-client.js` and `contact-form.html` need an endpoint (company email service, form service, or backend) — not defined yet.
3. **Hosting and redirects.** 301 rules (`docs/legacy-url-map.csv`) need a host that supports them.
4. **Tree additions** proposed in `docs/sitemap.md` §4 (FAQs, legal pages, thank-you page, portfolio and case-study listings).
