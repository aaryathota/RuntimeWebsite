# Runtime Solutions — Website Redesign (Dec 2026)

Static site: **HTML5, CSS3, vanilla JavaScript, GSAP 3 + ScrollTrigger** (vendored in `js/vendor/`). No React, Next.js, Tailwind or build step.

## Run locally

The pages load shared components with `fetch()`, so they must be served over HTTP (opening the files directly will not work):

```bash
cd RuntimeWebsite_Redesigned_Dec2026
python3 -m http.server 8000
# open http://localhost:8000/
```

Any static server works (`npx serve`, nginx, Netlify, etc.). Serve `404.html` as the not-found page.

## Structure

```
index.html                 Homepage
<section>/index.html       45 inner pages (services, industries, products, solutions, company, work, insights, legal, contact)
components/                header (+ fullscreen menu, page curtain), footer, contact-cta, contact-form, reviews, project-card template
css/rt.css                 Design system: tokens, surfaces, type, buttons, header/menu, page hero, inner-page components, footer
css/home.css               Homepage sections
js/rt/main.js              Site entry: components, menu, page transitions, reveals, magnetic buttons, reviews, FAQ
js/rt/motion.js            Motion tokens + text splitting (lines / words / chars)
js/rt/home.js              Homepage choreography (hero intro, scroll expansion, industries, products, latest projects, case-study file)
js/filters.js etc.         Data-driven portfolio cards (data/*.json) and form validation (kept from the original)
assets/img/                Optimised WebP imagery (was ~25 MB of PNG/JPG, now ~2.4 MB)
assets/images/clients/     Client logos · assets/images/logo/ Runtime logo · assets/fonts/ Inter Tight + Instrument Serif
data/                      Original JSON content (projects, services, etc.)
docs/                      Original audit docs + docs/redesign-2026.md (this redesign)
```

## Design system (summary)

- **Palette** — Lime `#92C800`, Pistachio `#C4D783`, Champagne `#FDEECB` (kiwi palette) with the Runtime logo colours: deep green `#06201F` (ink), teal `#218CA1` / `#145F6E`, yellow `#DEDB00`. Surfaces: `.s-lime / .s-pistachio / .s-champagne / .s-teal / .s-ink`; each sets `--bg / --fg / --muted / --accent`.
- **Type** — Inter Tight (variable, 100–900) for display and UI; Instrument Serif italic for editorial accents.
- **Motion** — one vocabulary: `expo.out` reveals, `power4.inOut` transitions, masked line reveals for headings, 0.6/0.9/1.2/1.6 s durations. `prefers-reduced-motion` switches to a static layout.

See `docs/redesign-2026.md` for the full notes, content flags and known limitations.

## Before launch

Carried over from the original project: confirm phone/email, approve legal text, connect the enquiry form (`data/site-config.json` → `formEndpoint`), replace "Details are available upon request" placeholders, remove `<meta name="robots" content="noindex">`.
