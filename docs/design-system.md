# Runtime Solutions design system

**Status:** Phase 2 visual system applied to the shared site shell and homepage. Remaining routes use the shared tokens, navigation, art treatments, and motion; content and route-specific layouts still need final review.  
**Direction:** *Signal-led editorial technology* — comfortable editorial rhythm, a controlled responsive type scale, calm neutral surfaces, grounded teal actions, and a small chartreuse signal accent.

## Brand assets

- Use [`assets/images/logo/runtime-logo.png`](../assets/images/logo/runtime-logo.png) in its supplied proportions and colours. It remains unchanged in the shared header and footer.
- The root PDF [`logos/runtime india logo.pdf`](../logos/runtime%20india%20logo.pdf) contains client marks, not Runtime logo variants or brand standards. Do not treat those marks as approved clients.
- No Runtime vector master, inverse wordmark, favicon set, or broader brand book was supplied. The PNG is shown on light surfaces; request official alternates before using it on a dark background.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--brand-teal-logo` | `#218CA1` | Sampled from the supplied wordmark; do not recolour the logo |
| `--brand-yellow` | `#DEDB00` | Sampled chartreuse signal accent |
| `--primary` | `#006D78` | Accessible teal for links, icons, and primary actions |
| `--primary-dark` | `#00545E` | High-contrast hover and focus states |
| `--secondary` | `#153438` | Ink-teal text, dark work and footer surfaces |
| `--bg` | `#FBFCFA` | Main neutral canvas |
| `--bg-alt` | `#F0F3EF` | Alternate sections and subdued surfaces |
| `--bg-soft` | `#F5F7F3` | Soft hover and component surfaces |
| `--text` / `--muted` | `#1B3032` / `#647375` | Primary and secondary copy |
| `--line` | `#DCE3DF` | Borders and separators |

Use the yellow with dark text, never as small text on a light background. The logo source colours are preserved as references; interface colours are independently tuned for legibility.

## Typography

| Role | Family | Weights | Use |
|---|---|---:|---|
| Interface headings | Bricolage Grotesque | 500, 600, 700 | H1–H3, navigation, prominent labels |
| Editorial display | Instrument Serif | 400, italic | Selective emphasis in large headings |
| Body and controls | Figtree | 400, 500, 600, 700 | Paragraphs, navigation, labels, buttons |

All three are loaded from Google Fonts; Instrument Serif is imported by the shared typography stylesheet for existing pages. System fallbacks remain in `css/variables.css`. No font files are bundled.

Responsive type tokens are in `css/variables.css`: H1 `clamp(2.5rem, 5vw, 4.25rem)`, H2 `clamp(1.85rem, 3.4vw, 3rem)`, H3 `clamp(1.15rem, 1.1vw + 0.85rem, 1.35rem)`, body `clamp(1rem, 0.1vw + 0.975rem, 1.0625rem)`, and lead `clamp(1.05rem, 0.5vw + 0.95rem, 1.25rem)`. Body copy uses a 1.6 line height and a 65ch measure; paragraphs use a compact, consistent separation. Display italics are an accent, not a second body style.

## Layout and surfaces

- Retain the 4px base rhythm: `--s1` through `--s7` (4, 8, 16, 20, 32, 48, 72px); section padding is `clamp(3rem, 5vw, 4.5rem)` (48–72px).
- Centre content in the 80rem `.container`. Use fluid `.grid`, `.split`, `.hero__grid`, and `.work-grid` layouts.
- Breakpoints: 600px (compact spacing), 900px (single-column hero/work), 1100px (navigation collapse). CSS media queries use literal widths.
- Radii: 10px small, 20px medium, 32px large, and a pill radius for actions. Reserve prominent glass surfaces and shadows for menu/hero layers.
- Shared responsive CSS owns the surfaces, spacing, controls, card states, focus treatments, and responsive navigation.

## Shared components and motion

- **Navigation:** unified Explore mega menu groups Services, Industries, and Solutions; Products, Our Work, About, and Insights retain their own menus. Click, mouse hover, keyboard, Escape, and mobile menu interactions use vanilla JS.
- **Buttons/forms/cards:** primary, secondary, text, and light actions; visible focus; clear disabled and invalid states; native form semantics.
- **Hero:** homepage uses original HTML/CSS and inline SVG ecosystem art—connected interface panels, orbit lines, and dimensional shapes. It contains no faces or external stock imagery.
- **Illustrations:** empty `.art` slots receive CSS-generated abstract surfaces. Placeholder captions are not shown to users.
- **Client marquee:** shared footer component reads only `data/clients.json`; it stays hidden while the array is empty. The duplicate track exists only for seamless looping, and reduced-motion users see a static list.
- **Motion:** small hover feedback, intersection-based reveals, and pointer/scroll parallax on the home ecosystem. No animation library or scroll hijacking. Reduced-motion preferences disable movement.

Keep tokens central in `css/variables.css`. Shared component styles live in `css/components.css`; typography, layout, global, responsive, and motion rules stay in their corresponding shared CSS files. Pages use vanilla HTML, CSS, and JavaScript only.
