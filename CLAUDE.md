# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site for Junaid Ahmad, built with Astro 5 and Tailwind CSS v4. It is a single static page whose entire content lives in one config file. Originally forked from RyanFitzgerald/devportfolio and customized.

## Commands

```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static build to dist/
npm run preview   # serve the built output
```

No linter, no test framework, no CI. `npm run build` is the only correctness gate (it type-checks `.astro` files and the config).

## Architecture

### Content lives only in `src/config.ts`

Every component imports `siteConfig` directly — there are no props passed between components and no content in markup. Editing copy, projects, jobs, education, or certifications means editing `src/config.ts` and nothing else.

`siteConfig` shape: `name`, `title`, `description`, `accentColor`, `social` (`email`/`linkedin`/`twitter`/`github`, each optional), `aboutMe`, `skills[]`, `projects[]` (`name`, `description`, `skills[]`, optional `link`), `experience[]` (`company`, `title`, `dateRange`, `bullets[]`), `education[]` (`school`, `degree`, `dateRange`, `achievements[]`), `certifications[]` (`name`, `issuer`, `date`).

There is no TypeScript interface on `siteConfig`; its type is inferred. Adding a field is just adding a key, but the component reading it must also handle it being absent.

### Self-hiding sections

Each section component computes a `has<Section>` guard at the top of its frontmatter (`siteConfig.x && siteConfig.x.length > 0`) and renders nothing when false. `Header.astro` and `Footer.astro` recompute the same guards independently to decide which nav anchors to show. Adding or removing a section therefore touches three files: the component, `Header.astro`, and `Footer.astro` — plus `src/pages/index.astro` for placement in the page order.

### Accent color

`accentColor` is applied through inline `style` attributes on individual elements (a template literal setting `background-color`), not through a global CSS variable. Some interactive elements instead set a `--accent-color` custom property inline and consume it via arbitrary-value Tailwind classes for hover states. Match whichever pattern the neighbouring markup uses; there is no single theming layer to change.

### Scroll reveal

`src/pages/index.astro` holds a client `<script>` with an `IntersectionObserver` that watches every `[data-reveal]` element and adds `.revealed` once it enters the viewport (then unobserves). The transition itself is defined in `src/styles/global.css`. Any new animated block needs the bare `data-reveal` attribute; stagger is done with an inline `transition-delay` computed from the map index (see `Projects.astro`).

`Header.astro` has its own inline script that toggles a scrolled state past `scrollY > 100`. The header is desktop-only (`hidden md:block`).

## Conventions

- Tailwind v4 through `@tailwindcss/vite`; there is no `tailwind.config.*`. Global styles and the `@import "tailwindcss"` live in `src/styles/global.css`, imported once from `index.astro`.
- Icons are hand-inlined Tabler SVG markup. No icon package is installed — copy the SVG rather than adding a dependency.
- IBM Plex Mono is loaded from Google Fonts in `index.astro` and set on `body` in `global.css`. Keep the monospace aesthetic.
- All components are `.astro`; no React/Vue integration is configured.
