---
name: Next.js Portfolio
description: Scaffold and build a modern, dark-mode portfolio with Next.js 16+, Tailwind CSS v4, TypeScript, and motion
---

## When to use

Create a single-page developer portfolio with animated sections, dark theme, and content separated from components.

## Workflow

### 1. Scaffold project

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
npm install motion
```

This gives you Next.js 16+ with App Router, TypeScript, Tailwind CSS v4, and ESLint in `src/`.

### 2. Set up global styles

In `src/app/globals.css`:

```css
@import "tailwindcss";

@theme {
  --color-slate-950: #020617;
  --color-slate-100: #f1f5f9;
  --color-cyan-400: #22d3ee;
}

html { scroll-behavior: smooth; }
```

No `tailwind.config.ts` needed — Tailwind v4 uses `@theme` directives.

### 3. Create content data file

Create `src/data/portfolio.ts`. Export typed objects for:
- `personalInfo` — name, title, email, social links
- `skills` — array of `{ name, level, category }`
- `experience` — array of `{ company, role, duration, description }`
- `education` — array of `{ institution, degree, duration }`
- `projects` — array of `{ title, description, techStack, link? }`

All display content lives here. Components import from this file — never hardcode.

### 4. Build UI primitives

- `SectionHeading` — reusuable heading with accent underline
- `Navbar` — sticky bar with smooth-scroll anchor links to each section `id`
- `Footer` — copyright + social links
- Keep these in `src/components/ui/`

### 5. Build sections

Create each in `src/components/sections/`:

| Section | Key detail |
|---|---|
| **Hero** | Animated title + subtitle with `motion`, text-only, no image |
| **About** | Brief bio paragraph, fade-in on scroll |
| **Skills** | Grid of animated cards (`whileInView`, stagger) |
| **Experience** | Timeline-style list |
| **Education** | Card list |
| **Projects** | Card grid with hover effects |
| **Certifications** | Simple card list |
| **Contact** | Social links + email |

### 6. Add scroll animations

Use `motion` (from `"motion/react"`, not `"framer-motion"`):

```tsx
import { motion } from "motion/react"

<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
>
```

### 7. Compose in page.tsx

Import all sections and render in order. Add `id` attributes for nav linking.

### 8. Wire navigation

Navbar links use `href="#section-id"`. No router needed — smooth scrolling via CSS `scroll-behavior: smooth`.

## Key conventions

| Rule | Reason |
|---|---|
| Server components by default | Better perf, smaller bundle |
| Use `motion/react` imports | Framer Motion rebranded to `motion` |
| Content in `data/portfolio.ts` | Single source of truth, easy edits |
| No comments in production code | Keep output clean |
| Dark theme base | `bg-slate-950` / `text-slate-100` / `cyan-400` accent |

## Build verification

```bash
npm run lint    # no errors
npm run build   # succeeds (includes typecheck)
```

## Content maintenance

To update the portfolio, edit only `src/data/portfolio.ts`. Components render from there — no JSX changes needed for content updates.
