# luzhe.com

English-language China hiking guide and outdoor gear publication by **路者 / luzhe**.

## Local build

```bash
npm install
npm run build
```

The build script reads the Wave 1 drafts in `docs/wave1-drafts.md` and generates the static site in the repository root.

For local preview:

```powershell
$env:BASE_PATH = "/"
$env:SITE_URL = "http://localhost:4173"
npm run build
```

Default production build:

```powershell
npm run build
```

This uses `SITE_URL=https://www.luzhe.com` and a root base path (`/`).

## Image hosting (Cloudflare R2)

Route and header photographs live in `r2-images/` and are referenced in production as:

```text
https://img.luzhe.com/<key>
```

For local preview without R2:

```powershell
$env:IMAGE_BASE = "/r2-images"
npm run build
npm run preview
```

To upload the processed images to R2, set `R2_ENDPOINT`, `R2_BUCKET`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY`, then run:

```powershell
py -3 scripts/upload-r2.py
```

See `docs/IMAGE-CREDITS.md` for photographers, source pages, and licenses.

## Content workflow

- Planning and fact-check records: `docs/`
- English route drafts: `docs/wave1-drafts.md`
- SEO briefs: `docs/wave1-briefs.md`
- Official-source verification: `docs/wave1-verification.md`

Before publishing updates that change prices, reservations, or seasonal closures, update the verification date in the draft and rebuild.
