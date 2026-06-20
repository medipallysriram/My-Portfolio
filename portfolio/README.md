# Sriram Medipally — Portfolio

A cinematic, award-style personal portfolio built with React, TypeScript, and Vite. Content is sourced entirely from the provided resume — no fabricated details.

**Design concept:** "Signal vs. Noise" — built around the idea that data science is the work of finding structure in messy data. The hero features a custom Three.js particle field that drifts as scattered noise and gradually resolves into a connected constellation as you scroll, echoing the network-analysis work in the first project.

## Tech Stack

- **React 19 + TypeScript + Vite** — app shell and build tooling
- **Tailwind CSS v4** — utility styling (via `@tailwindcss/vite`)
- **GSAP + ScrollTrigger** — scroll-triggered reveals, stagger animations
- **Lenis** — smooth scroll, synced to GSAP's ticker and ScrollTrigger
- **Three.js** — the signature hero particle field
- **react-icons** — contact section iconography

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview   # serve the production build locally to check it
```

The production build is written to `dist/`. Deploy that folder to any static host (Vercel, Netlify, GitHub Pages, etc).

## Project Structure

```
src/
├── components/        # All UI sections and interactive pieces
│   ├── Hero.tsx        # Hero with SplitText-style reveal + SignalField
│   ├── SignalField.tsx # Three.js particle field (the signature element)
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Certifications.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Nav.tsx
│   ├── Cursor.tsx       # Custom animated cursor (desktop only)
│   ├── Magnetic.tsx     # Reusable magnetic-hover wrapper for buttons/links
│   ├── Loader.tsx       # Animated preloader
│   └── ScrollProgress.tsx
├── data/
│   └── profile.ts      # Single source of truth — all content extracted from the CV
├── hooks/
│   └── useLenis.ts     # Smooth-scroll setup, synced with GSAP/ScrollTrigger
├── index.css            # Design tokens (color, type, easing) + base styles
├── App.tsx
└── main.tsx
```

## Content Source

Every piece of text in this site — name, summary, education, skills, project
descriptions, certifications, contact details — comes directly from
`SRIRAM_CV_Updated.pdf`. The single file `src/data/profile.ts` holds all of it
in typed form, so updating content later just means editing that one file —
no hunting through components.

**Known placeholders to fill in:**
- LinkedIn URL — the CV lists "LinkedIn" with no URL, so the link currently
  points to `#`. Update `profile.linkedin` in `src/data/profile.ts` once you
  have the URL.
- Project images — each project card currently shows a large faint project
  number instead of a screenshot. Drop real screenshots into `public/` and
  reference them in `src/data/profile.ts` / `Projects.tsx` if you'd like.
- `public/resume.pdf` is your actual uploaded resume — already wired to the
  "Download Resume" button. Replace this file if you update your resume.

## Accessibility & Performance Notes

- Respects `prefers-reduced-motion` — disables Lenis smooth scroll, the custom
  cursor's parallax, and ambient particle drift for users who request it.
- Visible keyboard focus rings throughout (`:focus-visible`).
- Semantic landmarks (`header`, `main`, `section`, `footer`) with one `h1` and
  proper heading hierarchy.
- Three.js scene is disposed on unmount to avoid memory leaks.
- Bundle includes Three.js, which is the largest dependency — if you need a
  lighter build, the `SignalField` component is isolated and could be
  dynamically imported or swapped for a CSS/SVG alternative.

## Customizing

- **Colors / type / spacing:** edit the CSS variables at the top of
  `src/index.css`.
- **Content:** edit `src/data/profile.ts`.
- **Particle field behavior:** tune `COUNT`, `clusterCenters`, or the drift
  math in `src/components/SignalField.tsx`.
