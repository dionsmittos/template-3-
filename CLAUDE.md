# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start Vite dev server with hot reload
npm run build    # Build production bundle to dist/
npm run preview  # Preview the production build locally
```

No test runner or linter is configured.

## Architecture

This is a flat, single-page static website for a Dutch steel manufacturing company (Staalwerk Van der Berg), built with vanilla HTML/CSS/JS and bundled by Vite.

**Source files** (all at root level):
- `index.html` — Full page markup; 8 sections: nav, mobile menu, hero, capabilities, materials/specs, certifications, projects, contact/footer
- `style.css` — Dark theme with orange accent (`#F5A524`); CSS custom properties for colors/spacing; Sora (headings) + IBM Plex Sans (body) from Google Fonts
- `main.js` — Six self-contained feature modules initialized on `DOMContentLoaded`

**main.js modules:**
1. **Nav scroll** — Toggles `.nav--scrolled` on the navbar when scrolled >40px
2. **Mobile menu** — Hamburger toggle with ARIA attribute management and body scroll lock
3. **Scroll reveal** — IntersectionObserver on `.reveal` elements (12% threshold); unobserves after triggering
4. **Counter animation** — `data-count` attribute drives animated number counts (1.6s ease-out); triggered at 50% scroll visibility
5. **Video handling** — Hero background video with poster fallback; pauses on `prefers-reduced-motion`
6. **Smooth scroll** — Intercepts hash-link clicks for smooth anchor navigation

All six modules respect `prefers-reduced-motion` where relevant.

Images are loaded from external CDNs (Unsplash, Mixkit) — there is no local `public/` assets folder.
