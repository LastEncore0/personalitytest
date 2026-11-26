# Wu Chinese Grammar Atlas — Deployable Trilingual Bundle (`zh-Hant` / `en` / `ja`)

## Package Structure
- `HYDROGEN-DEPLOY-PROMPT.md`: Ready-to-paste execution prompt for Hydrogen / coding agent targeting `E:\Documents\ChatGPT\map\`.
- `content/zh-Hant/`: Traditional Chinese deployable `index.html`, clean `article.md`, and `meta.json` (with `Article` + `FAQPage` JSON-LD).
- `content/en/`: English deployable `index.html`, `article.md`, and `meta.json` (cleanly localized to pass `verify-localization.mjs` with zero stray CJK blocks).
- `content/ja/`: Japanese deployable `index.html`, `article.md`, and `meta.json` (idiomatic academic Japanese linguistic terminology).
- `assets/fig-01..04-{zh,en,ja}.svg`: 12 typo-free, responsive vector SVG diagrams matching Zero Studio's warm editorial palette.
- `assets/generated-png-zh/`: Original 4 AI-illustrated Traditional Chinese PNG diagrams as optional raster backups.

## Suggested URL Mapping (align with `poverty-of-historiography` in repo)
- `zh-Hant`: `https://zerostudio.cc/essays/wu-chinese-grammar-atlas/`
- `en`: `https://zerostudio.cc/en/essays/wu-chinese-grammar-atlas/`
- `ja`: `https://zerostudio.cc/ja/essays/wu-chinese-grammar-atlas/`
