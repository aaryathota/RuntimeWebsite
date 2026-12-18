# Phase 4 — Hero "Runtime line" + curved product row + Pop layer

HTML + CSS + vanilla JS only. No React. Palette unchanged (teal / yellow / ink / orange), pushed to higher contrast.

| What | Files |
|---|---|
| Hero 3D workflow machine (Brief → Strategy → Design → Tech & AI → Launch & Grow) | `js/phase3/hero-factory.js`, `js/vendor/three.factory.min.js` (tree-shaken three.js r-latest bundle, replaces `three.runtime.min.js`), markup `[data-hero-stage]` in `index.html` |
| Curved "tilted grid" products & solutions row | `js/phase3/tilted-grid.js`, markup `[data-tilted-grid]` in `index.html` (items are plain links: `data-tg-item`, `data-img`, `data-hue`) |
| Global contrast / pop styling + all hero & row styles | `css/pop.css` (linked last on every page; delete the file to revert the look) |

Hero machine: drag to turn, hover a station for its step, click to fly in (panel links to the matching service page), "Spread out" explodes the stations, "Follow a brief" rides one brief down the belt. Station copy reuses existing service names/descriptions only; no statistics are shown on the machine.
Gating: skipped (hero stays text + cards) with no WebGL, `saveData` or ≤2 CPU cores; static frame for `prefers-reduced-motion`; renders only while on screen.
Curved row: pauses under reduced motion; below 700px it uses a gentler curve and smaller tiles; the link pills under it are the accessible/no-JS fallback.
Rebuild the three bundle: `npm i three esbuild`, export the classes listed at the top of `hero-factory.js` usage from an entry file, `esbuild --bundle --minify --format=esm`.
