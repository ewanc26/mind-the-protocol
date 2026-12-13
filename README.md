# Mind the Protocol

An explainer for AT Protocol, built as a [Web Tile](https://webtil.es/llms.txt). It's a cartridge shelf with twelve short cartridges: origin, identity, repo, Lexicons, XRPC, the firehose, AppViews, a post's journey, labels, sign-in, moving accounts and Spaces. Each cartridge has a one-question quiz.

The tile loads nothing from the network and keeps no data. Played cartridges and quiz answers reset on reload.

The published tile is at `at://did:plc:ofrbh253gwicbkc5nktqepol/ing.dasl.masl/3n4l5d4ha5s2m`.

## What's in the repo

- `index.html`, `manifest.json`, `icon.svg`: the tile's shell
- `styles/`: colours, type and layout
- `js/main.js`: the entry point, which routes `#/<slug>` to the shelf or a cartridge
- `js/lib/`: small helpers for building elements, routing, in-memory state and the season
- `js/components/`: the shelf, cartridge, screen, quiz, journey and reference
- `js/content/`: one file per cartridge, plus the shelf order, manual and credits
- `AGENTS.md`: guidance for AI coding agents

## Rules for changes

- Each file has one job. Split a file before it becomes hard to read.
- Content is plain data. Rendering goes in components, and shared helpers go in `lib`.
- To add a cartridge, write its file in `js/content/` and list it in `js/content/index.js`.
- The tile may not make network requests, use storage, open windows or use `innerHTML`.
- Respect reduced-motion settings, and keep the layout working at 320px wide.
- Check facts against their sources, and mark anything from a secondary source.
- Publishing writes a public record to an AT Protocol account. Only do it with explicit approval.

## Run it locally

The tile uses ES modules, so it needs a web server. Opening the file directly won't work:

```
python3 -m http.server 8000 --directory .
```

Then open http://localhost:8000.

## Publish it

The tile folder is the repo root, so publish from a copy that holds only the tile files. Otherwise `.git`, `LICENSE`, `README.md` and `AGENTS.md` get published too:

```
npx @dasl/atile@3.1.0 publish -s <copy-of-tile> --user <your-handle>
```

## Licence

GNU Affero General Public License v3.0. See [LICENSE](LICENSE).
