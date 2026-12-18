# Design Reference Analysis — nexgeno.in

Reference inspected: https://nexgeno.in/ (home page only, 14 Dec 2026), via text extraction.

This file records the initial information-architecture review only. The visual direction and broader design research are now documented in [`design-system.md`](design-system.md), [`brand-discovery.md`](brand-discovery.md), and [`design-references.md`](design-references.md).

**What this analysis can and cannot say.** Structure, copy patterns, link architecture and interaction cues in the text (e.g. "01 / 08", "Scroll to the next section", "Swipe through five of them") are observable. **Typography, colour, spacing, imagery style, motion quality and real mobile behaviour are not observable by text extraction** and need a browser review before the design system is written.

**Ground rule.** Learn patterns only. Do not copy Nexgeno's branding, text, images, logos, statistics, client names, ratings or business claims.

## 1. Patterns worth adapting

| Pattern observed | Why it works | Runtime adaptation |
|---|---|---|
| Header carries two actions: "View Portfolio" and "Schedule a Call" | Enquiry and proof are always one click away | Header CTA "Talk to us" + "Our Work" |
| Hero shows a rotating topical story with a category label, headline, and two links | Gives the home page a live editorial feel | Use only for approved Runtime insights; a static hero is acceptable if content is limited |
| "Eight connected divisions" selector: numbered tabs (01 / 08), each tab lists its sub-offerings plus an "Explore …" link | Compresses a large offering list into one section | Runtime's 8 services map neatly onto this. Vanilla JS tabs/accordion, content from `data/services.json` |
| Industry selector pairing each industry with ready-made solutions | Connects industries to products/solutions, reducing overlap | Pair Runtime's 10 industries with Solutions/Products **only where a real link exists** |
| Selected work with a name, one-line descriptor, technology tag, and "Visit live site" link | Credible and simple | Use approved projects from the 14 on the legacy Technology Portfolio; links only if clients approve |
| Client logos grouped by sector with filter chips and a count | Lets a visitor find their industry | Needs an approved logo list (none on the legacy site) |
| Two review platforms shown with their ratings, plus a video-testimonial strip | Third-party proof | Runtime has no ratings or testimonials on the legacy site. Build the component, leave data empty until supplied |
| Blog: one featured card + three list items with category and date | Compact, scannable | Use real Runtime posts (12 on page 1 of the legacy blog) |
| FAQ accordion followed by "Got more questions?" with named humans and call/WhatsApp options | Humanises the CTA | Needs approved team members and contact channels |
| "What happens next" 3-step block beside a short project form | Reduces form anxiety | Re-use Runtime's own process steps (the legacy service pages already have 4–5 step processes) |
| Short brief form: name, email, phone, company, project description, optional website, privacy consent | Low friction | Same fields; endpoint to be decided |
| Fat footer: three offices, five link groups, certification strip | Strong trust and SEO sitemap | Runtime has one address in the footer and mentions three other offices in About; certifications unverified |

## 2. Interaction cues to investigate in a browser
- Pinned/scroll-driven sections (copy says "Keep scrolling", "Scroll to flip through five of them") with a different swipe variant for touch.
- Tab or accordion behaviour of the offerings and industries selectors.
- Header colour switching (two logo files, light and dark, suggest a theme change on scroll).
- Whether motion respects `prefers-reduced-motion`.

## 3. Things not to copy
- **Very long home page.** It carries offerings, industries, work, clients, reviews, blog, a long SEO text block and a form. Prioritise for Runtime.
- **A large SEO paragraph block at the bottom.** Low reader value.
- **Content errors.** One FAQ answer (about maintenance) is actually about e-commerce security.
- **"(opens in a new tab)" on nearly every link.** Overuse; open in the same tab unless the link leaves the site.
- **React/Next.js.** The reference is built with a framework; Runtime's site cannot be. Every behaviour must be achievable in vanilla JS.
- **All business claims** (project counts, client counts, years, ratings, ISO certification).

## 4. Relationship to Runtime (worth confirming)
Nexgeno's menu structure and many page names closely mirror Runtime's legacy site: same service slugs (e.g. brand-content-influencer-strategy, ui-ux-web-custom-tech-solutions, ecommerce-business-evolution), the same Overview / Insights groups, the same ten industries, SSL Certificates and Website Maintenance pages, and Chat Application and Hotel Booking solutions. This suggests shared origin, ownership or template. **Confirm the relationship with Runtime** to avoid duplicate-content and attribution problems, and so that Runtime copy is written for Runtime.

## 5. Recommendations for the Runtime design system
1. Keep the home page leaner than the reference; link out to hubs.
2. Build selectors (services, industries) as one reusable tabbed-list component.
3. Make proof components (logos, reviews, testimonials, stats) data-driven and *hidden when their data file is empty*, so nothing placeholder ever ships.
4. Use real Runtime media where approved; do not rely on stock imagery.
5. Do not copy Nexgeno's visual styling. Runtime's typography and palette are selected from the supplied wordmark and documented in the design system; rendered legacy-site behaviour still needs a browser review.
