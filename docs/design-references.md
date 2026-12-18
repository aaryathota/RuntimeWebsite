# Design research and references

**Reviewed:** Phase 1 and Phase 2  
**Purpose:** Compare interaction and visual approaches, then create an original Runtime system. Inspiration is not copied into the site.

## Research sources

| Source | Reviewed for | Application to Runtime |
|---|---|---|
| [21st.dev](https://21st.dev/) | Component showcase and interaction patterns; many examples target React, Tailwind, and shadcn | Inspiration only; recreate suitable ideas in plain HTML/CSS/JS |
| [Animshelf](https://animshelf.dev/) | Standalone web animation specimens, including HTML/CSS/JS and Canvas examples with MIT-licensed examples | Reference motion timing and layered depth, not drop-in dependencies |
| [Codrops](https://tympanus.net/codrops/) | Creative front-end experiments, tutorials, and interaction articles | Considered restrained reveal and spatial treatments; no source code or effect copied |
| [Godly](https://godly.website/) / [Recent Design](https://recent.design/) | Curated digital-site references; Godly redirects to Recent Design | Compare different art directions without inheriting a single visual template |
| [Awwwards](https://www.awwwards.com/) | Curated award-site craft and storytelling | High craft and clear hierarchy; no award layout, motion, claims, or imagery reused |
| [SiteInspire](https://www.siteinspire.com/) | Curated website inspiration | Retained as a reference source; the earlier reader returned HTTP 403, so no page-specific observations are claimed |
| [Hover.dev](https://www.hover.dev/) | React/Tailwind-oriented animated interface examples | Interaction affordances only; no framework code or animation dependency introduced |
| [Uiverse Galaxy](https://github.com/uiverse-io/galaxy) | Local archive structure, licence, and HTML component specimens | Reusable component ideas may be adapted after reading the local example and translating its styles to Runtime tokens |
| [Fontshare](https://www.fontshare.com/) | Typeface exploration, including General Sans | Considered, but not added; the chosen families better fit the editorial direction |
| [Google Fonts](https://fonts.google.com/) | Bricolage Grotesque, Figtree, and Instrument Serif specimens | Existing Bricolage/Figtree retained; Instrument Serif added for limited editorial emphasis |
| [Nexgeno](https://nexgeno.in/) | Homepage information hierarchy only | Service/industry grouping and distinction between offerings, work, and proof; no visual design or copy reused |

## Uiverse MCP availability

The connected tool catalog was searched for Uiverse-specific tools; no Uiverse MCP tools were exposed in this session. The local Uiverse Galaxy clone and the global `uiverse` skill are present at `~/.copilot/uiverse-galaxy` and `~/.copilot/skills/uiverse/SKILL.md`. They are available as local references, not as a connected MCP service. No Uiverse source component was copied into the redesign.

## `frontend-inspo-mcp` compatibility review

Repository reviewed: [notsointresting/frontend-inspo-mcp](https://github.com/notsointresting/frontend-inspo-mcp).

- It is an MCP server with source/category listing, resource search, resource/code retrieval, and component/design-system prompts.
- The project README specifies Node.js 22 or newer and stdio transport. The local Node version is `v24.14.1`, so the runtime prerequisite is met.
- A stdio MCP server can be used by GitHub Copilot Agent Mode through the supported Copilot MCP configuration. The README's generic server shape needs the host's supported stdio fields when configured.
- The current global Copilot MCP configuration and VS Code user MCP configuration were inspected without exposing their values. Neither was modified; `frontend-inspo-mcp` was not installed or configured. Existing MCP settings must be preserved unless the user asks for an installation.

This is an integration feasibility result, not a claim that the server is already active. Refer to the [GitHub Copilot MCP configuration documentation](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/configuring-mcp-servers) and the project README for current setup instructions before a future install.

## Visual direction selected

**Signal-led editorial technology** combines large editorial headlines, warm neutral backgrounds, dark teal anchor surfaces, and quiet interface details. Teal connects actions to the supplied wordmark; chartreuse is reserved for small signals. The homepage's floating digital ecosystem uses original SVG/CSS geometry and service-area labels, without faces, stock images, invented client proof, or unsupported product features. Motion is limited to floating panels, responsive pointer/scroll parallax, reveals, and standard component states.

## Constraints

- The project remains HTML, CSS, and vanilla JavaScript; no React-based references or animation libraries are shipped.
- The screenshots supplied in the conversation were not present as files in the workspace; the Mindly image was treated as direction only, not reproduced.
- No external imagery was added. See [`asset-references.md`](asset-references.md) for asset provenance.
- Use only approved Runtime content and local approved client marks. The logos in the supplied PDF are not assumed to be publishable clients.
