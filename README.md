# YB. DIGITAL — Yassin Boukassoula Portfolio

Personal portfolio website for **Yassin Boukassoula** (`YB. DIGITAL`), an independent web developer based in Tunisia.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for fast bundling & local development
- **Tailwind CSS v4** for styling
- **Motion** (`motion/react`) for restrained, accessible UI transitions
- **Lucide React** for UI iconography

## Installation & Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the development server on port `3000`:

```bash
npm run dev
```

3. Type-check and verify lint:

```bash
npm run lint
```

## Customization Guide

All brand copy, contact links, skills, services, and portfolio items are separated into two structured configuration files so you can update content without touching component JSX:

### 1. Brand, Contact & Skills (`src/config/siteConfig.ts`)

- Update `siteConfig.contact` to edit email, WhatsApp (`+216 29 004 981`), or Facebook links.
- Edit `siteConfig.skills` to add, remove, or reorder skills displayed in the **About** section.
- Edit `siteConfig.services`, `siteConfig.process`, `siteConfig.principles`, or `siteConfig.technologies`.

### 2. Portfolio & Concept Projects (`src/data/projects.ts`)

- The `projectsData` array stores all portfolio projects (`MAISON STUDIO`, `ATELIER CAFÉ`, `FORMA DIGITAL`, `ÉLÉGANCE`).
- To replace a **CONCEPT PROJECT** with a live client project, update the project entry's `statusLabel` to `'CLIENT PROJECT'`, update `statusNote`, `heroImage`, and case study sections.

## Production Build & Deployment

Build the static production bundle into `dist/`:

```bash
npm run build
```

You can preview the production build locally with:

```bash
npm run preview
```

Deploy the generated `dist/` folder to any static hosting provider (Vercel, Netlify, Cloudflare Pages, or GitHub Pages).
