# Batata · Temporizador Pomodoro Fluido

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?logo=framer&logoColor=white)](https://motion.dev)
[![Licença: MIT](https://img.shields.io/badge/Licença-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> Um temporizador Pomodoro lindamente fluido inspirado nas **Human Interface Guidelines** da Apple e no **Designing Fluid Interfaces** (WWDC 2018). Cada interação parece viva — as molas herdam velocidade, gestos são interrompíveis, e o movimento começa do valor atual na tela.

![Batata Preview](/image/image.png)

---

## 🤖 Projeto Gerado com IA

> **Este projeto foi construído com assistência de IA (Opencode) como teste de capacidade — criado a partir de um único prompt.** Todo o código, documentação e configuração foram gerados em uma única sessão para demonstrar a velocidade de desenvolvimento impulsionada por IA.

[🇺🇸 **English Version**](./README.md)

---

## ✨ Destaques

| Princípio | Implementação |
|-----------|----------------|
| **Movimento Interrompível** | Molas animam a partir do valor de *apresentação*; segure no meio do voo para reverter sem salto |
| **Transferência de Velocidade** | A velocidade do soltão do arraste projeta na animação perfeitamente |
| **Manipulação Direta 1:1** | Arraste a alça do anel para definir o tempo; captura de ponteiro continua além dos limites |
| **Projeção de Momento** | Arremesse o anel — decaimento exponencial projeta o ponto de repouso como scroll do iOS |
| **Rubber-banding** | Resistência progressiva nos limites, não paradas bruscas |
| **Glassmorphism** | Camadas translúcidas `backdrop-filter` com profundidade dinâmica |
| **Movimento Reduzido** | Fallbacks de cross-fade para `prefers-reduced-motion: reduce` |
| **Áudio Sintetizado** | Web Audio API sem assets: ticks, sinos, soundscapes ambientes |
| **Keyboard-First** | Atalhos Space/Escape/S/M/F funcionam sem tocar o mouse |

---

## 🚀 Início Rápido

```bash
# Clone e instale
git clone https://github.com/seu-usuario/batata.git
cd batata
npm install

# Desenvolvimento (hot reload)
npm run dev

# Build de produção
npm run build

# Preview do build de produção
npm run preview
```

Abra **http://localhost:5173** no seu navegador.

---

## ⌨️ Atalhos de Teclado

| Tecla | Ação |
|-------|--------|
| <kbd>Space</kbd> | Play / Pause |
| <kbd>Esc</kbd> | Resetar temporizador |
| <kbd>S</kbd> | Pular sessão atual |
| <kbd>M</kbd> | Mutar / Desmutar sons |
| <kbd>F</kbd> | Alternar Modo Foco Imersivo |

*Atalhos funcionam globalmente (exceto ao digitar em inputs).*

---

## 🎛️ Funcionalidades Principais

### Modos do Temporizador
- **Foco** — Padrão 25 min (personalizável)
- **Pausa Curta** — Padrão 5 min
- **Pausa Longa** — Padrão 15 min (após N sessões de foco)

### Gerenciamento de Tarefas
- Adicione tarefas com Pomodoros estimados (1–5)
- Incremente/decremente contagem concluída por tarefa
- Celebração com confetti na conclusão da tarefa 🎉

### Soundscapes Ambientes
| Som | Descrição |
|-----|-------------|
| **Chuva** | Ruído marrom com filtro passa-baixa |
| **Ondas do Oceano** | Passa-baixa modulado com LFO 0.12 Hz |
| **Ruído Marrom** | Espectro 1/f² para foco profundo |
| **Foco Profundo** | Drone de duplo oscilador (A2 + E3) |

Volume persiste por sessão; toggle de mudo no cabeçalho.

### Temas
- **Batata Dourada** 🥔 — Paleta âmbar/laranja quente
- **Pomodoro Clássico** 🍅 — Paleta carmim/rosa

Troca instantânea nas Configurações ou badge do cabeçalho.

### Modo Foco Imersivo
Pressione <kbd>F</kbd> ou o botão no canto superior direito para esconder tudo exceto o anel do temporizador — zero distrações.

---

## 🏗️ Arquitetura

```
src/
├── components/
│   ├── Header.tsx              # Branding, badge de stats, triggers som/config
│   ├── ModeSelector.tsx        # Controle em pílula segmentado com animação de mola
│   ├── TimerRing.tsx           # Anel SVG interativo + alça arrastável
│   ├── ControlBar.tsx          # Ações Play/Pause/Reset/Skip
│   ├── TaskList.tsx            # CRUD tarefas com rastreamento de pomodoros
│   ├── AmbientSoundPicker.tsx  # Grid de soundscapes + slider de volume
│   ├── SettingsSheet.tsx       # Gaveta slide-right (durações, toggles, tema)
│   └── StatsSheet.tsx          # Gaveta slide-left (streaks, gráfico histórico)
├── utils/
│   ├── audio.ts                # Sintetizadores Web Audio API (zero assets)
│   └── storage.ts              # Persistência localStorage + lógica de streak
├── types.ts                    # Interfaces TypeScript compartilhadas
├── App.tsx                     # Estado raiz, loop do temporizador, handlers de teclado
└── index.css                   # Tailwind v4 + tokens de design Apple
```

### Fluxo de Estado

```
Gesto do Usuário → Eventos de Ponteiro → Histórico de Velocidade
                      ↓
             Animação de Mola (Framer Motion)
                      ↓
             Valor de Apresentação (live na tela)
                      ↓
             Interrupção → Re-target a partir do valor atual
```

---

## 🎨 Design Tokens (Tailwind v4)

```css
/* index.css — Primitivas inspiradas na Apple */
.apple-glass       { backdrop-filter: blur(24px) saturate(180%); }
.apple-card        { backdrop-filter: blur(16px); sombra sutil; }
.apple-btn         { transition: transform 100ms cubic-bezier(0,0,0.2,1); }
.apple-btn:active  { transform: scale(0.96); }      /* feedback instantâneo */

/* Molas */
.damping-1         { type: 'spring', bounce: 0,   duration: 0.4; }  /* crítico */
.damping-8         { type: 'spring', bounce: 0.2, duration: 0.4; }  /* momento */
```

---

## 🔊 Design de Áudio (Web Audio API)

Todos os sons são sintetizados no cliente — **nenhum arquivo de áudio, nenhuma requisição de rede**.

| Evento | Síntese |
|--------|-----------|
| UI Tick | Seno 600→120 Hz, 20 ms |
| Início | Tríade ascendente C5→E5→G5 |
| Pausa | Tríade descendente E5→C5 |
| Conclusão | Cascata C5→E5→G5→C6 |
| Ambiente | Ruído bufferizado (chuva/ondas/marrom) ou drone dual-osc |

Respeita configuração `soundEnabled` e política de autoplay do navegador (primeiro gesto desbloqueia AudioContext).

---

## ♿ Acessibilidade

- `prefers-reduced-motion` → cross-fade, sem molas
- `prefers-reduced-transparency` → fundos opacos, sem blur
- `prefers-contrast: more` → bordas de alto contraste
- HTML semântico + `aria-label` em botões apenas com ícone
- Ordem de tab corresponde à ordem visual
- Paleta segura para daltônicos (âmbar/rosa nunca usados sozinhos para estado)

---

## 📦 Deploy

```bash
npm run build
# Saída em ./dist — deploy em qualquer host estático
```

**Netlify / Vercel / Cloudflare Pages / GitHub Pages** — configuração zero.

```toml
# netlify.toml exemplo
[build]
  command = "npm run build"
  publish = "dist"
```

---

## 🤝 Contribuindo

1. Fork → feature branch → PR
2. Rode `npm run lint` (oxlint) antes de commitar
3. Siga o estilo de código existente (sem Prettier — oxlint formata)
4. Adicione testes para novo comportamento

Veja [CONTRIBUTING.md](CONTRIBUTING.md) para detalhes.

---

## 📄 Licença

MIT © 2025 — Construído com ❤️ usando React, TypeScript, Vite, Tailwind, Framer Motion.

---

## 🙏 Inspirações

- **Apple** — *Designing Fluid Interfaces* (WWDC 2018), *Principles of Great Design* (WWDC 2026)
- **Emil Kowalski** — Filosofia de craft de motion
- **Framer Motion** — Primitivas de mola que funcionam na web
- **Vaul / Embla** — Implementações de referência para momentum de bottom-sheet

---

<p align="center">
  <strong>Mantenha o foco. Mantenha a fluidez.</strong><br>
  <sub>🥔 Batata — Pomodoro Dourado</sub>
</p>