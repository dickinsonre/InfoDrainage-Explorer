# InfoDrainage Explorer

## Overview
Interactive reference application for InfoDrainage (Autodesk stormwater drainage software). Features 5 tabs: Timeline, Comparison, Quiz, Help Navigator, and Key Facts. Built by Robert Dickinson for swmm5.org.

## Architecture
- **Frontend-only app** with static embedded data (no database needed)
- React + TypeScript + Tailwind CSS + shadcn/ui components
- All data in `client/src/data/app-data.ts`
- Tab-based navigation using Radix Tabs

## Key Files
- `client/src/pages/home.tsx` - Main page layout with header, tabs, footer
- `client/src/components/timeline-tab.tsx` - Product evolution timeline (2017-2026)
- `client/src/components/comparison-tab.tsx` - InfoDrainage vs SWMM5 vs ICM
- `client/src/components/quiz-tab.tsx` - Technical knowledge quiz (30 questions)
- `client/src/components/facts-tab.tsx` - Key technical reference data
- `client/src/components/navigator-tab.tsx` - Autodesk help docs tree
- `client/src/components/theme-toggle.tsx` - Light/dark mode toggle
- `client/src/data/app-data.ts` - All static data with TypeScript types

## Recent Changes
- 2026-02-10: Initial build - all 5 tabs implemented with full data
