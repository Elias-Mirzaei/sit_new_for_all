# Elias Mirzaei — Personal Portfolio Website

A modern, animated single-page portfolio built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide React**.

Dark theme, glassmorphism accents, marquee gallery, magnetic buttons, scroll-reveal animations, and a fully responsive layout.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 12 |
| Icons | Lucide React |
| Font | Kanit (Google Fonts) |

## Quick Start

Requires **Node.js 18.17+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Project Structure

```
├── public/
│   └── images/
│       ├── decor/      # decorative floating images (moon, object, lego, group)
│       ├── marquee/    # 21 marquee strip photos (m01 … m21)
│       ├── portraits/  # hero portrait + cutout + lifestyle shots
│       ├── projects/   # 4 project preview images
│       └── svg/        # SVG glass decorations
├── src/
│   ├── app/
│   │   ├── layout.tsx      # root layout, Kanit font, metadata
│   │   ├── page.tsx        # assembles all sections
│   │   └── globals.css     # Tailwind base + custom styles
│   └── components/
│       ├── HeroSection.tsx      # full-screen hero with big name + portrait
│       ├── MarqueeSection.tsx   # infinite scrolling photo strip
│       ├── AboutSection.tsx     # about + skills
│       ├── ServicesSection.tsx  # what I do cards
│       ├── ProjectsSection.tsx  # portfolio grid with live links
│       ├── ContactButton.tsx    # reusable contact CTA
│       ├── LiveProjectButton.tsx# reusable external link button
│       ├── FadeIn.tsx           # scroll-reveal wrapper
│       ├── Magnet.tsx           # magnetic hover effect wrapper
│       └── AnimatedText.tsx     # per-character text animation
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Customization

- **Name / texts** — edit `src/components/HeroSection.tsx`, `AboutSection.tsx`, `ServicesSection.tsx`, `ProjectsSection.tsx`
- **Links (GitHub / LinkedIn / contact)** — search for `https://` in `src/components/`
- **Images** — replace files in `public/images/` (keep the same file names, or update paths in the components)
- **Colors** — tweak the palette in `src/app/globals.css` and `tailwind.config.ts`

## Deploy on Cloudflare (Workers)

The site is configured for **static export** (`output: 'export'` in `next.config.mjs`) — `npm run build` generates a static site in `out/`, which `wrangler.jsonc` serves via Workers static assets.

Repo settings on Cloudflare → **Settings → Build → Build configuration**:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

That is all — `wrangler.jsonc` (already included) points to `./out`, so after the build finishes, `wrangler deploy` uploads the static site automatically.

> **Important:** `package.json` and `wrangler.jsonc` must sit in the **root** of the Git repository, not inside a subfolder. If they are nested, Cloudflare detects no Node project and the deploy fails.

### Deploy from your machine instead (optional)

```bash
npm run deploy      # = npm run build + npx wrangler deploy
```

(requires `npx wrangler login` first)

### Local preview of the deployed site

```bash
npm run build
npm run preview     # serves out/ via wrangler dev at http://localhost:8787
```

## Deploy — other options

- **Vercel** — push the folder to a GitHub repo, import at vercel.com (zero config).
- **Any static host / cPanel** — upload the contents of `out/` after `npm run build`.
