# luzhe.com

English-language China hiking guide and outdoor gear publication by **路者 / luzhe**.

## Local build

```bash
npm install
npm run build
```

The build script reads the Wave 1 drafts in `docs/wave1-drafts.md` and generates the static site in the repository root.

For local preview without the GitHub Pages base path:

```powershell
$env:BASE_PATH = ""
$env:SITE_URL = "http://localhost:4173"
npm run build
```

Default production build:

```powershell
npm run build
```

This uses `SITE_URL=https://jumpfrog.github.io/luzhe.com` and `BASE_PATH=/luzhe.com`.

## Content workflow

- Planning and fact-check records: `docs/`
- English route drafts: `docs/wave1-drafts.md`
- SEO briefs: `docs/wave1-briefs.md`
- Official-source verification: `docs/wave1-verification.md`

Before publishing updates that change prices, reservations, or seasonal closures, update the verification date in the draft and rebuild.
