# Junaid Ahmad - Portfolio Website

A modern developer portfolio built with Astro and Tailwind CSS to showcase my projects, technical skills, education, and journey as a Computer Science student.

This website serves as my personal space on the web where I share the projects I've built, the technologies I'm learning, and my growth as a software developer. While it has been customized for my own use, the structure remains simple and reusable, making it a good starting point for anyone looking to build their own portfolio.

## Live Website

🌐 [Visit Portfolio](#)

## About This Portfolio

I'm a Computer Science student with interests in:

* Software Engineering
* Full-Stack Web Development
* Artificial Intelligence & Machine Learning
* Open Source
* Linux & Developer Tools

This portfolio highlights my academic projects, personal projects, technical skills, and achievements.

## Tech Stack

Built using:

* Astro
* Tailwind CSS
* TypeScript
* Tabler Icons

## Running Locally

Clone the repository:

```bash
git clone <your-repository-url>
cd <repository-name>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The website will be available at:

```text
http://localhost:4321
```

## Customizing For Your Own Portfolio

If you like the design, feel free to fork this repository and use it as a starting point for your own portfolio.

Most of the content can be updated from:

```text
src/config.ts
```

You can customize:

* Personal Information
* About Section
* Skills
* Projects
* Experience
* Education
* Social Links
* Theme Colors

Make it your own and adapt it to your needs.

## Project Structure

```text
src/
├── components/
├── pages/
├── styles/
├── config.ts
└── assets/
```

## Deployment

This project can be deployed on:

* Vercel
* Netlify
* GitHub Pages
* Cloudflare Pages
* Render

## Acknowledgements

A special thanks to Ryan Fitzgerald for creating the original DevPortfolio template that served as the foundation for this website.

If you're looking for a clean and well-designed portfolio starter, I highly recommend checking out his work.

GitHub: https://github.com/RyanFitzgerald/devportfolio

Thank you, Ryan, for sharing your work with the developer community.


## Writing blog posts

Create a Markdown or MDX file in `src/content/blog/`; the file name becomes the URL (`my-post.md` -> `/blog/my-post/`).

```md
---
title: "Post title"
description: "One-line summary used in lists and SEO."
date: 2026-11-04
tags: ["ai", "rag"]
categories: ["Projects"]
series: "Series name"      # optional
seriesOrder: 1             # optional
draft: false               # true hides it from production builds
cover: ./cover.jpg         # optional, relative to the post
coverAlt: "Describe the image"
---
```

- `draft: true` and future dates are visible in `npm run dev` but excluded from production builds. A future-dated post appears on the first build after its date.
- In `.mdx` files you can use `Callout`, `Figure` and `YouTube` (import from `src/components/mdx/`).
- Search only works on `npm run build && npm run preview`, because the Pagefind index is built after the Astro build.
- For comments, enable GitHub Discussions on the repo, get the IDs from https://giscus.app and fill in `giscus` in `src/config.ts`.
