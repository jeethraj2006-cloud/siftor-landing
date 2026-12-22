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

## Cloudflare deployment

Every push to `main` in `jeethraj2006-cloud/siftor-landing` triggers the [Deploy Siftor workflow](.github/workflows/deploy.yml), including documentation-only changes. The Cloudflare Worker `siftor-landing` serves [siftor.icronic.dev](https://siftor.icronic.dev).

GitHub Actions runs `npm ci` and `npm run build` on Node.js 22. Wrangler uploads `dist/` as static assets and sends 100% of production traffic to the new Worker version. The workflow then compares every live file byte for byte with the build output.

### One-time setup

1. Configure `siftor.icronic.dev` as a custom domain on the `siftor-landing` Worker. Keep the `site` URL in [astro.config.mjs](astro.config.mjs) aligned with that domain.
2. In Cloudflare, create an account API token with the **Individual Workers Editor** role scoped to **Specified Workers** → **siftor-landing**. The workflow already specifies the Cloudflare account ID.
3. Save the token as the GitHub Actions repository secret `CLOUDFLARE_API_TOKEN`. To set or rotate it from the repository directory, run `gh secret set CLOUDFLARE_API_TOKEN` and paste the token at the prompt.

### Verify or rerun a deployment

Open [Deploy Siftor runs](https://github.com/jeethraj2006-cloud/siftor-landing/actions/workflows/deploy.yml) and select the run for your commit. Check that **Publish Worker assets** reports a new version deployed at 100% and **Verify published files** passes. If the token is missing, the workflow warns and skips publishing. Verification can still pass when the live files already match.

To redeploy without a new commit, select **Run workflow** on `main` or run `gh workflow run deploy.yml --ref main`.

## Routes

- `/` — Landing page with interactive swipe card preview, 3-step Android APK install guide, and feature overview.
- `/privacy` — Plain-English privacy policy and Google API Services User Data Policy Limited Use Disclosure.
