# ✦ Monochrome Cinema Portfolio

A cinematic, WebGL-powered Next.js portfolio for a Software Engineering student.

## Stack
- **Next.js 14** (App Router)
- **React Three Fiber** + **Three.js** — 3D particle field with custom GLSL spotlight shader + DNA helix accent
- **Framer Motion** — scroll-triggered reveals, magnetic effects, line-by-line text unveils
- **Lenis** — buttery smooth inertia scrolling
- **Tailwind CSS** — utility styling
- **Custom GLSL shaders** — particle glow, spotlight proximity effect

## Sections
1. **Hero** — WebGL particle sphere with mouse-driven spotlight shader + animated DNA helix. Glitch-on-hover name.
2. **About** — Scroll-triggered line clip-reveals, parallax background number, portrait placeholder with corner brackets.
3. **Skills** — Three infinite marquee rows (alternating directions), orbiting particle rings canvas accent.
4. **Projects** — Drag-to-scroll horizontal film-strip. Glassmorphism overlay slides up on hover with project details.
5. **Contact** — Scroll-parallax film credits, massive "fill" text CTA animation (outline → solid fill), social links.

## Global Effects
- **Film grain** — animated SVG noise overlay (position shifts every frame)
- **Vignette** — radial dark edges on all pages
- **Custom cursor** — dual ring + dot, ring lerps with lag, expands on hoverable elements
- **Glitch hover** — CSS `::before/::after` clip-path animation on the hero name

## Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Open http://localhost:3000
```

## Customisation Checklist

| What | Where |
|------|-------|
| Your name | `src/components/hero/Hero.tsx` — `YOUR NAME` text + `src/components/contact/Contact.tsx` |
| Portrait photo | `src/components/about/About.tsx` — replace the placeholder `<div>` with `<Image src="/me.jpg" .../>` |
| Projects data | `src/components/projects/Projects.tsx` — `PROJECTS` array |
| Email | `src/components/contact/Contact.tsx` — `href="mailto:..."` and the `<p>` below it |
| Location coords | `src/components/hero/Hero.tsx` — bottom-left corner |
| Social links | `src/components/contact/Contact.tsx` — the social array |
| Resume | `public/resume.pdf` — drop your PDF here |
| Site metadata | `src/app/layout.tsx` |

## Font Choice
Uses **Cormorant Garamond** (display) + **DM Mono** (body) — a deliberate contrast between
old-world editorial refinement and technical monospace. Swap in `globals.css` if you prefer different fonts.

## Performance Notes
- Three.js canvas only loads client-side (`dynamic` import with `ssr: false`)
- Particle count: 3,500 — tune in `Hero.tsx` if needed
- All animations respect `prefers-reduced-motion` (Framer Motion default)
