# Content and Asset Inventory

**Legend.** *Exists* = found on the legacy site (source named). *Needed* = not found; to be supplied by Runtime. *Approval* = existing or new material that Runtime must sign off. Nothing here is invented: where the legacy site has no content, the cell says **Needed**.
Blank = not inspected.

## 1. Global content (used on every page)
| Item | Exists on legacy | Needed / approval |
|---|---|---|
| Logo (SVG preferred) | PNG, 120×47 and 300×119 variants | SVG logo, dark and light versions, favicon set — **Needed** |
| Company name, address | "Runtime Solutions Private Limited, 428, Laxmi Mall, Laxmi Industrial Estate, Link Road, Andheri (W), Mumbai - 400053" | Confirm |
| Phone, email, WhatsApp | Not found | **Needed** |
| Other offices | Kolkata, Nagpur, Dubai mentioned on About; no addresses | **Needed + approval** |
| Social links | Facebook, LinkedIn, YouTube, Instagram | Confirm accounts |
| Tagline / motto | "Curro Ergo Sum"; "Disrupting the digital space since 2010" | Approval; resolve the years claim |
| Privacy Policy, Terms | Not found | **Needed** |
| Credentials | Google Partner badge; ESC India membership image | Verified, print-quality assets and wording — **Approval** |
| Analytics | GTM container present on legacy | Confirm account and consent approach |

## 2. Home
| Block | Exists | Needed |
|---|---|---|
| Hero headline + CTA | "Disrupting the digital space since 2010"; "Let's Build What's Next" | Approval |
| Three principles | Brand First / Driven by Innovation / Constant value addition (with copy) | — |
| Capability blocks | Design, Paid Marketing, SEO, Web Development, UI/UX, Innovations (copy + 6 MP4 files on www host) | Approved, compressed video or poster images; **Needed** |
| Services selector | Names + descriptions on service pages | Short one-line descriptions — **Needed** |
| Industries selector | 10 industry names | One-line descriptions — **Needed** |
| Selected work | Project names on Technology Portfolio | Approved projects, images, one-line outcomes — **Approval** |
| Client logos | None | Approved logos — **Needed** |
| Testimonials / reviews | None | **Needed** |
| FAQs | Per-page FAQs exist | Choose 5–6 |
| Latest insights | 12 posts on blog page 1 | — |
| Stats | None approved | **Needed + approval** (none to be invented) |

## 3. Services (8) and Industries (10) — shared offering template
Template fields (from the two legacy pages inspected): hero (H1, intro, CTA, image) · offerings (4–8 cards) · why-us (4–6) · process (4–5 steps) · FAQ (5–10) · marketing band · closing CTA · related work.

| Page | Exists | Needed |
|---|---|---|
| Brand, Content & Influencer Strategy | Full copy (8 offerings, 6 why-us, 5 steps, 10 FAQ) | Real icons, imagery, related projects, CTA destination, claim approval |
| Tours & Travel | Full copy (5 offerings, 4 why-us, 4 steps, 5 FAQ) | Fix H1/CTA labels, project links for the two portfolio items, imagery |
| Other 7 services | Not inspected | Verify; likely same structure |
| Other 8 industries | Not inspected | Verify; Education has no legacy page |

Per page, also needed: unique meta title/description (150–160 chars), 1200×630 OG image, 1 H1, breadcrumb text.

## 4. Products (6) and Solutions (2)
| Item | Exists | Needed |
|---|---|---|
| Product pages (AI Recruitment, FRAMS, Chatbot, LMS, Ecommerce, Survey Application) | Names only in menu | Descriptions, features, screenshots/demo links, audience, pricing approach, CTA — **all Needed** |
| Chat Application, Hotel Booking System | URLs exist; not inspected | Verify |
| Chatbot product vs the live site chat widget | Widget embeds chatbot.runtime-solutions.net | Confirm they are the same product |

## 5. Our Work, Portfolio, Case studies
| Item | Exists | Needed |
|---|---|---|
| Project list | 14 technology projects with service tags (names on legacy) | Approval to publish each client name |
| Case-study pages | `/project/<slug>/` ×14, not inspected | Verify; standard fields: client, industry, challenge, approach, outcome, services, images |
| Marketing, SEO, Government, Innovations project lists | Not inspected | Verify |
| Tags | Free text run together | Clean list of services per project — **Needed** |
| Project images | Unverified | High-resolution images — **Needed** |
| Outcomes / metrics | Not found | Only if Runtime provides them |

## 6. Company
| Page | Exists | Needed |
|---|---|---|
| About | Founder letter, overview, office list, motto | Team, history, values, awards — **Needed**; founder photo approval |
| Certifications | Nothing found | Certificates and wording — **Needed** |
| Development methodology | Nothing found at a URL; process steps on service pages | Single approved methodology — **Needed** |
| Careers | Nothing found | Roles, application route, culture content — **Needed** |
| Clients | Nothing found | Logo list — **Needed + approval** |
| Reviews | Nothing found | Reviews and review-platform links — **Needed** |

## 7. Insights and FAQs
| Item | Exists | Needed |
|---|---|---|
| Blog posts | 12 posts on page 1 (Aug 2025–Oct 2026); pages 2–5 unseen | Export of all posts with date, author, category, image |
| Categories | 7 seen + "Awards" | Confirm final list |
| Authors, reading time, featured images | Not seen | **Needed** |
| FAQs page | /faq errors; each service page has its own FAQs | Merge and de-duplicate |

## 8. Contact
| Item | Exists | Needed |
|---|---|---|
| Address, map link | Yes | Embed approval |
| Form fields and recipient | Not found | Fields, recipient email(s), consent text, spam protection, confirmation message |
| Phone / email / hours | Not found | **Needed** |

## 9. Data files (`/data`)
`services.json`, `industries.json`, `products.json`, `solutions.json`, `projects.json`, `clients.json`, `testimonials.json`, `articles.json`, `site-config.json`.
Rule: these are populated **only** from approved material. `clients.json` and `testimonials.json` start empty and their sections stay hidden until filled.
