# AGENTS.md

Guidance for AI coding agents working in **mind-the-protocol**.

## Project overview

An AT Protocol explainer built as a Web Tile: a cartridge shelf of twelve short cartridges, each with a quiz. Plain HTML, CSS and ES modules. No build step, no dependencies, no network calls, no storage.

- Language: vanilla JavaScript (ES modules), HTML, CSS
- Default branch: main
- Published tile: `at://did:plc:ofrbh253gwicbkc5nktqepol/ing.dasl.masl/3n4l5d4ha5s2m`

## Working rules

- Read `README.md`, `manifest.json` and the nearby files before editing.
- Preserve the existing structure, naming and formatting.
- One responsibility per file. Split a file before it stops being readable; prefer a new small module to a catch-all file.
- Content lives in `js/content/` and is pure data with no DOM access at import time. Rendering lives in `js/components/`. Shared helpers live in `js/lib/`.
- Add a cartridge by writing its file in `js/content/` and listing it in `js/content/index.js`.
- Keep the tile within Web Tile rules: no network requests, no `localStorage`, `sessionStorage`, `indexedDB` or cookies, no `window.open`, no `target="_blank"`, no `innerHTML`. Hash routes only, with `#/<slug>`. Every import needs its `.js` extension and exact case.
- Respect `prefers-reduced-motion`. Layouts must work at 320px wide.
- Keep facts accurate and hedge anything that rests on secondary sources.
- Never claim a check you did not run. Static checks are the import, forbidden-API and content-cap checks; the browser checks use headless Chrome.
- Publishing writes a public record to an AT Protocol account. Do not publish without explicit approval from the user.
- Publish only from a copy that holds the tile files alone. The repo root also holds `.git`, `LICENSE`, `README.md` and `AGENTS.md`.
- Use feature branches and pull requests for changes to `main`.
- Treat credentials, app passwords and deployment configuration as sensitive. Never paste them into code, commits or chat.

## Recent history

Initial tile: twelve cartridges, split into scoped commits.

<!-- allowed-agents -->
## Allowed agents

Only **Claude** (Anthropic) and **Mistral** (Mistral AI) may be used as coding agents in this repository.

- Agent-assisted commits must credit only one of those agents:
  - `Co-Authored-By: Claude <noreply@anthropic.com>`
  - `Co-Authored-By: Mistral Vibe <vibe@mistral.ai>`
- Allowed agent footers are `🤖 Generated with [Claude Code](https://claude.com/claude-code)` and `🤖 Generated with [Mistral Vibe](https://mistral.ai)`.
- Do not add `Co-Authored-By:` trailers, `Generated with` footers, author names, or committer identities for any other agent or AI tool.
- Do not credit another agent in commit metadata.
