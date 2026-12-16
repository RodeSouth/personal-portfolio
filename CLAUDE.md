# FASCO EDITING · FILMMAKING — project rules

## Brand
- Name: **FASCO EDITING · FILMMAKING**
- Tagline: "Stories, shaped through images."
- Positioning: Filmmaker | Video Editor | Camera Operator

## Stack
- Static Astro site (`output: 'static'`). No heavy UI frameworks (React, Vue, Tailwind UI kits, etc.).
- Minimal client-side JS: plain `<script>` in `.astro` components, only where interaction requires it.
- Don't add dependencies without a stated reason.

## Content model
- Defined in `src/content.config.ts`; data lives in `src/data/*.json` (Astro `file()` loader).
- **Showreels** (`showreels`) are featured first on the page.
- **Projects** (`projects`) follow as a library ordered by the manual `order` field (1 = strongest). Always sort by `order`; never re-sort by date or title.
- Exactly 5 categories: `Commercial & Brand`, `Music Videos`, `Short-Form & Social`, `Narrative & Short Films`, `Visual Studies & Personal`.
- Category filtering only hides/shows items; it must preserve the manual order.

## Performance
- Cards show a lightweight, muted, looping, `playsinline` MP4 preview with a `poster` still as fallback.
- Full YouTube/Vimeo embeds (`embedUrl`) load only when a card is clicked — never on page load.
- Media files live in `public/media/` (`previews/`, `posters/`).

## Verify before committing
- `npx astro check` and `npm run build` must both pass.
