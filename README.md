# ERA — Architectural Residential Complex Homepage

An interactive, scroll-driven luxury architectural showcase inspired by the ERA residential quarter experience, built with React, TypeScript, Vite, Three.js (`@react-three/fiber`), GSAP `ScrollTrigger`, and Lenis smooth scrolling.

> **Educational / Portfolio Showcase**: Built cleanly from scratch using bespoke architectural renders, public photography, open-source fonts, and procedural Three.js geometry without copying proprietary source code or connecting to external production backends.

---

## Technology Stack

- **Framework**: React 18 + TypeScript + Vite 5
- **3D & WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation & Smooth Scroll**: GSAP (`ScrollTrigger`) + Lenis + HTML5 2D Canvas light ribbons
- **Icons & Styling**: `lucide-react`, modular CSS with custom design tokens (`#051936`, `#f8f0e8`, `#cf8f7d`)

---

## Key Features

- **Art Deco Preloader & Pill Header**: Botanical radial line reveal, `ERA` ligature wordmark, rose-gold pill navigation actions, and full-screen drawer menu.
- **Hero (`PLACE OF ART`)**: Split oversized geometric display typography, botanical curved SVG motif, bottom-left scroll trigger, and interactive `3D-MAP` launch pill with stepped tower silhouette.
- **Cinematic Light-Ribbon Sections (`#art-deco`, `#joy`, `#touch`)**: Real-time animated HTML5 canvas golden light ribbons paired with custom twilight architectural and English courtyard garden renders.
- **Scroll-Driven Architecture & Cream Archway Portal (`#architecture`)**: Sticky `240vh` scroll sequence gliding across a monumental copper-fin Art Deco tower as an expanding `#f8f0e8` rounded Archway Portal opens into the entrance lobby and editorial architect quote section (with interactive Architects Interview modal).
- **360° Sculptural Monumentality (`#cinematic-rotation-section`)**: Scroll-synchronized Three.js rotation of procedural Art Deco towers with limestone facades, granite podiums, and extruded pointed copper fins.
- **Interactive 3D Urban Map & 3D Towers Ensemble (`#location` & `Map3DModal`)**: Orbitable 3D Danilovsky / Derbenevskaya urban map with clickable landmark pins, switchable fullscreen `3D URBAN MAP` and `3D TOWERS ENSEMBLE` views, plus stylized Moscow metro & embankment map.
- **Interiors (`#interiors`) & Apartments (`#plans`)**: Light `#f8f0e8` contrast section with floating marble-and-brass sculpture, 4-card lobby gallery, `5.9` m ceiling height showcase, dual apartment selection modes (`SELECT BY CRITERIA` / `VISUAL SELECTION`), bedroom/tower filtering, and private consultation inquiry modal.

---

## Installation & Local Development

### Prerequisites
- Node.js 18+ and npm

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173/)
npm run dev

# 3. Type-check and create production build (outputs to dist/)
npm run build

# 4. Preview production build locally
npm run preview
```
