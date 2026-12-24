# Assets

Every image the extension uses lives here. (The pictures in the project
README are not part of the extension: they are in `assets/readme/`, one
folder up.) Replace a file (keeping its
name) and reload the extension to change how it looks — no code changes.

## `app/` — the extension's own icon

PNG files referenced from `manifest.json` and `manifest.firefox.json`:
the π logo on a dark circle.

| File          | Size    | Shown in                               |
|---------------|---------|----------------------------------------|
| `icon16.png`  | 16×16   | Browser toolbar                        |
| `icon48.png`  | 48×48   | Extensions management page             |
| `icon128.png` | 128×128 | Installation dialog / store listing    |

`icon16.original.webp` is left over from the first placeholder icon; it is
unused, is not packaged, and is safe to delete.

## `../../assets/readme/` — pictures in the project README

`title-light.svg` and `title-dark.svg`: the name "MyConstant" drawn in a
bold monospace font, one for each colour scheme. The extension does not use them.

`popup-*.png`, `picker-*.png` and `library-*.png`: screenshots of the popup,
the quick picker on a web page and the library page, in light and dark,
taken at twice the size they are shown at. Each sits in the README beside
the text it illustrates. Retake them after the look changes
(`dist/demo-src/shots.mjs`).

`browser.jpg`: the picture at the top of the README, the popup open in a
browser window over a paper being written. The browser and the page are
drawn (it is a still from the demo video's stage); the popup is the real
one. Retake it with
`node dist/demo-src/render.mjs --hero assets/readme/browser.jpg`.

`chrome-web-store.png`: Google's own "Available in the Chrome Web Store"
badge (340 x 96), unchanged, from
https://developer.chrome.com/docs/webstore/branding. Its rules: do not
alter it, and link it to the extension's store page.

`firefox-add-ons.svg`: Mozilla's own "Get the add-on" badge, unchanged, from
https://extensionworkshop.com/documentation/publish/promoting-your-extension/.
Link it to the add-on's page on addons.mozilla.org.

The extension uses none of these, and they are not packaged.

## `icons/` — icons inside the popup and the library

SVG files, wired up at the "Icons" block near the top of `popup/popup.css`.
The library page uses `pin.svg` as well, from its own rule in
`library/library.css`.

| File           | Used for                         |
|----------------|----------------------------------|
| `settings.svg` | Settings button (top right)      |
| `sparkles.svg` | "What's new" button, beside the settings button |
| `pin.svg`      | Pin / unpin a constant (popup and library) |
| `x.svg`        | Remove one of your own constants |
| `pencil.svg`   | Edit one of your own constants   |
| `trash-2.svg`  | Opens the bin (removed constants) |

All six are unmodified icons from Lucide (https://lucide.dev, ISC
license), saved under their Lucide names.

How they are drawn: each SVG is used as a *mask*, and the colour comes
from CSS. So only the shape in the file matters — any colour inside the
SVG is ignored, and the icons follow light and dark mode automatically.

To add an icon:

1. Save the SVG here, e.g. `star.svg` (copy it from https://lucide.dev and keep its Lucide name)
2. Add a rule next to the others in `popup/popup.css`:
   `.icon-star { -webkit-mask-image: url('../assets/icons/star.svg'); mask-image: url('../assets/icons/star.svg'); }`
3. Use it in HTML: `<span class="icon icon-star"></span>`
