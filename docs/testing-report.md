# Testing Report

## Phase 2 smoke checks

- `node --check` passed for every JavaScript file in `js/`.
- All 61 HTML routes returned HTTP 200 in the local preview. A static scan found no missing local `href` or `src` targets.
- Representative service, industry, product, portfolio, FAQ, and contact routes loaded with the shared header and footer and without sampled browser errors.
- Responsive checks at 390px, 768px, and 1440px found no horizontal overflow on the sampled routes.
- Typography and spacing were rechecked on seven representative routes at 320px, 390px, 768px, and 1440px: 28 combinations passed without horizontal overflow. The responsive H1 ranges from 40px on mobile to 68px on desktop, body copy remains 16–17px, and section spacing stays within 48–72px. Figtree, Bricolage Grotesque, and Instrument Serif loaded successfully.
- The home hero was visually checked at desktop and mobile sizes. The reduced-motion preference suppresses reveal motion, shortens hero animation, and leaves the empty client marquee hidden.
- Desktop navigation was checked for hover, click-to-open and click-to-close, ArrowDown focus to the first menu link, and Escape dismissal with focus returned to the Explore button.
- Mobile navigation was checked for menu and submenu opening, Escape closing the submenu, a second Escape closing the mobile menu, and focus returning to the menu button.
- The client marquee reads only the approved `data/clients.json` entries and remains hidden while the file contains no approved logos.

## Remaining verification and content gates

- These are smoke checks, not a manual visual or content audit of every route and every viewport.
- No approved client-logo set is available yet. The marquee therefore remains empty and hidden rather than showing unapproved marks.
- Product details, case-study outcomes, legal copy, and a working contact-form destination still need verified source content or operational configuration; none were fabricated for this redesign.
- Browser verification used the local preview only. The site was not deployed and the live WordPress site was not modified.


## Phase 3 smoke test

Headless Chromium (1440×900 and 390×800), local HTTP server: homepage, /services/, /products/, /industries/, /contact/ loaded with no console errors or page errors; 8 sector trays and 36 logos built from clients.json; scatter, filter and counter verified by screenshots; hero canvas mounted on desktop and absent on mobile. Not covered: real-GPU frame-rate profiling, Safari/Firefox, physical touch devices — please check on target hardware.
