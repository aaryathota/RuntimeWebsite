# Proposed Sitemap and Navigation

Based on the folder structure supplied for this project. Anything that does **not** fit that structure is isolated in §4 for approval and has not been applied.

## 1. Primary navigation

| Menu | Contents |
|---|---|
| Explore | Services, Industries, and Solutions in one three-column mega menu |
| Products | 6 existing product names; keep descriptions and capabilities gated on approval |
| Our Work | Portfolio, Case studies |
| About Runtime | About, Certifications, Development methodology, Careers |
| Insights | Blog, FAQs, Clients, Reviews |
| Contact | Primary button: "Talk to us" |

Footer repeats all of the above, adds offices, social links, and legal pages.

## 2. URL hierarchy

```
/                                         Home
/services/                                Services hub
  /services/brand-content/                Brand, Content & Influencer Strategy
  /services/ui-ux-web-tech/               UI UX, Web & Custom Tech Solutions
  /services/digital-marketing/            Full-Funnel Marketing
  /services/digital-strategy/             Digital Strategy & Consulting
  /services/ecommerce/                    E-Commerce & Business Evolution
  /services/ai-automation/                AI, Automation Tech
  /services/website-maintenance/          Website Maintenance
/industries/                              Industries hub
  /industries/travel/                     Tours & Travel
  /industries/healthcare/                 Healthcare
  /industries/pharmaceutical/             Pharmaceutical
  /industries/hospitals/                  Hospitals
  /industries/education/                  Education / E-Learning   (no legacy URL)
  /industries/real-estate/                Real Estate
  /industries/recruitment/                Recruitment
  /industries/manufacturing/              Manufacturing
  /industries/logistics/                  Logistics & Distribution
  /industries/service-providers/          Service Provider
/products/                                Products hub              (no legacy URLs)
  /products/ai-recruitment/
  /products/frams/
  /products/chatbot/
  /products/lms/
  /products/ecommerce/
  /products/survey-application/
/solutions/                               Solutions hub
  /solutions/chat-application/
  /solutions/hotel-booking/
/work/                                    Our Work hub
  /work/case-studies/<slug>/              Case study detail (from /project/<slug>/)
/portfolio/                               Filterable gallery (?category=marketing|technology|seo|government|innovations)
/company/about/
/company/certifications/
/company/methodology/
/company/careers/
/company/clients/
/company/reviews/
/insights/                                Blog index (?category=<slug>)
  /insights/articles/<slug>/              Article detail
/contact/
/404.html
```

## 3. How the overlap is resolved

| Legacy overlap | Proposal |
|---|---|
| Our Work vs Portfolio | **Our Work** = the hub, with a short intro and featured case studies. **Portfolio** = the full filterable gallery of every project. One project data file (`data/projects.json`) feeds both; no project is written twice. |
| Our Work › Design / Marketing / UI/UX / Digital Transformation vs Services | These look like service landing pages (the legacy homepage links to them as SEO pages). Their content has not been inspected. Provisional rule: merge each into the matching service page and 301 to it, **after** the content is read and anything unique is moved across. |
| Portfolio › Marketing / Technology / SEO / Government / Innovations | Become filters on `/portfolio/`. Government stays a prominent filter (it is also in the legacy footer). Innovations: decide between a filter and a section of `/services/ai-automation/`. |
| Services vs Solutions vs Products | Services = what Runtime does for clients. Products = packaged software Runtime owns (if the six items are confirmed). Solutions = packaged builds (Chat Application, Hotel Booking). Keep them as separate hubs but cross-link, and share one offering-detail template. |
| Blog ×2, SSL ×2 in the menu | One of each. SSL lives under Services; Blog lives under Insights. |
| Industries pages vs Services pages | Industry pages describe sector context and link to the services. They do not duplicate service copy. |

## 4. Proposed additions to the supplied folder structure (not applied — need approval)

| Addition | Reason |
|---|---|
| `insights/faqs/index.html` | FAQs are in the brief and in the legacy menu but have no folder |
| `legal/privacy-policy/index.html`, `legal/terms/index.html` | No legal links were found on the legacy site; the new contact form collects personal data |
| `contact/thank-you/index.html` | Confirmation page for the enquiry form (also needed for analytics goals) |
| `css/pages/` files per template | Already present as a folder; list to be agreed in Phase 2 |
| `work/case-studies/<slug>/index.html` ×14+ | Needed once the project pages are verified |
| `.htaccess` or `_redirects` | Needed to deliver the 301s in `legacy-url-map.csv`; format depends on hosting |

## 5. Required behaviours
- Every legacy URL in `legacy-url-map.csv` resolves to a live page or a 301.
- No dead (`#`) navigation items at launch. Items without content are hidden, not linked.
- Breadcrumbs on every page below the first level.
- Each page has one H1, a unique title and a unique meta description.
