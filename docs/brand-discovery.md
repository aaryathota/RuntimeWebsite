# Runtime Solutions brand discovery

**Review date:** 15 December 2026  
**Scope:** Supplied static website project, project documentation, local image assets, and the root-level `logos/runtime india logo.pdf`.

## What the supplied brand material says

- The only Runtime wordmark asset in the project is `assets/images/logo/runtime-logo.png` (120 × 47 px). It is a horizontal teal wordmark with a yellow hourglass-like mark and a small solutions descriptor.
- The PDF is three landscape pages of client logos (36 embedded images), not a Runtime logo standards manual. It contains no alternative Runtime lockup, colour specification, typography guidance, or clearspace rules.
- The dominant sampled PNG colours are teal `#218CA1` and yellow `#DEDB00`. These are treated as the official visual reference; the interface uses a darker teal for readable text, not a modified logo.
- No Runtime-specific font files, approved light/dark wordmarks, favicon set, or broader brand book were found. Do not invent these assets or alter the supplied logo.

## Selected direction

### Signal-led editorial technology

Phase 2 extends the original brand base into an editorial digital-services identity around:

1. A generous editorial grid, oversized headlines, and calm neutral surfaces.
2. Bricolage Grotesque for interface headings, Instrument Serif for selective display emphasis, and Figtree for body copy.
3. Teal for actions and navigation; the logo's chartreuse remains a small signal accent.
4. Ink-dark teal for work and footer surfaces, balanced by warm off-white and muted green-grey backgrounds.
5. Original abstract interface visuals and restrained motion; no unapproved client imagery or people.

The new homepage ecosystem is original inline SVG/CSS. Its floating panels represent approved service areas—strategy, design, and systems—not named product features. This direction relates the interface to the supplied mark without redrawing it. Full implementation tokens are in [`design-system.md`](design-system.md).

## Logo rules

- Use the supplied PNG as-is in the shared header and footer. Preserve its intrinsic aspect ratio and original colours.
- The white footer logo backing is a surface treatment; it does not alter the mark.
- Never substitute client logos from the PDF for the Runtime logo or assume those client relationships are approved for publication.
- Obtain official SVG/retina, inverse, and favicon assets from Runtime before introducing new logo variants or dark-background logo use.

## Information hierarchy

Keep the current broad sitemap, but make the path from need to evidence simple:

1. **Home:** approved introduction and primary enquiry action → services → industries → products/solutions → approved work → insights. Proof and article sections should only appear when their content is approved and populated.
2. **Services:** one services hub → service detail pages with a clear need, scope, process, FAQs, and related approved work.
3. **Industries:** one industry hub → sector-specific pages that link to relevant services; do not duplicate service copy or infer case-study experience.
4. **Products and solutions:** keep separate hubs (products are named offerings; solutions are named builds) and link between them only when their relationship is confirmed.
5. **Our Work:** distinguish the case-study hub (narrative, approved outcomes) from the full portfolio (approved project inventory and filters). Do not fill either with sample projects.
6. **Company and insights:** keep About, methodology, certifications, careers, clients, reviews, FAQs, and articles discoverable under their existing areas; hide empty proof categories until populated.
7. **Contact:** one clear enquiry route, with the contact endpoint, recipient, consent text, and privacy handling confirmed before launch.

The existing sitemap already captures most of this split. Products, solutions, work, and proof remain visibly content-dependent; the page hierarchy must not imply unsupported claims.

## Discovery limits and follow-up

- The project contains an attached design-inspiration image in the prompt, but no corresponding image file was exposed in the workspace; it could not be independently inspected.
- The legacy-site audit is based on the supplied inventory and page copy. Recheck all page content and mobile behaviour against Runtime's approvals before launch.
- Resolve content gaps in [`content-gaps.md`](content-gaps.md); do not fill them with assumed copy, statistics, client identities, testimonials, product features, or case-study outcomes.
