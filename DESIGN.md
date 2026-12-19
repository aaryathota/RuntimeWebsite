# Runtime Solutions — Design System

This is the single reference for the website's visual system. It replaces `docs/design-system.md`, which describes an older phase. Every value below is a CSS custom property in the `:root` block at the top of `css/rt.css`. Change the token there, then update this file. Do not hard-code colours or font sizes in components.

Stack: semantic HTML, `css/rt.css` (shared) + `css/home.css` (homepage only), vanilla ES modules in `js/rt/`, GSAP 3 + ScrollTrigger and Lenis vendored in `js/vendor/`.

---

## A. Brand identity

- **Source of truth:** the Runtime logo (`assets/images/logo/runtime-logo.png`), which is logo teal (`#218CA1`) and logo yellow (`#DEDB00`). The site uses only these two brand hues plus neutrals.
- **60 / 30 / 10 rule (per page):**
  - **60% neutral:** warm cream (`--champagne`) and a pale teal tint (`--pistachio`).
  - **30% teal:** `--teal-mid`, `--teal-deep` and `--deep` surfaces, and teal headline art.
  - **10% yellow accent:** buttons on teal surfaces, the header CTA, active chips and pager, icons, the cursor and highlights.
- **Green:** `--green` is reserved and kept at 5% of a page at most (success states only). It is not a brand accent.
- **Hero:** cream background with the giant "runtime" word in logo teal and yellow accents, mirroring the logo itself. Hero typography is unchanged.
- **Logo usage:** the logo sits on its dark tile in the header and footer. Never recolour it.
- **Principles:** clear hierarchy, generous but not empty spacing, one accent per surface, and motion that explains rather than decorates.

## B. Colour system

> Legacy token names are kept so components didn't need renaming: `--lime` now holds the logo **yellow** accent, and `--pistachio` the pale teal neutral, not green.

### Primary (60%): neutrals
| Token | HEX | Purpose | Used in |
|---|---|---|---|
| `--champagne` | `#FDF4DF` | Warm cream, default page background | Hero, `.s-champagne`, text on dark surfaces |
| `--pistachio` | `#E4F0F0` | Pale logo-teal tint | `.s-pistachio` alternating sections, card placeholders |
| `--white` | `#FFFDF8` | Off-white, sparingly | Logo plates on cards |
| `--ink` | `#0B2A30` | Main text colour | Body text, dark buttons |

### Secondary (30%): logo teal
| Token | HEX | Purpose | Used in |
|---|---|---|---|
| `--teal` | `#218CA1` | Exact logo teal | Hero word, footer wordmark, gradients |
| `--teal-mid` | `#1B7A8D` | Logo teal deepened for AA with cream text | `.s-lime` surfaces (service heroes, CTAs, case file), accent buttons on light surfaces, focus ring, page-transition curtain |
| `--teal-deep` | `#145F6E` | Deep teal surface | `.s-teal` sections, case directory |
| `--deep` | `#0E3A44` | Darkest surface | `.s-ink` sections, footer |
| `--teal-soft` | `#D3ECEF` | Pale teal | Image placeholders |

### Accent (10%): logo yellow
| Token | HEX | Purpose | Used in |
|---|---|---|---|
| `--yellow` / `--lime` | `#DEDB00` | Exact logo yellow | Accent buttons on teal/dark surfaces, header CTA, pressed chips, current page, icons, cursor, selection, focus ring on dark |
| `--lime-soft` | `#F7F5CC` | Palest yellow tint | Soft highlights |

### Functional
| Token | Value | Purpose |
|---|---|---|
| `--green` / `--success` | `#A9D204` | Success states only (≤5%) |
| `--warning` | `#C98A00` | Warnings |
| `--error` | `#C0392B` | Form errors |
| `--disabled` | `rgba(11,42,48,.38)` | Disabled controls |
| `--line` | `rgba(11,42,48,.16)` (set per surface) | Borders, dividers |
| `--line-light` | `rgba(253,244,223,.18)` | Borders on dark surfaces |
| `--muted` | set per surface | Supporting text |

### Gradients
| Token | Definition | Use |
|---|---|---|
| `--grad-brand` | `--teal` → `--teal-mid` → `--teal-deep` | Brand fills |
| `--grad-teal` | `--teal` → `--teal-deep` → `--deep` | Image duotones, dark panels |
| `--grad-soft` | `--champagne` → `--pistachio` | Light backgrounds |

### Surfaces
A section's class sets its semantic tokens (`--bg`, `--fg`, `--muted`, `--accent`, `--accent-fg`, `--line`). Components read only these, so they work on any surface.

| Class | Background | Text | Accent (buttons) |
|---|---|---|---|
| `.s-champagne` | cream | ink | teal-mid, cream text |
| `.s-pistachio` | pale teal | ink | teal-mid, cream text |
| `.s-lime` | teal-mid | cream | yellow, ink text |
| `.s-teal` | teal-deep | cream | yellow, ink text |
| `.s-ink` | deep | cream | yellow, ink text |

The header switches to light text automatically when the first section is `.s-lime`, `.s-teal` or `.s-ink`. Never use yellow text or accents on cream or pale teal (too little contrast); use teal there. No pure white or black page backgrounds, and no brown.

## C. Typography

| Role | Family | Token |
|---|---|---|
| **Hero only** | Inter Tight (variable) + Instrument Serif italic accents | `--f-hero`, `--f-serif` |
| Headings, navigation, buttons, labels | Montserrat (variable) | `--f-head` |
| Body text | Noto Sans (variable) | `--f-body` |

Fonts are self-hosted in `assets/fonts/` (OFL). The hero is scoped by `.hero, .hero h1, .hero h2, .ph__title { font-family: var(--f-hero) }`. Its sizes, weights, tracking and animation live in `css/home.css` (`.hero…`) and the `.ph__title` rules, and must not be changed.

### Scale (1rem = 15px; fluid with `clamp()`)
| Element | Token | Mobile → desktop | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| H1 / CTA headline | `--fs-h1` | 35 → 64px | 700 | 1.15 | -0.015em |
| H2 / section heading | `--fs-h2` | 28 → 48px | 700 | 1.15 | -0.015em |
| H3 | `--fs-h3` | 22 → 32px | 600 | 1.25 | -0.015em |
| H4 / card title | `--fs-h4` | 18 → 24px | 600 | 1.3 | 0 |
| Body large (`.lead`) | `--fs-lead` | 17 → 20px | 400 | 1.55 | 0 |
| Body | `--fs-body` | 16 → 18px | 400 | 1.65 | 0 |
| Supporting | `--fs-small` | 14 → 16px | 400 | 1.5 | 0 |
| Captions, labels | `--fs-caption` | 13px | 500–600 | 1.3 | 0 |
| Key figures (`.facts b`) | `--fs-stat` | 36 → 60px | 700 | 1 | -0.015em |
| Navigation | Montserrat | 15–16px | 500–600 | — | 0 |
| Buttons | Montserrat | 15px | 650 | 1 | -0.01em |

**Emphasis:** `<em>` inside H2–H4 stays in Montserrat at weight 500 (no decorative serif). `<em>` in paragraphs is plain italic. Review quotes use Montserrat 500 at `--fs-lead`. The serif is used only in the hero.

## D. Components

- **Navigation (`.hd`):** transparent at the top, frosted once scrolled. It has dropdown panels and a full-screen menu (`.mn`) on mobile. Hovered items get a soft highlight and the text stays readable.
- **Buttons (`.btn`):** pill shape, 52px minimum height, with a bottom-up colour fill on hover.
  - `.btn--accent`: primary: teal on light surfaces, yellow on teal and dark surfaces.
  - `.btn--secondary`: outline.
  - `.ico`: the round arrow icon.
- **Links (`.go`):** text plus a circled arrow that rotates on hover.
- **Portfolio cards (`components/project-card.html`, data in `data/projects.json`):** a site screenshot (or the client logo on pale teal when there is no live site), title, industry in teal, services, a "Brief and impact" disclosure and a case-study link when one exists. The data covers all 69 projects from the runtime-solutions.com marketing, technology, SEO and government portfolios.
- **Cards:**
  - `.tile` / `.box`: service and feature items; a pointer light shows only while hovered.
  - `.case-card--media`: homepage case studies, with a cover image, sector, title, published figures and a "Read the case study" link.
  - `.cs-card`: the Work directory.
- **Case directory (`/work/`):**
  - Filter chips (`.cs-chips`, `aria-pressed`) and a count line.
  - Pages are made of full rows of cards (3 rows at the current column count; 6 cards on phones), with a numbered pager.
  - The URL keeps the state (`?sector=&page=`).
- **Case pages (`/work/<slug>/`):**
  - Hero (`.ph.cs-hero`) and a screenshots strip.
  - `.case--page` with a facts aside.
  - Prev/next navigation and related cards.
- **Forms:** visible labels, 52px fields, and the `--error` / `--success` tokens for states.
- **Footer (`.ft`, from `components/footer.html`):**
  - The **office addresses come first** (`.ft__where`, "Our offices": Mumbai, London, Sydney, each a bordered card).
  - Then the client logo strip, the link columns, the legal row and the wordmark.
- **Badges and labels:** pill tags (`.cs-card__tag`) in Montserrat 600 at caption size. Eyebrow labels above headings are not used.
- **Dividers:** 1px `--line` (light surfaces) or `--line-light` (dark).

## E. Spacing and layout

| Token | Value | Use |
|---|---|---|
| `--max` | 1560px | Container width |
| `--gutter` | 17 → 45px | Container side padding |
| `--sec` | 60 → 112px | Vertical section padding |
| `--radius` | 18 → 34px | Cards, media |
| `--radius-sm` | 14px | Small panels, office cards |
| `--header-h` | 84px | Fixed header offset |

- **Grids:** CSS grid with `minmax`/`auto-fit`. Card grids use 3 columns on desktop, 2 on tablet and 1 on phone.
- **Page structure:** every page in a family uses the same section sequence; only the content changes.
  - Services: teal hero (`.s-lime`), alternating champagne/pistachio sections, one `.s-ink` section, FAQ, reviews, then the shared CTA.
  - Industries: hero (`.s-ink`), alternating sections, then `.cta`.
- **Breakpoints:** 1100px (wide two-row chips), 1024px (tablet grids), 860px (mobile layout, menu), 760px (swipe chip row), 640px (single-column cards).

## F. Animation and interaction

- **Engine:** GSAP 3 + ScrollTrigger. `js/rt/motion.js` exports the shared eases: `M.ease` = `cubic-bezier(.16,1,.3,1)`, mirrored as `--ease-out`, and `M.easeIO`, mirrored as `--ease-io`.
- **Smooth scroll:** Lenis on fine pointers only, driven by `gsap.ticker` (`lenis.raf(time*1000)`, `lagSmoothing(0)`, `lenis.on('scroll', ScrollTrigger.update)`).
- **Durations:**
  - reveals 0.9–1.3s;
  - UI transitions 0.3–0.55s (`--dur` 0.6s);
  - hover-out `--dur-hover-out` 0.15s.
- **Scroll reveals:** headings split into masked lines; cards rise and fade in with a short stagger, once.
- **Hover states:** accents appear while hovering and clear immediately on leave. Controls and decorative layers take `--dur-hover-out` in their `:not(:hover)` state. The "latest projects" accordion returns to its first card when the pointer leaves the row.
- **Pinned scenes:** the homepage case file (`initCaseFile` in `js/rt/home.js`) is pinned and scrubbed with `scrub: .8`. It plays forward when scrolling down and reverses when scrolling up.
- **Rules:**
  - Never put a transform on a pinned element's wrapper. `initFlow` skips `.pin-spacer` and `*__pin` children, because a transform there breaks `position: fixed` and blanks the scene when scrolling back up.
  - Never add a CSS `transition` (or a transition-duration override) to an element whose `transform`/`opacity` GSAP animates. Use the separate `translate` property for CSS hover lifts.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, there is no Lenis, no reveals or count-ups, filters swap instantly and every element is visible in its final state.

## G. Responsive rules

- **Type:** all sizes are fluid `clamp()` tokens. Body text never drops below 16px; supporting text never below 14px.
- **Spacing:** `--sec` and `--gutter` scale with the viewport, so phones get about 60px section padding and 17px gutters.
- **Layout:** split headers stack under 860px, card grids collapse to one column under 640px, office cards stack under 860px, and the chip row becomes a horizontal swipe under 760px.
- **Touch:** targets are at least 44px. Hover-only effects (pointer light, cursor, magnetic buttons, Lenis) load only on `(hover:hover) and (pointer:fine)`.
- **Testing:** check at 390, 768, 1024 and 1440px with zero console errors and no horizontal overflow.
