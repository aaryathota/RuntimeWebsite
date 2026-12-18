# Phase 3 — 3D experience & motion design

Built on the Phase 2.5 site. Brand identity, content, routes and architecture are unchanged. HTML + CSS + vanilla JavaScript only (no React/Vue/Angular/Tailwind). Not deployed; the live WordPress site is untouched.

## Dependencies (all vendored in `/js/vendor/`, no CDN)

| Library | Version | Size (min) | Used for | Loaded |
|---|---|---|---|---|
| GSAP | 3.15.1 | 73 KB | Timelines, scrub animations, entrance choreography | Lazily, after first render (shared promise via `gsap-loader.js`) |
| ScrollTrigger | 3.15.1 | 45 KB | Scroll-driven timelines (brand scatter, diagrams, UI stack, timelines) | With GSAP |
| Three.js (custom bundle) | 0.187.0 | 571 KB (~150 KB gzip) | Homepage hero 3D scene only | Dynamic `import()` on idle, desktop-class devices only |

- The Three.js file is a tree-shaken esbuild bundle of just the classes the hero uses (`/js/vendor/three.runtime.min.js`). Rebuild: `npm i three esbuild`, re-export the needed classes from a small entry file, `esbuild --bundle --minify --format=esm`.
- GSAP is free under GSAP's standard licence (gsap.com/standard-license); Three.js is MIT (`LICENSE-three.txt`).
- **Lenis was deliberately not added.** The site already has pinned/sticky scroll sections and native anchor/keyboard behaviour; a smooth-scroll layer would not materially improve them and risks accessibility regressions.

## New files

```
css/phase3.css                  all Phase 3 styles (10 numbered sections)
js/phase3/index.js              entry — called from main.js after Phase 2.5 init
js/phase3/gsap-loader.js        on-demand GSAP/ScrollTrigger loader
js/phase3/hero-3d.js            homepage Three.js scene
js/phase3/brand-scatter.js      "Brands that trust us" shuffle-and-scatter section
js/phase3/page-fx.js            page-specific + global effects
js/phase3/page-transition.js    ink-curtain page transitions
js/vendor/*                     gsap, ScrollTrigger, three.runtime bundle, licences
```
Edited: `js/main.js` (2 imports, 2 calls), `index.html` (brands section), `data/clients.json` (`category` field), and every page `<head>` (phase3.css link + a 1-line transition flag script).

## Brands that trust us (homepage, directly under the hero ticker)

- Data-driven from `/data/clients.json` — 36 client logos already in the project, no new logos.
- **Scroll sequence (desktop ≥900px):** the section pins; all logos start as one shuffled pile (three random shuffle passes), then fly tray-by-tray into sector trays. A counter climbs as logos land. After landing, sector chips highlight one tray (others dim, its logos fan out) and the counter shows that sector's count; clicking a chip mid-scroll first scrolls to the finished state.
- **Mobile / tablet portrait / reduced motion:** static trays with a simple fade-up, horizontally scrollable chips. No pinning.
- **Sectors** (`category` in clients.json): technology (Tech, Telecom & Consulting), automotive, consumer (Consumer, Pharma & Retail), media, finance, public (Government & Education), property (Real Estate & Travel).
- **Needs your confirmation:** five clients have `"category": null` and appear under **More brands**: Al Taresh, TRTI, BARE International, Red Bangle, Gulf. Their sector could not be verified from project files, so it is left blank rather than guessed. Set `category` in clients.json and they move automatically. Other assignments use each brand's publicly known sector — please review (e.g. EY under consulting, Tata Structura under automotive, Catrion under consumer, SEBI/World Bank under government).
- No-JS fallback: a heading and link to `/company/clients/`.

## Animation reference

| Effect | Where | Tech |
|---|---|---|
| 3D hero: glass interface panels (Strategy/Design/Systems/Insight) wired to a central core, data packets on the wires, orbit rings, cursor-following light, scroll drift, entrance | Home | Three.js + GSAP |
| Hero entrance choreography, scroll exit | Home | GSAP |
| Shuffle-and-scatter brand section | Home | GSAP ScrollTrigger scrub |
| Connected capability diagram (draw-in, packets, hover sync with tiles) | /services/, /industries/ | SVG + GSAP |
| Layered product UI panels (exploded on scroll, pointer tilt) | /products/ | CSS 3D + GSAP |
| Cinematic mask reveals on project cards | Portfolio / Work | GSAP clip-path |
| Story rail (chapter progress) | /work/* detail pages ≥1400px | IntersectionObserver |
| Scroll-drawn timeline | About principles; any `.steps` / `.timeline` list | GSAP |
| Morphing SVG blob | Work feature artwork | GSAP (path interpolation) |
| Liquid distortion ripple on image hover | Work cards, work feature | SVG feDisplacementMap + GSAP |
| Cursor-responsive lighting + animated conic-gradient border | Cards, tiles, hero cards | CSS `@property` + 1 pointer listener |
| Liquid-glass hero cards | Home | CSS backdrop-filter |
| Section "curtain" reveals | Dark sections, footer | CSS Scroll-Driven Animations (`animation-timeline: view()`, progressive) |
| Mega-menu staggered reveal, link nudge | Header | CSS |
| Contact form animated focus underline / glow | Contact | CSS |
| Page transitions (ink curtain rises, lifts on next page) | All pages | CSS + 40 lines JS |
| Magnetic buttons, 3D tilt, split-text headlines, velocity marquee, counters | Existing (Phase 2.5) | unchanged |

The About timeline and Contact page use only existing approved content; no company history, dates or figures were invented. Add dated milestones as an `<ol class="timeline">` and the animation applies automatically.

## Performance & accessibility

- Hero 3D: skipped below 900px, with `saveData`, ≤2 CPU cores, no WebGL, or reduced motion (reduced motion on desktop renders one static frame). Loads on idle after first paint. Renders **only while the hero is in view and the tab is visible**; pixel ratio capped at 1.5; no textures or models (procedural geometry), so no asset weight beyond the bundle.
- Parallax/transform effects touch `transform`/`opacity`/`clip-path` only. Existing Phase 2.5 CSS-variable transforms (tilt, magnetic buttons) are preserved (`clearProps` after entrance tweens).
- `prefers-reduced-motion`: no 3D loop, no pinned scatter, no curtain, no glow animation, timelines static, no page transitions. Everything remains readable and navigable.
- Keyboard: brand filter chips and diagram nodes are real buttons/links with visible focus rings; all decorative layers are `aria-hidden`; native scroll is never intercepted.
- Page transition safety: a failsafe removes the cover after 4 s; modified clicks, new tabs, downloads, hash links and external links are never intercepted; bfcache restores are handled.
- Replaces Phase 2.5's native `@view-transition` fade with the curtain (one transition system, not two).

## Maintenance notes

- To change sector labels/order, edit `LABELS`/`ORDER` at the top of `js/phase3/brand-scatter.js`.
- The scatter timeline rebuilds on resize (debounced).
- Test with a local server from the project root (`python3 -m http.server`); URLs are root-relative.
