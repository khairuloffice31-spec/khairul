# AGENTS.md — Portfolio (Md Khairul Alam)

## Project context

- **Subject**: Md Khairul Alam — Junior Network Engineer at **Race Online Limited**, studying at **Northern University Bangladesh**
- **Purpose**: Personal portfolio showcasing networking skills, experience, education, and projects
- **Design**: Dark mode (`bg-slate-950` / `text-slate-100` / `cyan-400` accent), minimal, text-only hero (no profile image)

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16+ (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Animation | `motion` (Framer Motion rebrand, package: `motion`) |
| Font | Geist (Next.js built-in) |

## Architecture

- **Single-page app**: All sections composed in `src/app/page.tsx`
- **Content separation**: All personal data (skills, experience, projects, education) lives in `src/data/portfolio.ts` — components import from there, never hardcode content
- **Sections** live in `src/components/sections/`, reusable UI in `src/components/ui/`

## Commands

```bash
npm run dev       # local dev server
npm run build     # production build
npm run lint      # lint check
```

Build order: `lint` → `build` (no separate typecheck step — Next.js includes it in `build`)

## Conventions

- All components are **server components by default** — only add `"use client"` to section components that use `motion` animations
- Tailwind v4: use `@import "tailwindcss"` in `globals.css` (no `tailwind.config.ts` needed)
- Framer Motion via `motion` package: import from `"motion/react"` (not `"framer-motion"`)
- Section imports follow order in `page.tsx`: Navbar → Hero → About → Skills → Experience → Education → Projects → Certifications → Contact → Footer
- Scroll-triggered animations: fade-up with `whileInView`, `viewport={{ once: true }}`
- No comments in production code

## Data structure

`src/data/portfolio.ts` exports typed objects for all mutable content — edit data there, not in components.

## Navigation

Single navbar with smooth-scroll anchor links to each `id`-labeled section.
