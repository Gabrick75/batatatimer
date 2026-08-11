# Changelog

All notable changes to Batata are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2025-08-11

### Added
- **Core Timer** — Focus / Short Break / Long Break modes with customizable durations
- **Fluid Timer Ring** — Interactive SVG ring with 1:1 drag-to-adjust, velocity handoff, momentum projection
- **Spring Physics** — Critically damped (`bounce: 0`) for UI, under-damped (`bounce: 0.2`) for momentum
- **Interruptible Animations** — All springs re-target from live presentation value; no visible jumps
- **Rubber-banding** — Progressive resistance at 0 and max boundaries
- **Glassmorphism Materials** — `backdrop-filter: blur(24px) saturate(180%)` translucent layers
- **Golden Batata 🥔 / Classic Pomodoro 🍅** — Instant theme switching with color-aware gradients
- **Task Management** — Add/estimate/delete tasks; per-task pomodoro tracking; confetti on completion
- **Ambient Soundscapes** — Rain, Ocean Waves, Brown Noise, Deep Focus (all Web Audio API, zero assets)
- **Settings Sheet** — Right-slide drawer: durations, long-break interval, auto-start toggles, sound, theme
- **Stats Sheet** — Left-slide drawer: streak, today's minutes, 7-day history bar chart, milestones
- **Immersive Focus Mode** — Press `F` to hide everything except the timer
- **Keyboard Shortcuts** — Space (play/pause), Esc (reset), S (skip), M (mute), F (focus mode)
- **Persistence** — localStorage for settings, tasks, stats with streak-aware date logic
- **Dynamic Page Title** — Live countdown in browser tab
- **Accessibility** — `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast` support
- **Dark Mode** — System-aware, instant switch, no flash
- **Dev Tooling** — Vite 8, React 19, TypeScript 6, Tailwind 4, Framer Motion 13, Oxlint

### Technical
- `import type` for all type-only imports (verbatimModuleSyntax compliant)
- Zero runtime audio dependencies — pure Web Audio API synthesis
- CSS-first design tokens in `index.css` (Apple design principles)
- Framer Motion spring configs mapped to Apple damping/response values

---

## [Unreleased]

### Planned
- PWA manifest + service worker for offline support
- IndexedDB migration for larger datasets
- Export/import JSON for settings & tasks
- Vitest + Playwright test suite
- Tauri desktop wrapper
- Spatial audio (Web Audio PannerNode) for ambient soundscapes
- Additional themes (Forest, Ocean, Midnight)

---

*Generated with ❤️ — Batata Fluid Pomodoro*