# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for PhysioNOW, a physiotherapy clinic in Powai, Mumbai (Dr. Avdhoot Shimpi (PT)). Single-page React app: React 19, TypeScript, Vite, Tailwind CSS v4 (via `@tailwindcss/vite`), React Router 7. No backend, no booking/enquiry form — contact happens through `tel:`, `mailto:`, WhatsApp (`wa.me`), and Google Maps links only.

## Commands

- `npm run dev` — dev server
- `npm run build` — production build (`tsc -b && vite build`); type errors fail the build
- `npm run preview` — serve the production build locally

No test runner or linter is configured; `npm run build` (type check) is the quality gate.

## Deployment

`dist/` is committed to git and is what gets served. After changing source, run `npm run build` and keep the updated `dist/` output. Do not deploy or modify the live domain (`https://www.getphysionow.in`).

## Architecture

- `src/data/practice.ts` — single source of truth for every business fact: phone, email, address, directions/map URLs, canonical domain, practitioner profile. Never hardcode contact details or credentials in components; import from here.
- `src/data/services.ts` — the six care areas (slug, number, title, description, icon). `slug` doubles as the anchor id on `/services` (`id={service.slug}`), so home-page cards deep-link to `/services#<slug>`.
- `src/App.tsx` — routes plus `pageMeta`, a per-route map of title/description/canonical. `RouteMeta` applies them in a `useEffect` on navigation; `ScrollToTop` handles hash anchoring. When adding a route, add its `pageMeta` entry.
- `src/pages/` compose sections from `src/components/sections/` (home sections in `sections/home/`). Shared layout lives in `src/components/layout/` — `PageShell` wraps skip link + `Header` + main + `FloatingContactActions` (fixed Call/WhatsApp rail) + `Footer`. Reusable UI in `src/components/ui/`, e.g. `AnimatedSLine`, the recurring brand S-curve SVG.
- `src/styles/index.css` — Tailwind import, `@theme` brand tokens (ink/forest/mint/canvas/stone/coral), and hand-written global classes (`.page-container`, `.section`, `.eyebrow`, `.section-heading`, …). Styling mixes Tailwind utilities with these custom classes. Fonts are self-hosted woff2 in `public/fonts/`, preloaded in `index.html`.

## Content rules (enforced — this is a healthcare site)

`docs/chatgpt-decisions.md` is the authoritative design brief; only facts supplied there and in `src/data/` may appear on the site:

- No invented claims: no outcomes, guarantees, "pain-free", "Mumbai's best", statistics beyond "5+ years", testimonials, ratings, pricing, or opening hours.
- No booking/enquiry UI, and never label a CTA "Book appointment". Approved CTA phrases: Call clinic / Call 7304495664 / Contact PhysioNOW / Email PhysioNOW / Get directions / Speak with PhysioNOW.
- No stock or generated imagery standing in for the practitioner; `public/images/avdhoot-shimpi.jpeg` is the authorized portrait.
- Structured data stays conservative (schema.org `PhysicalTherapy` + `Person`) with only supplied facts — no geo coordinates, opening hours, ratings, or social profiles.

## Process context

Design changes historically went through an external ChatGPT review loop; acceptance records live in `docs/reviews/NNN-*.md` and current status in `docs/progress.md`. Preserve the accepted visual identity: warm off-white canvas, deep forest green, restrained coral accents, and the S-curve motif.

## Accessibility bar

WCAG 2.2 AA is the accepted standard: one H1 per page, logical heading order, visible focus (coral ring), reduced-motion support for all decorative animation (`AnimatedSLine` included), `aria-hidden` on decorative SVG, ~44px tap targets, no horizontal overflow at 320px.
