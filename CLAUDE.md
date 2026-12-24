# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Vue 3 + TypeScript + Vite + Tailwind CSS v4 starter scaffold.

- Tailwind v4 is wired via the `@tailwindcss/vite` plugin (no `tailwind.config.*`, no PostCSS config). Entry is `@import "tailwindcss";` at the top of `src/style.css`.
- Prettier is configured (`.prettierrc`: double quotes, semicolons, `prettier-plugin-tailwindcss` for class sorting) but there is no `format` script — run `pnpm exec prettier --write .`.

## Commands

Use `pnpm` (repos on this machine are pnpm-only).

- `pnpm dev` — start Vite dev server with HMR (Vite DevTools enabled in dev only)
- `pnpm build` — type-check with `vue-tsc -b`, then `vite build`
- `pnpm preview` — serve the production build

There is no lint or test setup; the only static check is `vue-tsc` via `pnpm build`. To type-check only: `pnpm exec vue-tsc -b`.

## Architecture

- `src/main.ts` — entry point: imports global `src/style.css` and mounts `App.vue` on `#app` in `index.html`.
- `src/App.vue` — wallpaper gallery page (PC demo): sidebar category filter, search, favorites persisted in `localStorage` (`wallpaper-demo:favorites`), responsive card grid, lightbox state.
- `src/data/wallpapers.ts` — single source of truth for the 10 wallpapers (static `import` of JPGs from `src/assets/images/`, Chinese filenames) plus `categories` and the `Wallpaper` type.
- `src/components/WallpaperCard.vue` — grid card with hover overlay, favorite and download buttons.
- `src/components/WallpaperLightbox.vue` — preview modal; handles Esc / ← / → keyboard shortcuts and body scroll lock.
- `src/style.css` — `@import "tailwindcss";` plus global base/scrollbar tweaks. Tailwind v4 utilities are used directly in templates.
- `public/` — static assets referenced by absolute path (`/favicon.svg`).

## Conventions & tooling

- TypeScript config is split: `tsconfig.app.json` (covers `src/**/*.ts|tsx|vue`, extends `@vue/tsconfig/tsconfig.dom.json`) and `tsconfig.node.json` (`vite.config.ts` only); `tsconfig.json` is just project references.
- Strict unused checks are on: `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `noFallthroughCasesInSwitch` — new code must be free of unused vars/params.
- `type: "module"` package; `vite.config.ts` uses `@vitejs/plugin-vue` and `devtools.apply: 'serve'` (devtools stripped from production build).
- Recommended VS Code extension: `Vue.volar`.
