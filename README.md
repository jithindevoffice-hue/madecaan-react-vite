# Madecaan React + Vite Website

A responsive single-page website created for Madecaan Food Ingredients, using the provided brochure content and a visual structure inspired by the supplied reference screenshot.

## Tech stack

- React
- Vite
- CSS (responsive, no UI framework)
- GitHub Actions
- Cloudflare Pages / Wrangler

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages using GitHub Actions

The workflow is at `.github/workflows/deploy.yml` and runs whenever code is pushed to `main`.

Add these GitHub repository secrets:

- `CLOUDFLARE_API_TOKEN` — a Cloudflare API token with Cloudflare Pages edit permissions
- `CLOUDFLARE_ACCOUNT_ID` — the Cloudflare account ID

The default Pages project name is `madecaan-website`. Change `PROJECT_NAME` in the workflow when another project name is required.

## Cloudflare build settings (manual alternative)

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: `20`

## Content and images

The copy and locally bundled visual assets were adapted from the supplied Madecaan brochure. Contact form submission currently uses the visitor's email client (`mailto:`); replace it with a form service or API endpoint when server-side lead capture is required.
