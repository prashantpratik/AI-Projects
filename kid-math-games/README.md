# Kid Math Games (React + Vite + TypeScript)

## Overview
Kid-friendly math practice site with two mini games:
- Addition Adventure: add numbers within 20, adjustable difficulty, feedback, streaks, playful sounds.
- Number Patterns: find missing numbers in simple sequences, hints, quick resets, playful sounds.
Includes soft animated background shapes, large tap targets, and accessible controls for kids.

## Tech Stack
- React 19 + TypeScript + Vite
- CSS for styling (no CSS framework)
- Web Audio API for lightweight sound effects

## Prerequisites
- Node.js 18+ (recommended)
- npm

## Getting Started
```bash
cd "test project/kid-math-games"
npm install
```

### Run dev server (with hot reload)
```bash
npm run dev -- --host
```
Open the printed URL (default http://localhost:5173/).

### Build for production
```bash
npm run build
```
Outputs static assets in `dist/`.

### Preview production build
```bash
npm run preview
```

### Type checking
```bash
npm run typecheck
```

### Lint
```bash
npm run lint
```

## Project Structure (key files)
- `src/main.tsx` – entry point, mounts React app.
- `src/App.tsx` – landing page, Addition Adventure, Number Patterns, sound hooks.
- `src/App.css` / `src/index.css` – layout, theme, animated background shapes, responsive tweaks.
- `tsconfig.json` – TypeScript configuration.
- `eslint.config.js` – lint rules (JS/TS/TSX).

## Configuration Notes
- No backend required; everything runs client-side.
- Sound effects use Web Audio (no external audio assets). You can swap in your own sounds by replacing the `playSuccess` and `playDonkey` implementations in `src/App.tsx`.
- Decorative background shapes are inline SVG data URIs; replace in `App.css` if you want custom art.

## Common Commands (summary)
- Dev: `npm run dev -- --host`
- Build: `npm run build`
- Preview: `npm run preview`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint`
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
