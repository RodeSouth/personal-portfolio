# Deployment Guide — Mason Fasco Portfolio

## Framework & Software Versions
- **Framework:** Astro (static site generation, `output: "static"`).
- **Runtime / Tooling:** Node.js and npm (align with the versions used in `package.json` / lockfile; verify exact Node LTS version in CI/Plesk before building).
- **Type checking:** `astro check` (`npx astro check`).

## Install, Build & Output
- Install dependencies: `npm ci` (or `npm install` if no lockfile workflow is used).
- Verify types/diagnostics: `npx astro check`
- Build static bundle: `npm run build`
- **Output folder:** `dist/` (contains `index.html`, `_astro/`, and `media/`).

## Backend, Database & External Services
- **Backend / Database:** None. This is a static Astro build.
- **External Services:**
  - Embedded video playback via **Vimeo** (in the `<dialog>` player).
  - Media assets (poster `.jpg` files and preview `.mp4` files) are currently bundled under `public/media/` -> `dist/media/`.

## Configuration Names (Placeholders Only)
- No required runtime environment variables, passwords, or API keys are currently committed in the repository.
- If build/deploy automation introduces variables later, document names only (e.g., `SITE_URL=https://masonfasco.com`, `PUBLIC_CONTACT_ENDPOINT=`) without values.

## Contact Form Behavior
- There is no interactive `<form>` or backend submission handler; the site uses a static `mailto:` link in `src/components/Contact.astro` (currently placeholder `hello@example.com`), so no submissions are stored or processed by the server.

## Local-Only / Demonstration Data
- Portfolio items, categories, and showreel entries are driven by local JSON/content files (`src/data/projects.json`, `src/data/showreels.json`, `src/content.config.ts`, `src/lib/content.ts`).
- Preview videos and poster images are local files under `public/media/` rather than a CMS or CDN.
- `src/components/Contact.astro` currently contains placeholder contact/social links (`hello@example.com` and generic social URLs) to be replaced with `contact@masonfasco.com` and final profile URLs before launch.