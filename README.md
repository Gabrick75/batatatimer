# Batata · Fluid Pomodoro Timer

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?logo=framer&logoColor=white)](https://motion.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> A beautifully fluid Pomodoro timer inspired by Apple's **Human Interface Guidelines** and **Designing Fluid Interfaces** (WWDC 2018). Every interaction feels alive—springs inherit velocity, gestures are interruptible, and motion starts from the current on-screen value.

![Batata Preview](/image/image.png)

---

## 🤖 AI-Generated Project

> **This project was built with AI assistance (Opencode) as a capability test — created from a single prompt.** The entire codebase, documentation, and configuration were generated in one session to demonstrate AI-driven development velocity.

[🇧🇷 **Versão em Português**](./README.pt.md)

---

## ✨ Highlights

| Principle | Implementation |
|-----------|----------------|
| **Interruptible Motion** | Springs animate from *presentation* value; grab mid-flight to reverse without a jump |
| **Velocity Handoff** | Drag release velocity projects into the animation seamlessly |
| **1:1 Direct Manipulation** | Drag the ring handle to set time; pointer capture continues past element bounds |
| **Momentum Projection** | Flick the ring—exponential decay projects the resting point like iOS scroll |
| **Rubber-banding** | Progressive resistance at boundaries, not hard stops |
| **Glassmorphism** | Translucent `backdrop-filter` layers with dynamic depth |
| **Reduced Motion** | Cross-fade fallbacks for `prefers-reduced-motion: reduce` |
| **Synthesized Audio** | Zero-asset Web Audio API: ticks, chimes, ambient soundscapes |
| **Keyboard-First** | Space/Escape/S/M/F shortcuts work without touching the mouse |

---

## 🚀 Quick Start

```bash
# Clone & install
git clone https://github.com/your-username/batata.git
cd batata
npm install

# Development (hot reload)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

Open **http://localhost:5173** in your browser.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| <kbd>Space</kbd> | Play / Pause |
| <kbd>Esc</kbd> | Reset timer |
| <kbd>S</kbd> | Skip current session |
| <kbd>M</kbd> | Mute / Unmute sounds |
| <kbd>F</kbd> | Toggle Immersive Focus Mode |

*Shortcuts work globally (except when typing in inputs).*

---

## 🎛️ Core Features

### Timer Modes
- **Focus** — Default 25 min (customizable)
- **Short Break** — Default 5 min
- **Long Break** — Default 15 min (after N focus sessions)

### Task Management
- Add tasks with estimated Pomodoros (1–5)
- Increment/decrement completed count per task
- Confetti celebration on task completion 🎉

### Ambient Soundscapes
| Sound | Description |
|-------|-------------|
| **Rainfall** | Low-pass filtered brown noise |
| **Ocean Waves** | Modulated low-pass with 0.12 Hz LFO |
| **Brown Noise** | 1/f² spectrum for deep focus |
| **Deep Focus** | Dual-oscillator drone (A2 + E3) |

Volume persists per session; mute toggle in header.

### Themes
- **Golden Batata** 🥔 — Warm amber/orange palette
- **Classic Pomodoro** 🍅 — Crimson/rose palette

Switch instantly from Settings or header badge.

### Immersive Focus Mode
Press <kbd>F</kbd> or the top-right button to hide everything except the timer ring—zero distractions.

---

## 🏗️ Architecture

```
src/
├── components/
│   ├── Header.tsx           # Branding, stats badge, sound/settings triggers
│   ├── ModeSelector.tsx     # Segmented pill control with spring animation
│   ├── TimerRing.tsx        # Interactive SVG ring + draggable handle
│   ├── ControlBar.tsx       # Play/Pause/Reset/Skip actions
│   ├── TaskList.tsx         # CRUD tasks with pomodoro tracking
│   ├── AmbientSoundPicker.tsx # Soundscapes grid + volume slider
│   ├── SettingsSheet.tsx    # Right-slide drawer (durations, toggles, theme)
│   └── StatsSheet.tsx       # Left-slide drawer (streaks, history chart)
├── utils/
│   ├── audio.ts             # Web Audio API synthesizers (zero assets)
│   └── storage.ts           # localStorage persistence + streak logic
├── types.ts                 # Shared TypeScript interfaces
├── App.tsx                  # Root state, timer loop, keyboard handlers
└── index.css                # Tailwind v4 + Apple design tokens
```

### State Flow

```
User Gesture → Pointer Events → Velocity History
                     ↓
            Spring Animation (Framer Motion)
                     ↓
            Presentation Value (live on-screen)
                     ↓
            Interrupt → Re-target from current value
```

---

## 🎨 Design Tokens (Tailwind v4)

```css
/* index.css — Apple-inspired primitives */
.apple-glass       { backdrop-filter: blur(24px) saturate(180%); }
.apple-card        { backdrop-filter: blur(16px); subtle shadow; }
.apple-btn         { transition: transform 100ms cubic-bezier(0,0,0.2,1); }
.apple-btn:active  { transform: scale(0.96); }      /* instant feedback */

/* Springs */
.damping-1         { type: 'spring', bounce: 0,   duration: 0.4; }  /* critical */
.damping-8         { type: 'spring', bounce: 0.2, duration: 0.4; }  /* momentum */
```

---

## 🔊 Audio Design (Web Audio API)

All sounds are synthesized client-side—**no audio files, no network requests**.

| Event | Synthesis |
|-------|-----------|
| UI Tick | 600→120 Hz sine, 20 ms |
| Start | C5→E5→G5 ascending triad |
| Pause | E5→C5 descending |
| Completion | C5→E5→G5→C6 cascade |
| Ambient | Buffered noise (rain/waves/brown) or dual-osc drone |

Respects `soundEnabled` setting and browser autoplay policy (first gesture unlocks AudioContext).

---

## ♿ Accessibility

- `prefers-reduced-motion` → cross-fade, no springs
- `prefers-reduced-transparency` → opaque backgrounds, no blur
- `prefers-contrast: more` → high-contrast borders
- Semantic HTML + `aria-label` on icon-only buttons
- Tab order matches visual order
- Color-blind safe palette (amber/rose never used alone for state)

---

## 📦 Deployment

```bash
npm run build
# Output in ./dist — deploy to any static host
```

**Netlify / Vercel / Cloudflare Pages / GitHub Pages** — zero config.

```toml
# netlify.toml example
[build]
  command = "npm run build"
  publish = "dist"
```

---

## 🤝 Contributing

1. Fork → feature branch → PR
2. Run `npm run lint` (oxlint) before committing
3. Follow existing code style (no Prettier config needed—oxlint formats)
4. Add tests for new behavior

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## 📄 License

MIT © 2025 — Built with ❤️ using React, TypeScript, Vite, Tailwind, Framer Motion.

---

## 🙏 Inspirations

- **Apple** — *Designing Fluid Interfaces* (WWDC 2018), *Principles of Great Design* (WWDC 2026)
- **Emil Kowalski** — Motion craft philosophy
- **Framer Motion** — Spring primitives that actually work on the web
- **Vaul / Embla** — Reference implementations for bottom-sheet momentum

---

<p align="center">
  <strong>Stay focused. Stay fluid.</strong><br>
  <sub>🥔 Batata — Golden Pomodoro</sub>
</p>