# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build (Cloudflare Workers)
npm run preview      # Preview production build locally
npm run check        # Type-check with svelte-check
npm run check:watch  # Type-check in watch mode
```

No test runner is configured.

## Architecture

This is a personal portfolio site built with **SvelteKit 2 + Svelte 5**, deployed to **Cloudflare Workers** via `@sveltejs/adapter-cloudflare`.

### Routing

- `src/routes/+layout.svelte` — Root layout: initializes cursor, theme, and WebGL canvas on mount; wraps all pages with Header/Footer and a `fadeBlur` page transition
- `src/routes/+page.svelte` — Homepage: hero, projects section (`id="projects"`), contact CTA
- `src/routes/about/+page.svelte` — About page

### Data

- `src/lib/data/projects.ts` — Exports a typed `Project[]` array (`name`, `description`, `year`, `url`, `urlLabel`, `image`). Images are served from `static/images/projects/`. This is the only file to edit when adding or updating projects.

### Core Utilities (`src/lib/utils/`)

- **`cursor.ts`** — Replaces the native cursor with an animated circle. Elements with `.target` class trigger expansion and GSAP-driven text displacement. Also intercepts anchor clicks for SvelteKit navigation. **Do not add `.target` to large elements like cards** — use the spotlight action instead.
- **`spotlight.ts`** — Svelte action (`use:spotlight`) for project cards. Tracks cursor position within the element and sets `--sx`/`--sy` CSS custom properties, which drive a radial gradient glow in `.project-card .spotlight`.
- **`theme.ts`** — Light/dark toggle persisted in `localStorage`. Updates CSS custom properties and the WebGL canvas color on change.
- **`lightRayCanvas.ts`** — Full-viewport WebGL canvas (fixed, `z-index: -1`) rendering animated light rays using custom shaders from `src/lib/shaders/`. Colors adapt to the active theme. Card backgrounds use partial opacity so the rays bleed through.

### Styling

- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (no `tailwind.config.js` — all configuration lives in `src/app.css` inside `@theme {}`)
- Dark variant is toggled via a `.dark` class on the root element (`@variant dark (.dark &)`)
- Page container: `max-w-7xl mx-auto px-6 md:px-8`

**Color palette** (Tailwind token → hex):

| Token | Hex | Role |
|---|---|---|
| `darkInk` | `#0B0C10` | Dark mode background |
| `darkSlate` | `#E0E0E0` | Dark mode text |
| `lightInk` | `#FAFAFA` | Light mode background |
| `lightSlate` | `#1A1A1A` | Light mode text |
| `highlight` | `#BB5500` | Accent / hover color (orange-brown, ~6.8:1 on light bg) |
| `shine` | `#F5A623` | Animated gradient / dark-mode accent (amber) |
| `focus` | `#22D3EE` | Focus ring / cyan |

**Typography:**
- `font-ui` — Inter → Roboto → Helvetica (body/UI text)
- `font-grotesk` — Space Grotesk → SF Pro Display → system sans (headings/display)
- `--tracking-hero: -0.01em` — tighter letter-spacing for hero headings

**Utility classes:**
- `.target` — marks interactive elements for cursor hover behavior (buttons, links — not cards)
- `.shiny` — animated gradient sweep across text (base color → `shine` amber → base), driven by GSAP
- `.synthetic-hover` / `.is-hovered` — programmatic hover state used by the cursor system instead of `:hover`
- `.project-card` — defined in `app.css`; sets spotlight CSS vars, semi-transparent body-color background (`rgba(250,250,250,0.82)` / `rgba(11,12,16,0.65)`), and the `.spotlight` child glow

**Contrast conventions:**
- Section labels: `text-highlight dark:text-shine` (not `text-shine` alone — amber is low contrast on light backgrounds)
- Body text in cards: `/80` opacity
- Secondary text (year, links): `/60` opacity
- Primary text: full opacity

### Animation

GSAP v3 handles cursor movement, hover text displacement, and the `.shiny` gradient ping-pong. All animations check `prefers-reduced-motion` before running.

### Project cards

The homepage renders two layouts based on `projects.length`:
- **1 project** — full-width landscape card (`flex-col sm:flex-row`, image takes `sm:w-2/5`)
- **2+ projects** — responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`); cards use `h-full` + `flex-1` content area so rows align

Cards use CSS `:hover` and Tailwind `group-hover:` (not `synthetic-hover:`) since `.target` is intentionally absent.

### Deployment

Configured via `wrangler.jsonc` (worker: `hugofvs-deploy-worker`). Build output goes to `.svelte-kit/cloudflare/`. Deploy with Cloudflare's Wrangler CLI.
