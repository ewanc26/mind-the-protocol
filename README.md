# Mind the Protocol

An explainer for AT Protocol, built as a [Web Tile](https://webtil.es/llms.txt). It is a cartridge shelf with twelve short cartridges: origin, identity, repo, Lexicons, XRPC, the firehose, AppViews, a post's journey, labels, sign-in, moving accounts and Spaces. Each cartridge has a one-question quiz.

The tile loads nothing from the network and keeps no data. Played cartridges and quiz answers reset on reload.

## Layout

- `index.html`, `manifest.json`, `icon.svg`: the tile shell
- `styles/`: riso tokens and the shelf, screen and base styles
- `js/main.js`: entry point, routes `#/<slug>` to the shelf or a cartridge
- `js/lib/`: DOM builder, hash router, in-memory state, season
- `js/components/`: shelf, cartridge, screen, quiz, journey, reference
- `js/content/`: one file per cartridge, plus the shelf order, manual and credits

To add a cartridge, write its file in `js/content/` and list it in `js/content/index.js`.

## Run locally

ES modules need a server, so `file://` won't work:

```
python3 -m http.server 8000 --directory .
```

Then open http://localhost:8000.

## Publish

The tile folder is the repo root, so publish from a copy that holds only the tile files. Otherwise `.git`, `LICENSE` and this README get published too:

```
npx @dasl/atile@3.1.0 publish -s <copy-of-tile> --user <your-handle>
```

The published record is `at://did:plc:ofrbh253gwicbkc5nktqepol/ing.dasl.masl/3n4l5d4ha5s2m`.

## Licence

GNU Affero General Public License v3.0. See [LICENSE](LICENSE).
