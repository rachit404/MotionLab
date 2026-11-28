# MotionLab

Explore. Animate. Build. MotionLab is an interactive animation library and component playground for React developers.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS v4, Motion for React, Lucide React, and Shiki.

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000. Build for production with `npm run build`; run `npm run typecheck` and `npm run lint` for checks.

## What is included

- Searchable library of motion presets with live previews, category filters, replay, favorites, and recently viewed items.
- Per-animation configuration and copyable React Motion, CSS, and Tailwind examples.
- Interactive animated component demos and a configurable playground.
- Getting started, accessibility, customization, and troubleshooting docs.
- Dark/light theme and browser-local preferences; no account or server required.

## Project layout

- `app/` — App Router entry and global styles
- `components/motionlab-app.tsx` — modular interactive application surfaces
- `lib/animations.ts` — animation catalog metadata

## Accessibility

Controls have labels and focus states, dialogs support Escape, and live animation previews respect `prefers-reduced-motion`.
