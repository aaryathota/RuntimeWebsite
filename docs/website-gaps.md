# Website Gaps — Missing, Thin, Inconsistent and Broken

Priority: **P0** blocks launch or damages trust · **P1** important · **P2** polish.
"Evidence" refers to pages inspected on 14 Dec 2026. Items marked *unverified* come from navigation only.

## 1. Broken or dead
| ID | Gap | Evidence | Priority |
|---|---|---|---|
| G1 | 16 navigation items link to `#` (Education, 6 Products, Our Work › Technology, 8 About-menu items) | Home nav | P0 |
| G2 | "Take Action" button ×2 links to `#` | All pages | P0 |
| G3 | Service page CTAs link to `#` ("Build Your Brand With Runtime", "Talk to Runtime") | Brand page | P0 |
| G4 | Tours & Travel CTAs link to `#form`, no form on the page | Tours page | P0 |
| G5 | /faq returned an error | Fetch | P1 (verify) |
| G6 | Portfolio cards "Vacations Exotica" and "Tourism Sector Campaigns" have no link or image | Tours page | P1 |
| G7 | Wrong hero heading ("Secure Your Website With the Right SSL Certificate.") on Tours & Travel | Tours page | P0 |
| G8 | Blog card for "Social Media Management Hacks 2025" has an empty link label | Blog | P2 |
| G9 | Blog card for Voice Search shows the whole article as the excerpt | Blog | P1 |

## 2. Missing pages (not reachable from the legacy navigation; existence unverified)
Products ×6 · Certifications · Development Methodology · Careers · Our Clients · Reviews · Company · Education/E-Learning industry · Privacy Policy · Terms · Thank-you page. *Empty pages confirmed by inspection: none yet.* Only the Contact page is suspected of missing content (G10).

## 3. Thin or incomplete
| ID | Gap | Priority |
|---|---|---|
| G10 | Contact page: no form, phone, email or address text in rendered content | P0 (verify) |
| G11 | About page: founder letter only; no team, history, values, awards, client proof or CTA | P1 |
| G12 | Technology Portfolio: no intro, outcomes, or CTA; tags run together; generic alt text | P1 |
| G13 | Home: no clients, testimonials, reviews, FAQs, blog, industries, products or enquiry form | P0 |
| G14 | Service/industry pages have no proof (projects, logos, testimonials) except the Tours page's two text cards | P1 |
| G15 | Footer: no services, industries, legal, phone, email or newsletter; other offices missing | P1 |

## 4. Inconsistent
| ID | Gap | Priority |
|---|---|---|
| G16 | Years of experience: "since 2010", "14 years", "15 years just below the horizon" | P0 (approval) |
| G17 | Page titles: sentence case, ALL CAPS, lowercase, pipe vs hyphen separators | P1 |
| G18 | Meta descriptions: well formed on new pages; scraped or placeholder on Contact, Portfolio ("TATA MOTORS"), Blog ("CURRO ERGO SUM.") and truncated on About | P1 |
| G19 | og:title and `<title>` differ on the Technology Portfolio | P2 |
| G20 | Same generic OG image on Brand and Tours pages | P2 |
| G21 | Hero patterns differ: video on Home, text + stock-style image on others | P2 |
| G22 | Two host names in use (`legacy.` and `www.`) for links, videos and images | P0 |
| G23 | Platform meta tag says Wix; paths look like WordPress/Elementor | P2 (verify) |

## 5. Repeated or duplicate
| ID | Gap | Priority |
|---|---|---|
| G24 | Full navigation present three times in the markup (desktop, sticky, mobile) | P2 |
| G25 | Hero text and card grids appear twice on service pages (verify whether this is a desktop/mobile switch) | P2 |
| G26 | Blog and SSL Certificates each appear twice in the menu | P1 |
| G27 | Our Work / Portfolio / Services overlap (Marketing, Technology, UI/UX, Digital Transformation) | P0 |
| G28 | Footer links Design, Digital Transformation, Government Projects, Blog that also exist in the main menu | P2 |

## 6. Visual and media
| ID | Gap | Priority |
|---|---|---|
| G29 | The same Facebook icon file (`icons8-facebook.svg`) is used as the icon for all 14 cards on the Brand page | P0 |
| G30 | Membership certificate is an informal WhatsApp export image shown in the header and footer | P1 |
| G31 | Six MP4 files referenced from the homepage (page weight, autoplay/mobile data impact — unverified) | P1 |
| G32 | No client or project imagery on the pages inspected; thumbnail quality unverified | P1 |
| G33 | Logo appears in more than one style | P2 |
| G34 | Mobile layout, sticky header, animation and scroll behaviour not assessed | F |

## 7. Content hygiene
| ID | Gap | Priority |
|---|---|---|
| G35 | Pasted attribution labels ("Runtime Solutions – CURRO ERGO SUM.") inside body copy | P0 |
| G36 | Links with `?utm_source=chatgpt.com` in FAQ answers, pointing at the www host | P0 |
| G37 | Internal-note phrasing in public copy ("Runtime already handles…") | P1 |
| G38 | "Secure Your Website" button label on a travel page | P1 |
| G39 | Unapproved quantified claims (1500 brands, 100 million reach, years) | P0 (approval) |

## 8. Journeys and enquiry
| ID | Gap | Priority |
|---|---|---|
| G40 | No enquiry form on any inspected page | P0 |
| G41 | No phone or email on inspected pages (footer shows only the postal address) | P0 |
| G42 | No WhatsApp, call-back or scheduling option | P1 |
| G43 | Chat widget is an emoji launcher into an iframe on a different domain; purpose and ownership unclear | P2 |
| G44 | No journey from industry page → relevant project → service | P1 |
| G45 | Product visitors have no way to reach a product page | P0 |

## 9. SEO
| ID | Gap | Priority |
|---|---|---|
| G46 | noindex,nofollow on every inspected page | P0 (decide) |
| G47 | Two H1s on Home, wrong H1 on Tours | P1 |
| G48 | Sitemap and robots not retrieved | P1 |
| G49 | Structured data unchecked | P2 |
| G50 | Blog categories only reachable through tags; archive depth of 5 pages | P2 |
