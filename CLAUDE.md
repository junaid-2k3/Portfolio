# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Portfolio + blog for Junaid Ahmad, built with Astro 5 and Tailwind CSS v4, deployed as a static site on Netlify (https://junaid-ahmad.netlify.app). Profile content lives in `src/config.ts`; blog posts are Markdown/MDX files in `src/content/blog/`. Originally forked from RyanFitzgerald/devportfolio.

## Commands

```bash
npm install
npm run dev       # dev server at http://localhost:4321 (drafts and future-dated posts visible; search unavailable)
npm run build     # astro build, then `pagefind --site dist` to build the search index
npm run preview   # serve the built output (search works here)
npm run check     # astro check: type-checks .astro/.ts files
```

No linter, no test framework, no CI. Run `npm run check` and `npm run build` before committing.

## Architecture

### Pages and layouts

`src/layouts/BaseLayout.astro` wraps every page: SEO/OG meta, canonical URL, no-flash theme script, `js-anim` opt-in script, Header, Footer, and the single `animations.ts` import. `PostLayout.astro` wraps `BaseLayout` for blog posts (TOC, series nav, related, prev/next, Giscus; smooth scroll off).

Routes: `/` (Hero, AboutPreview, FeaturedProjects, LatestPosts, Contact), `/about` (About + Experience + Education + Certifications), `/projects`, `/blog` and `/blog/page/N`, `/blog/<slug>`, `/tags`, `/categories`, `/series` (each with `[name]` pages), `/rss.xml`.

### Content

- Profile data (name, roles, tagline, about, skills, projects, experience, education, certifications, nav, social, `blog.postsPerPage`, `giscus`) lives only in `src/config.ts`. No TypeScript interface; the type is inferred.
- Projects flagged `featured: true` appear on the home page (first 3); the rest only on `/projects`.
- Blog: `src/content.config.ts` defines the `blog` collection (frontmatter: `title`, `description`, `date`, `updated`, `draft`, `tags`, `categories`, `series`, `seriesOrder`, `cover`, `coverAlt`, `ogImage`). `src/lib/posts.ts` is the one place that filters drafts and future-dated posts (production only), sorts, and computes related/adjacent/series/taxonomy groupings. Always use `getPublishedPosts()`, never `getCollection("blog")` directly.
- Reading time comes from `src/lib/remark-reading-time.mjs` (exposed as `remarkPluginFrontmatter.minutesRead` after `render()`).
- MDX components (`Callout`, `Figure`, `YouTube`) live in `src/components/mdx/` and are passed to `<Content components=...>` in `src/pages/blog/[...slug].astro`.
- A scheduled (future-dated) post only goes live on the first build after its date; trigger a Netlify rebuild for it.

### Theming

Colors are CSS variables in `src/styles/global.css` (`--bg`, `--surface`, `--fg`, `--muted`, `--line`, `--chip`, `--accent`), exposed to Tailwind as `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, `bg-chip`, `text-accent`, etc. Dark mode is `data-theme="dark"` on `<html>`; the `dark:` variant is bound to it. Change the palette in `global.css` only; there are no per-element inline accent colors any more.

### Animations

`src/scripts/animations.ts` is the single animation entry point (Motion + anime.js + Lenis). Components stay markup-only and expose hooks as `data-*` attributes (`data-reveal`, `data-stagger-item`, `data-project-card`, `data-hero-name`, `data-timeline*`, `data-social-icon`). Every setup function must tolerate missing elements, because the script runs on every page. Lenis smooth scroll is skipped when `<body data-smooth-scroll="off">` (blog posts). The pre-animation hidden state only applies under `.js-anim`, which BaseLayout sets when JS is on and reduced motion is off.

### Search, feeds, comments

- Search: Pagefind index built post-build; `Search.astro` loads `/pagefind/pagefind-ui.js` lazily. Only post pages carry `data-pagefind-body`.
- RSS: `src/pages/rss.xml.ts`. Sitemap: `@astrojs/sitemap`. `site` is set in `astro.config.mjs`.
- Comments: Giscus renders only when all four `siteConfig.giscus` fields are filled.

## Conventions

- Tailwind v4 through `@tailwindcss/vite`; there is no `tailwind.config.*`. The typography plugin is loaded in `global.css` (`@plugin`).
- Icons are hand-inlined Tabler SVG markup. No icon package is installed; copy the SVG.
- Font is Inter Variable (`@fontsource-variable/inter`).
- Integrations are pinned to Astro 5 majors (`@astrojs/mdx@4`, `@astrojs/sitemap@3`, `@astrojs/rss@4`); the latest majors require Astro 7.
- All components are `.astro`; no React/Vue integration is configured.
