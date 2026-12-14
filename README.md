# FoldCraft — Interactive Origami Teaching Studio

FoldCraft is a responsive, interactive origami learning web application built with React, TypeScript, and Vite. It teaches paper folding through step-by-step 2D/3D diagrams, animated fold previews, crease patterns, folding tips, a beginner glossary, practice checklists, and a custom model builder.

---

## Prerequisites

- **Node.js** (v18+ recommended; verified with Node `v26.11.1`)
- **npm** (verified with npm `11.20.0`)

---

## Quick Setup & Run

1. **Navigate to the project directory:**
   ```bash
   cd /Users/alexanderfox/.gemini/antigravity/scratch/foldcraft
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Vite will output a local URL (by default `http://localhost:5173/`). Open that URL in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | Runs TypeScript type-checking (`tsc -b`) and builds the production bundle into `dist/`. |
| `npm run preview` | Serves the production build from `dist/` locally for verification. |

---

## Key Features & Controls

- **Model Library:** Filter starter models by category (*Kinetic & Mechanisms*, *Animals*, *Puzzles, Toys & Novelties*, *Modular & Geometric*), difficulty (*Beginner*, *Intermediate*, *Advanced*), mastery progress, or search query.
- **Step-by-Step Folding Studio:**
  - **2D Diagram / 3D Spatial View:** Switch between flat instructional diagrams and interactive drag-to-orbit 3D perspective.
  - **Crease Line Convention:** Solid cobalt = **Valley Fold**, dashed terracotta = **Mountain Fold**, dotted teal = **Fold & Unfold** pre-crease.
  - **Fold Animation & Scrubber:** Replay animated flap folds, adjust speed (`0.5×`–`2×`), or scrub **Fold Depth** manually (`0%`–`100%`).
  - **Flip Paper & Crease Pattern (CP):** Inspect the reverse side of the sheet or toggle the unfolded Crease Pattern view.
  - **Keyboard Navigation:** Use the `←` and `→` arrow keys to step backward and forward through folds.
- **Beginner Legend & Glossary:** Reference standard origami symbols, classic bases (*Preliminary*, *Waterbomb*, *Bird*, *Blintz*), and recommended paper sizes/weights.
- **Practice Mode:** Check off individual steps as you fold with physical paper and track mastered models (saved in browser `localStorage` under `foldcraft.progress.v1`).
- **Create / Import a Fold:** Build custom step-by-step lessons visually or import/export JSON models (saved in `localStorage` under `foldcraft.customModels.v1`) and test them immediately in the studio.

---

## Project Structure

```text
foldcraft/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── components/
    │   ├── CustomModelModal.tsx   # Visual step editor & JSON import/export modal
    │   ├── FoldingCanvas.tsx      # Interactive 2D/3D SVG & animated fold renderer
    │   ├── GlossaryModal.tsx      # Symbols, bases & paper guide modal
    │   ├── LibraryView.tsx        # Filterable starter & custom model library
    │   ├── ModelPreviewThumb.tsx  # Miniature SVG preview for library cards
    │   └── StudioView.tsx         # Step controls, tips, CP & Practice Mode UI
    ├── data/
    │   ├── glossary.ts            # Symbols, bases & paper reference data
    │   └── models/
    │       ├── index.ts
    │       ├── animalModels.ts    # Crane, Jumping Frog, Fox, Sitting Penguin
    │       ├── kineticModels.ts   # Sliding Piston, Telescoping Spring
    │       ├── modularModels.ts   # Sonobe Kusudama, Hexagonal Twist Tessellation
    │       └── puzzleModels.ts    # Chinese Finger Trap, Chatterbox, Waterbomb
    ├── styles/
    │   └── theme.css              # Washi-inspired design tokens & responsive layout
    ├── types/
    │   └── origami.ts             # TypeScript interfaces for models, steps & CPs
    └── utils/
        └── color.ts               # Paper facet shading & centroid helpers
```
