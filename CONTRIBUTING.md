# Contributing to Batata

Thank you for considering a contribution! This guide keeps things lightweight—Batata is a small, focused project.

---

## 🚀 Quick Start for Contributors

```bash
# 1. Fork & clone
git clone https://github.com/your-username/batata.git
cd batata

# 2. Install deps (npm 10+)
npm ci

# 3. Run dev server
npm run dev
```

---

## ✅ Before You Submit a PR

| Check | Command |
|-------|---------|
| TypeScript compiles | `npm run build` |
| Lint passes | `npm run lint` |
| Dev server starts | `npm run dev` |

> **Note:** `npm run build` runs `tsc -b && vite build`. If TypeScript errors appear, fix them before pushing.

---

## 🎯 Areas Welcome for Contribution

| Area | Example Tasks |
|------|---------------|
| **Animations** | New spring configs, stagger effects, gesture refinements |
| **Audio** | New ambient soundscapes, spatial audio, haptic integration |
| **Accessibility** | Screen reader improvements, high-contrast themes |
| **Persistence** | IndexedDB migration, cloud sync (optional), export/import |
| **Platform** | PWA manifest, service worker, desktop wrapper (Tauri/Electron) |
| **Testing** | Vitest + Playwright e2e for timer accuracy |
| **Docs** | Translations, video demos, architecture diagrams |

---

## 🧭 Code Style (Implicit)

- **No Prettier config** — Oxlint handles formatting (`npm run lint`)
- **TypeScript strict** — `verbatimModuleSyntax`, `noUncheckedIndexedAccess`
- **React 19** — Use `use` hook, `useActionState` where appropriate
- **Framer Motion** — Prefer `motion.div` + `transition={{ type: 'spring' }}`
- **Tailwind v4** — `@import "tailwindcss"` + `@layer base/components/utilities`
- **Apple Design** — Springs from *presentation value*, velocity handoff, rubber-banding

---

## 🐛 Bug Reports

Use the GitHub issue template. Include:

1. **Steps to reproduce** (minimal)
2. **Expected vs actual behavior**
3. **Environment**: OS, browser, `node -v`, `npm -v`
4. **Reduced motion / dark mode** state if relevant

---

## 💡 Feature Requests

Open a discussion first. We favor:

- **Small, composable changes** over big rewrites
- **Native web APIs** over heavy dependencies
- **Privacy-first** — no analytics, no tracking, local-only data

---

## 📝 Commit Messages

Conventional commits appreciated:

```
feat: add brownian motion ambient soundscape
fix: prevent timer drift on tab background
docs: update keyboard shortcuts table
refactor: extract spring config to constants
```

---

## 🔒 Security

- No `eval`, `dangerouslySetInnerHTML`, or `innerHTML`
- No external scripts or CDN resources
- AudioContext only created after first user gesture
- `localStorage` only — no network requests ever

Report security concerns privately via GitHub Security Advisories.

---

## 🏷️ Release Process

1. Update `CHANGELOG.md`
2. Bump version in `package.json`
3. Tag: `git tag vX.Y.Z`
4. Push tag → GitHub Actions builds & publishes

---

## 💬 Community

- **Discussions** — Questions, ideas, show-and-tell
- **Issues** — Bugs, tracked feature work
- **Discord** — (optional) Real-time chat

Be kind. Assume good intent. We're all here to build something fluid.

---

> *First PR? Look for `good first issue` labels. Happy coding!* 🌊