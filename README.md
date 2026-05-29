# InfoDrainage Explorer

An interactive reference web application for **InfoDrainage** — Autodesk's stormwater drainage design software. Built as a personal learning and reference tool by [Robert Dickinson](https://swmm5.org) for use alongside SWMM5 and ICM modeling workflows.

🔗 **Live App**: [replit.com/@robertdickinson/InfoDrainage-Explorer](https://replit.com/@robertdickinson/InfoDrainage-Explorer)

---

## Overview

InfoDrainage Explorer provides quick-access reference material organized across five tabs, covering the product's history, technical comparisons, self-assessment quizzes, help navigation, and key technical facts. The app is entirely frontend-based with no database — all data is statically embedded in TypeScript.

---

## Features

### Five Reference Tabs

| Tab | Description |
|-----|-------------|
| **Timeline** | Product evolution history from 2017 to 2026 |
| **Comparison** | Side-by-side comparison of InfoDrainage, SWMM5, and ICM InfoWorks |
| **Quiz** | 30-question technical knowledge quiz |
| **Help Navigator** | Browsable tree of Autodesk help documentation |
| **Key Facts** | Essential technical reference data for InfoDrainage |

### Additional Features
- Light / dark mode toggle
- Tab-based navigation via Radix Tabs
- Fully static — no backend or database required
- All data centralized in a single TypeScript file for easy updates

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React + TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| UI Primitives | Radix UI (Tabs, etc.) |
| Build Tool | Vite |
| Data | Static TypeScript (`app-data.ts`) |
| ORM Config | Drizzle (scaffold only, no DB used) |

---

## Repository Structure

```
InfoDrainage-Explorer/
├── client/
│   └── src/
│       ├── pages/
│       │   └── home.tsx             # Main page layout (header, tabs, footer)
│       ├── components/
│       │   ├── timeline-tab.tsx     # Product evolution timeline
│       │   ├── comparison-tab.tsx   # InfoDrainage vs SWMM5 vs ICM
│       │   ├── quiz-tab.tsx         # 30-question knowledge quiz
│       │   ├── facts-tab.tsx        # Key technical reference data
│       │   ├── navigator-tab.tsx    # Autodesk help docs tree
│       │   └── theme-toggle.tsx     # Light/dark mode toggle
│       └── data/
│           └── app-data.ts          # All static data with TypeScript types
├── server/                          # Express server scaffold
├── shared/                          # Shared types
├── attached_assets/                 # Supporting assets
├── package.json
├── tailwind.config.ts
├── vite.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites
- [Node.js 18+](https://nodejs.org/)
- npm (included with Node.js)

### Install & Run

```bash
git clone https://github.com/dickinsonre/InfoDrainage-Explorer.git
cd InfoDrainage-Explorer
npm install
npm run dev
```

Open the local URL shown in your terminal to use the app.

---

## Data Updates

All content (timeline events, comparison data, quiz questions, key facts, help links) lives in a single file:

```
client/src/data/app-data.ts
```

Edit this file to add new quiz questions, update the timeline, or extend the comparison table.

---

## Background

InfoDrainage is Autodesk’s stormwater drainage design tool, built on a SWMM-based engine and tightly integrated with Civil 3D. This explorer was built by [Robert Dickinson](https://github.com/dickinsonre) — co-author of SWMM3 and contributor to SWMM5, XPSWMM, and InfoWorks ICM — as a personal study and reference tool hosted at [swmm5.org](https://swmm5.org).

---

## License

This project is public. Content is intended for educational and reference use.
