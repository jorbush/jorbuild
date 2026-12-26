# jorbuild

3D printing and parametric CAD build log built with **Astro**, **Tailwind CSS v4**, **Astro View Transitions**, **Vitest**, **Oxlint**, and **Oxfmt**.

## Commands

```bash
pnpm dev        # Start local dev server
pnpm build      # Build static site into dist/
pnpm preview    # Preview production build locally
pnpm test       # Run Vitest unit & content tests
pnpm test:watch # Run Vitest in watch mode
pnpm check      # Astro + TypeScript diagnostics
pnpm lint       # Lint JS/TS and Astro frontmatter/scripts with Oxlint
pnpm fmt        # Format project files (including .astro + Tailwind classes) with Oxfmt
pnpm fmt:check  # Check formatting without writing
pnpm verify     # Run test, check, lint, fmt:check, and build
```

## Documentation

- [Adding a new build entry](./docs/adding-projects.md) — photo conversion, Markdown frontmatter template, YouTube Shorts demos, and adding new filament colors.
- [Architecture](./docs/architecture.md) — directory layout, module boundaries, component composition, media strategy, and design tokens.

## CI workflows

Each check runs in its own GitHub Actions workflow under `.github/workflows/`:

- `test.yml` — Vitest unit & content integrity tests
- `lint.yml` — Oxlint checks
- `fmt.yml` — Oxfmt formatting check
- `check.yml` — `astro check` type diagnostics
- `build.yml` — Static production build verification
