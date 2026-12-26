# Adding a new build entry

Every printed build on Jorbuild is driven by a single Markdown file in `src/content/projects/` and its photos in `src/assets/projects/<slug>/`. Only entries with at least one image in `images:` appear on the site or get a `/projects/<slug>` page.

## 1. Prepare and place photos

Astro's built-in image optimizer converts local `.jpg`, `.png`, and `.webp` files into responsive WebP variants at build time. It does **not** decode `.heic` directly, so convert iPhone `.HEIC` photos first:

```bash
mkdir -p src/assets/projects/<slug>

# Convert and resize a macOS HEIC photo to a 2000px web-ready JPEG
sips -s format jpeg -s formatOptions 88 -Z 2000 path/to/IMG_1234.HEIC \
  --out src/assets/projects/<slug>/<slug>-main.jpg
```

If a photo needs to be rotated 90° clockwise (stripping EXIF orientation reliably):

```bash
ffmpeg -y -i input.jpg -vf "transpose=1" -frames:v 1 -update 1 -q:v 2 output.jpg
```

Tips:

- Name files descriptively (`<slug>-finished.jpg`, `<slug>-detail.jpg`, `<slug>-pause.jpg`).
- Square (`1:1`) bench photos frame best on both the catalog grid and the detail gallery.
- For demo videos, upload to **YouTube / YouTube Shorts** instead of committing `.mp4` files so Vercel bandwidth stays near zero.

## 2. Create the Markdown entry

Create `src/content/projects/<slug>.md` using this template:

```markdown
---
title: Your build title in sentence case
shortTitle: Short title
summary: One-line summary without a trailing period
category: Kitchen & cooking
series: Optional collection name
version: v1
order: 10
date: 2026-12-26
specs:
  dimensions: 100.0 × 50.0 × 6.0 mm
  weight: ~20 g PETG
  colors: 2 colors (Black, Avocado Green)
  swaps: 3 AMS swaps
  material: Black PETG Basic + Avocado Green PETG Matte
  hardware: None
  supports: None (0% overhangs)
  cad: Build123d / OpenCASCADE
filaments:
  - black
  - avocado
sourceUrl: https://github.com/owner/repo/tree/main/your-build
# sourceLabel: Optional custom display text for the source link
images:
  - src: ../../assets/projects/<slug>/<slug>-main.jpg
    alt: Descriptive alt text for accessibility
    caption: Short caption shown under the gallery without a trailing period
# video:
#   url: https://www.youtube.com/shorts/YOUR_VIDEO_ID
#   caption: Short video caption without a trailing period
---

## Mechanical design

Short paragraph explaining the design, tolerances, or mechanism.

- **Key feature:** Concise engineering detail with `inline measurements`.

## Print notes

- **First layer:** Slicer notes, wall count, infill, or pause layers.
```

### Frontmatter notes

- **`order`**: Controls display order on the homepage (lowest number first; ties break by newest `date`). The first build (`index === 0`) automatically renders as the wide featured split card at the top of the catalog.
- **`category`**: Any string — category filter buttons on the homepage are derived automatically from the published entries.
- **`series`**: Optional. Omit it for standalone prints that do not belong to a named collection.
- **`sourceUrl`**: Optional. Links the build directly to its own CAD / `.3MF` repository (each build can point to a different repo, or omit `sourceUrl` if private).
- **`video.url`**: Supports YouTube Shorts (`/shorts/<id>`), standard watch URLs (`?v=<id>`), `youtu.be/<id>`, and `/embed/<id>`. The iframe loads lazily only when the **Video** tab is clicked.
- **Weight format**: Keep `specs.weight` concise (e.g. `~22 g PETG`) so card footers stay aligned on a single line.

## 3. Adding a new filament color (optional)

Supported filament keys live in a single place: `src/lib/filaments.ts`. To add a new spool (for example `terracotta` or `cobalt`):

1. Add the key to `FILAMENT_KEYS` and its label + swatch/ring hex colors to `FILAMENT_META` in `src/lib/filaments.ts`.
2. Use the new key in any project's `filaments:` list — the Zod schema in `src/content.config.ts` picks it up automatically.

## 4. Verify before pushing

Run the full check suite locally (identical to GitHub Actions CI):

```bash
pnpm fmt
pnpm verify
```

`tests/content.test.ts` automatically verifies that every Markdown entry has at least one image and that every referenced image file exists on disk.
