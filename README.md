# AuraTrack – Migraine Journal PWA

A mobile-first migraine tracking Progressive Web App built with React + Vite + Tailwind CSS.

## Features

- **Instant Log** — One-tap migraine onset capture with haptic feedback
- **Symptom Modal** — Pain scale (1–10), location picker, trigger chips, freeform notes
- **Dashboard** — 30-day heatmap, top triggers bar chart, pain distribution (Recharts), peak time detection
- **Medical Report** — Formatted monthly summary with attack timeline, trigger frequency, location distribution, and doctor notes
- **PWA** — Installable on iOS/Android, offline-capable, dark mode optimized

## Stack

| Layer | Tech |
|-------|------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS 3 + CSS custom properties |
| Charts | Recharts |
| Storage | localStorage (prototype) |
| PWA | vite-plugin-pwa + Workbox |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Root component, tab routing
├── index.css             # Global styles + CSS variables
├── hooks/
│   ├── useEntries.js     # localStorage state + data helpers
│   └── useToast.js       # Toast notification hook
└── components/
    ├── Header.jsx         # App bar with status
    ├── NavBar.jsx         # Tab navigation
    ├── LogPage.jsx        # Instant log button + recent entries
    ├── SymptomModal.jsx   # Pain/location/trigger entry sheet
    ├── Dashboard.jsx      # Stats, heatmap, charts
    ├── ReportPage.jsx     # Medical consultation report
    └── Toast.jsx          # Notification toast
```

## Design Decisions

- **Dark mode only** — Avoids bright light that worsens migraines
- **DM Serif Display + DM Sans** — Calming, legible type pair
- **Deep lavender palette** — Low blue-light, high contrast
- **No flickering animations** — CSS-only, no layout shifts
- **Mobile-first** — Optimized for one-handed use, large tap targets

## Upgrading Storage

Replace `localStorage` in `src/hooks/useEntries.js` with any backend:

```js
// Example: swap to Supabase
import { supabase } from './supabaseClient'

export async function addEntry(entry) {
  await supabase.from('entries').insert(entry)
}
```
