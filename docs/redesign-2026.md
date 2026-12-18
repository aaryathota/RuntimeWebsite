# Redesign notes — December 2026

## Creative direction

**Subject in front of giant type.** Every hero is built the same way: an oversized line of type, with a physical-feeling "subject" (rounded image tile with a walnut edge, soft shadow and pointer tilt) sitting in front of it. On the homepage the type is the Runtime name set across the full width; on inner pages it is the page title.

References:
- Dentsu Creative (primary benchmark): logo-mask intro, outline-to-solid statement type, circular image mask riding over giant marquee type with colour-environment shifts, numbered services index.
- Supplied motion reference (`callmelord` intro video): rapid image cuts inside a centred square, then the headline emerges from behind the image. Adapted, not copied — Runtime's version uses its own imagery and the brand name.
- Supplied "hot lunch" frame: object overlapping a huge wordmark with small navigation labels beneath it.
- Supplied palette: kiwi (lime, pistachio, champagne, walnut).

## 21st.dev research → how each idea was rebuilt in vanilla JS/GSAP

| 21st.dev reference | Used for | Implementation |
|---|---|---|
| Text Reveal (Mask), Vertical Cut Reveal, Split Reveal Text | All headings | `motion.js` splits into masked lines; GSAP `yPercent` reveal |
| Logo Flicker, Stack Loader | Hero intro image cuts | `home.js` clip-path wipes on stacked frames |
| Scroll Reveal Image / Scroll media expansion hero | Hero subject expands into the showreel on scroll | Pinned ScrollTrigger timeline animating size, radius, colour |
| Horizontal Scroll Gallery | Products & solutions | Pinned horizontal track with inner image parallax |
| Immersive Full Screen Navigation | Menu | Clip-path polygon reveal, staggered items, char-roll hover, focus trap |
| Magnetic Button / Magnetic Fill Button | CTAs | Bottom-up fill in CSS + magnetic pull in JS |

React/Tailwind code was studied for behaviour only; nothing was copied into the project.

## Revision 2 (18 Dec 2026)

- Navbar is full-width and transparent at the top (frosted deep green once scrolled), with the original dropdowns restored: Explore (Services / Industries / Solutions mega panel), Products, Our Work, About, Insights, plus "Talk to us" and the Menu button. Dropdowns open on hover and on click; Escape closes. The clock chip was removed.
- Hero: the showreel video and its label were removed. When the subject expands to full screen it now shows the practice — "Strategy. Design. Technology. Marketing." — over the expanded image.
- Removed the inline image in the statement and the hover images in the services list.
- Brown/walnut is no longer used as a surface or accent; the Runtime logo teal (#218CA1, deep #145F6E) and yellow (#DEDB00) replace it. Lime stays the primary brand colour.
- New "Latest projects" section: five project cards that expand on hover over a backdrop of the hovered project.
- Case studies now use the original folder animation, rebuilt as a scroll sequence: the clip snaps off, the cover swings open and the case files burst out around the headline.
- Base type scale reduced ~6% site-wide.

## Homepage journey

1. Hero (lime) — intro cuts → subject settles → "runtime" unfolds from behind it → header/copy arrive. Scroll: subject grows to full screen while the type scatters, and the practice is spelled out over the image.
2. Statement (ink) — outline type fills word by word on scroll.
3. Services (champagne) — numbered index with an ink fill on hover.
4. Industries (pistachio) — pinned horizontal run of giant names; a circular image rides in front and swaps per industry.
5. Products & solutions (teal) — pinned horizontal gallery.
6. Latest projects (ink) — expanding cards with a live backdrop.
7. Case studies (lime) — the file opens on scroll and the case files burst out.
8. Brands (champagne) — two-row logo marquee from the existing client logos.
9. Reviews (pistachio) — draggable cards (existing Google review content).
10. Contact (lime) — magnetic circular CTA.

## Content notes

- No clients, statistics, testimonials or capabilities were added. All copy comes from the existing site; UI labels ("Strategy & design", "Technology & marketing", "Talk to Runtime", "let's talk") are interface text.
- Eyebrow labels were removed site-wide (per earlier feedback); section headings carry the hierarchy.
- The Clients page now shows the client logos already in the repo instead of empty "Client brand" slots.
- Footer: corrected the London address typo "Statiton" → "Station".
- Breadcrumbs on the two template pages previously read "Contact"; they now read Insights/Article and Case studies/Case study.
- Placeholder content from the original ("Details are available upon request…", "Article title", "Awaiting approved content") is kept and styled as clearly labelled placeholders.
- Review cards reproduce the existing `google-reviews` component content; verify against the live Google profile before launch.

## Known limitations

- Portfolio/case-study cards use the original third-party screenshot service (`s0.wordpress.com/mshots`). If it fails, cards fall back to a designed title tile.
- The Runtime logo is a 120×47 PNG; a vector (SVG) version would render sharper on high-density screens.
- Product imagery is illustrative stock/abstract imagery from the repo, not product screenshots.
- The enquiry form validates but does not send (no endpoint configured), as before.
