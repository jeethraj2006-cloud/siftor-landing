# Siftor Landing Page

Standalone static [Astro](https://astro.build) marketing & privacy site for **Siftor**, configured for `https://siftor.icronic.dev`.

## Local Development

```bash
npm install
npm run dev
```

Build the static production bundle to `dist/`:

```bash
npm run build
```

## 1-Line Deploy

- **Vercel:** `npx vercel --prod`
- **Netlify:** `npx netlify-cli deploy --prod --dir=dist`
- **GitHub Pages:** Push to `main` and enable Pages from `dist/` (or connect the repo in Vercel/Netlify with build command `npm run build` and output directory `dist`).

## Custom Domain

Point `siftor.icronic.dev` to your host (Vercel / Netlify / GitHub Pages). `astro.config.mjs` is pre-configured with `site: 'https://siftor.icronic.dev'`.

## Routes

- `/` — Landing page with interactive swipe card preview, 3-step Android APK install guide, and feature overview.
- `/privacy` — Plain-English privacy policy and Google API Services User Data Policy Limited Use Disclosure.
