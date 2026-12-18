# Component Inventory

Reusable component inventory for the HTML5 + CSS3 + vanilla JS redesign. Phase 2 status is noted where scope or interaction differs from the original proposal.

## Phase 2 implementation update

| Component | Current implementation |
|---|---|
| Shared shell | Header and footer are loaded as shared HTML components; loader now processes nested components such as the logo strip |
| Navigation | Header has an Explore mega menu grouping Services, Industries, and Solutions, plus Products, Our Work, About, and Insights menus. It supports click, mouse hover, keyboard, Escape, and a mobile disclosure menu with focus cycling. |
| Homepage hero | Original SVG/CSS connected digital ecosystem; no face, stock image, or unsupported product UI. Pointer and scroll movement respects reduced motion. |
| Empty art slots | Decorative CSS visuals replace blank art placeholders. Placeholder captions are hidden from assistive technology; unapproved pending snippets are removed from the rendered interface. |
| Client logos | Reusable footer marquee reads only the empty-by-default `data/clients.json`; it stays hidden without approved entries and stops moving for reduced-motion users. |
| Sitewide interaction | Shared tokenised styles, responsive layouts, visible focus, reveal motion, and reduced-motion handling are implemented. Remaining page-specific content/layout and final approvals still require review. |
Files named in brackets are the placeholders already in the supplied folder structure.

## 1. Global shell
| # | Component | Behaviour | Evidence | Files |
|---|---|---|---|---|
| 1 | Header | Logo, primary nav, Contact CTA, sticky on scroll | Legacy header; reference | components/header.html, js/navigation.js |
| 2 | Mega menu | Explore groups Services, Industries, Solutions; keyboard/click/hover access | Existing sitemap and nav | components/header.html, js/navigation.js |
| 3 | Mobile menu | Responsive disclosure menu, expandable groups, focus cycling | Existing nav and mobile requirement | components/header.html, js/navigation.js |
| 4 | Breadcrumb | Generated from page metadata | None on legacy | components/breadcrumb.html |
| 5 | Footer | Sitemap columns, offices, social, legal, credentials | Legacy footer is minimal; reference fat footer | components/footer.html |
| 6 | Skip link | Jump to main content | Legacy has one | in header |
| 7 | Back-to-top | Appears after scroll | Legacy | js/main.js |
| 8 | Chat launcher | Opens chat panel; **owner of the chat service to confirm** | Legacy widget | js/main.js |
| 9 | Cookie / consent notice | Needed if analytics or marketing tags are kept | GTM on legacy | to be decided |

## 2. Page sections
| # | Component | Used on | Notes |
|---|---|---|---|
| 10 | Hero (text), hero (video/poster), hero (with image) | Home, hubs, offering pages | Shared CSS system; homepage ecosystem is original inline SVG/CSS |
| 11 | Section heading | All | Eyebrow + H2 + intro |
| 12 | Offering selector (tabs/accordion) | Home, Services hub | 8 services; reusable for industries |
| 13 | Service card, industry card, product card, solution card | Hubs, related lists | Real icons/images only; no placeholder icon |
| 14 | Why-us grid | Offering pages | Legacy: 4–6 items |
| 15 | Process steps | Offering pages | Legacy: 4–5 steps |
| 16 | Capability showreel | Home | Legacy video blocks; poster image fallback |
| 17 | Related-projects strip | Offering pages | Fixes the missing proof on service pages |
| 18 | Stats band | Home, About | **Hidden unless data approved** |
| 19 | Marketing / CTA band | Offering pages | Replaces legacy "Elevate your marketing" band |
| 20 | Contact CTA | Most pages | components/contact-cta.html |

## 3. Proof
| # | Component | Notes | File |
|---|---|---|---|
| 21 | Logo strip | Shared footer marquee; reads approved client data only, hidden when empty, respects reduced motion | components/logo-strip.html, js/logo-marquee.js |
| 22 | Client wall with filters | Industry filter chips | js/filters.js |
| 23 | Testimonial card + carousel | Hidden when data empty | components/testimonial-card.html, js/carousel.js |
| 24 | Video testimonial tile | Click-to-load embed | — |
| 25 | Review badge row | Platforms and ratings **only if supplied** | — |
| 26 | Certification / credential badges | Verified assets only | — |

## 4. Work
| # | Component | Notes | File |
|---|---|---|---|
| 27 | Project card | Image, client, service tags, link | components/project-card.html |
| 28 | Portfolio gallery with filters | Category and B2B/B2C filters, deep-linkable by query string | js/filters.js, portfolio/index.html |
| 29 | Case-study layout | Challenge, approach, outcome, services, gallery | work/case-study-template.html |
| 30 | Image gallery / lightbox | Accessible, keyboard operable | js/main.js |

## 5. Content and Insights
| # | Component | Notes | File |
|---|---|---|---|
| 31 | Blog card | Fixed-length excerpt (fixes legacy G9) | insights/ |
| 32 | Article layout | Title, meta, body, related posts | insights/blog-template.html |
| 33 | Category filter + pagination | Replace legacy 5-page archive | js/filters.js |
| 34 | FAQ accordion | `aria-expanded`, one open at a time optional, FAQ schema optional | js/accordion.js |
| 35 | Team / people card | Only if approved | — |
| 36 | Job card | If careers data supplied | — |

## 6. Forms and interaction
| # | Component | Notes | File |
|---|---|---|---|
| 37 | Contact form | Name, email, phone, company, message, optional website, consent, honeypot; inline errors; success state | components/contact-form.html, js/form-validation.js |
| 38 | Form submission client | POST to an endpoint **not yet chosen** | js/api-client.js |
| 39 | Office / address cards | Mumbai confirmed; other offices pending | contact/ |
| 40 | Map embed or link | Legacy has a Google Maps link | contact/ |
| 41 | Click-to-call / WhatsApp buttons | Needs numbers | — |

## 7. Foundations
| # | Component | File |
|---|---|---|
| 42 | Button set (primary, secondary, text, icon) with states | css/components.css |
| 43 | Typography scale and rich-text styles | css/typography.css |
| 44 | Design tokens (colour, spacing, radius, shadows, z-index) | css/variables.css |
| 45 | Grid and layout utilities | css/layout.css |
| 46 | Scroll-reveal and hero motion with `prefers-reduced-motion` | css/animations.css, js/animation.js |
| 47 | Recursive component loader (fetch + inject), with an explicit alert fallback | js/component-loader.js |
| 48 | Data renderer (JSON → cards) | js/main.js, js/utils.js |
| 49 | 404 page | 404.html |
| 50 | Print styles | css/responsive.css |

## 8. Accessibility baseline (all components)
Keyboard operable, visible focus, semantic landmarks, ARIA only where needed, colour contrast checked, reduced-motion respected, alt text from data files.

## Phase 3 additions
- `section.brands[data-brand-scatter]` — brand shuffle/scatter (js/phase3/brand-scatter.js)
- `canvas.hero3d` — homepage Three.js scene (js/phase3/hero-3d.js)
- `.constellation` — connected capability diagram, generated on /services/ and /industries/
- `.uistack` — layered UI panels, generated on /products/
- `.story-rail`, `.tl` timeline, `.morph` blob, `.fx-glow` lighting layer, `.pt-curtain` page transition
