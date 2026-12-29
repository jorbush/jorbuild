# Architecture

Jorbuild is a static Astro site designed as a fast, low-maintenance 3D printing and parametric CAD build log.

## Stack

- **Framework:** Astro 7 (static site generation + Content Collections + View Transitions via `<ClientRouter />`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS-first design tokens in `src/styles/global.css`
- **Testing:** Vitest (`tests/*.test.ts`)
- **Linting & Formatting:** Oxlint + Oxfmt (including native `.astro` formatting, import sorting, and Tailwind class sorting) + `astro check`

## Directory layout

```text
.
├── .github/workflows/       # Separate CI jobs (test, lint, fmt, check, build)
├── docs/                    # Authoring & architecture guides
├── public/                  # Static files copied verbatim (favicon.svg)
├── src/
│   ├── assets/projects/     # Per-build source JPEGs optimized to WebP by Astro
│   ├── components/          # Small, focused Astro UI components
│   ├── content/projects/    # One Markdown file per published build
│   ├── content.config.ts    # Content Collection glob loader + Zod schema
│   ├── layouts/             # BaseLayout.astro (HTML shell, fonts, ClientRouter)
│   ├── lib/                 # Pure TS helpers (unit-tested) + collection query
│   ├── pages/               # File-based routes (/, /projects/[slug])
│   └── styles/global.css    # Tailwind v4 @theme tokens & markdown prose rules
└── tests/                   # Vitest unit & content-integrity test suites
```

## Module boundaries (`src/lib/`)

Pure domain logic is separated from Astro's `astro:content` virtual module so helper functions can be unit-tested directly in Node without mocking Astro's runtime:

- `src/lib/filaments.ts` — Single source of truth for filament keys (`FILAMENT_KEYS`), swatch metadata (`FILAMENT_META`), and the desk filament list (`SETUP_FILAMENTS`).
- `src/lib/media.ts` — YouTube ID/embed URL parsing (`getYouTubeId`, `getYouTubeEmbedUrl`) and media count formatting (`formatMediaLabel`).
- `src/lib/source-url.ts` — Formats per-project repository URLs into concise human-readable labels (`getSourceLabel`).
- `src/lib/project-utils.ts` — Pure filtering (`filterPublishedProjects`), sorting (`sortProjects`), category derivation (`extractCategories`), and adjacent-build calculation (`getAdjacentProjects`).
- `src/lib/projects.ts` — Thin Astro collection loader that fetches `getCollection('projects')` and delegates to `project-utils.ts`.

## Page & component composition

### Homepage (`src/pages/index.astro`)

- Renders the intro header, `CategoryFilter.astro`, the build grid (`ProjectCard.astro`), and `SetupSection.astro` (with a custom Bambu Lab A1 + AMS Lite technical illustration).
- The first build (`index === 0`) is rendered with `featured={true}` as a full-width 12-column split card above the 3-column grid.
- Category filtering runs client-side with `document.startViewTransition` when supported and binds cleanly on `astro:page-load`.

### Build detail (`src/pages/projects/[slug].astro`)

- Static paths are generated strictly from `getPublishedProjects()` (`images.length > 0`).
- Named View Transitions (`transition:name="project-image-<id>"` and `project-title-<id>`) morph the clicked card photo and heading into the detail view.
- Composes `MediaGallery.astro`, `ProjectSpecsCard.astro`, rendered Markdown build notes, and `AdjacentProjectsNav.astro`.

## Media & bandwidth strategy

- **Images:** Stored as resized JPEGs in `src/assets/projects/<slug>/` and compiled by Astro `<Image />` into responsive `.webp` variants in `dist/_astro/`.
- **Videos:** Hosted externally (YouTube / YouTube Shorts) and rendered inside `MediaGallery.astro` using a lazy-loaded `youtube-nocookie.com/embed/<id>` iframe that only sets `src` when the **Video** tab is selected (and clears `src` when switching away), keeping repository size and Vercel transfer usage minimal.

## Design tokens & visual conventions

Defined in `src/styles/global.css`:

- **Palette:** Warm workbench light ramp (`--color-paper`, `--color-surface`, `--color-paper-alt`), 8% warm hairlines (`--color-line`), three text roles (`--color-ink`, `--color-ink-secondary`, `--color-ink-muted`), and one restrained accent (`--color-avocado`).
- **Typography:** `Instrument Sans` (interface & display) paired with `JetBrains Mono` (tabular caliper/spec figures).
- **Motion:** Single ease-out curve (`cubic-bezier(0.22, 1, 0.36, 1)`) shared across micro-interactions and Astro View Transitions.

## CI & verification

All checks are split into independent GitHub Actions workflows under `.github/workflows/` (`test.yml`, `lint.yml`, `fmt.yml`, `check.yml`, `build.yml`) and mirrored locally via `pnpm verify`.
