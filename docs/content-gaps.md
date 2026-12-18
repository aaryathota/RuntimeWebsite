# Content gaps and publication gates

**Status:** Findings consolidated from the supplied sitemap, content inventory, project data, and page templates. No company claims or proof have been added to fill these gaps.

## Highest-priority approvals

| Area | Missing or unapproved | Needed before |
|---|---|---|
| Brand claims | Approval/wording for the motto, “since 2010” and any other years-in-business language | Homepage, About, metadata |
| Contact | Confirmed phone, email, WhatsApp, recipient, form endpoint, office details, privacy notice, consent wording, and spam protection | Enquiry launch |
| Logo system | Official vector/high-resolution, inverse/dark-background variants, and favicon set | Production asset finalisation |
| Proof | Approved client names/logos, case-study publication rights, testimonials, review links/ratings, and any measurable outcomes | Homepage, portfolio, work, clients, reviews |
| Credentials | Verified certificate/badge assets and exact approved wording | Company and footer |

## Page-group gaps

### Home

- Core sections and service/industry/product names exist. Service summaries in `data/services.json` are empty; most industry summaries are also empty.
- The new homepage hero art is an original abstract ecosystem illustration, not a company photograph or a claim about a specific product. The existing “since 2010” statement requires approval before reuse.
- Project names, thumbnails, client logos, testimonials, and article cards are not approved/populated in the data files. The redesigned homepage omits unapproved project, testimonial, client, and article proof.
- The shared client-logo marquee reads only `data/clients.json` and remains hidden while it is empty. Do not populate it with logos from the supplied PDF without explicit publication approval.
- No approved company statistics exist. Do not add a stats band or numeric proof.

### Services

- Eight service names exist. The supplied content inventory identifies full copy for Brand, Content & Influencer Strategy and Tours & Travel; the rest still need page-by-page verification.
- Shared page content may include offerings, reasons to choose Runtime, process, and FAQs only where source copy is verified. Request real service imagery, icons, related projects, and CTA destinations.

### Industries

- Ten sector names exist. Recruitment, Manufacturing, and Logistics have draft summaries in `data/industries.json`; confirm copy and approval before publishing them.
- Verify the remaining industry pages and supply approved summaries and imagery. Education has no legacy page in the supplied inventory.
- Do not imply Runtime has completed sector work without approved, attributable evidence.

### Products and solutions

- Six product names and two solution names exist; their descriptions are empty in `data/products.json` and `data/solutions.json`.
- For each, request approved audience, problem, features, screenshots, demo/contact route, support model, and any pricing language. Confirm whether the Chatbot product and the live chat widget are the same offering.
- Keep products and solutions separate until ownership and relationship are confirmed. Do not invent capabilities.
- The homepage links to existing category names only; details and product-specific screenshots remain gated on approved content.

### Portfolio and case studies

- `data/projects.json` is empty. The supplied inventory mentions legacy project names, but no publication approval, high-resolution images, or approved results were found in the project data.
- Confirm each client name and case-study permission. Request challenge, approach, deliverables, approved outcomes, services, images, and live URL for each story.
- Keep portfolio filters only for verified categories; do not render placeholder project titles or imply results.

### Company, trust, and insights

- About requires confirmation of company details, locations, team/history/values, and the founder photo. Careers, certifications, methodology, clients, and reviews need approved content.
- `data/clients.json`, `data/testimonials.json`, and `data/articles.json` are empty. Do not show empty proof as if populated; do not invent review ratings, quotes, authors, or article metadata.
- Confirm the legacy blog export, article dates, authors, featured images, categories, and URLs before building live article cards.

### Legal and forms

- Privacy and terms pages exist as shells, but approved legal copy is not supplied. The contact form has no configured endpoint or recipient.
- Obtain consent text, retention/contact details, spam protection, submission confirmation, and approved legal copy before accepting real enquiries.

## Content handling rules

1. Keep empty fields empty; never replace them with guessed facts.
2. Mark internal placeholders as pending and keep them out of public-facing proof areas.
3. Hide empty client, testimonial, review, stats, and article modules until approved data is supplied.
4. Treat the PDF's client marks as reference assets only; obtain publication approval for each mark.
5. Re-check the sitemap and legacy URL map when approved content changes a page's destination or status.
