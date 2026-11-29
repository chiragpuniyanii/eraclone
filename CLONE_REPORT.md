# ERA Estate — 1:1 Direct Homepage Clone Verification Report

A direct 1:1 clone of **https://era.estate/** (awarded by Awwwards, CSSDA, and FWA; created by Vide Infra for Tekta Group).

---

## 🏛 1:1 Structure and Section Breakdown (Matching Live era.estate DOM)

| # | Section ID | Live era.estate DOM Class | Section Content & Mechanics |
|---|---|---|---|
| **1** | `#hero` | `section intro-sticky ui-dark ui-background` | Opening 3D Art Deco towers, river reflection, *"place of art: The place where life becomes art"*, 3D-map CTA, scroll cue. |
| **—** | `#cinematic-flight-section` | `section section--no-overflow ui-dark ui-background` | Scroll-driven 3D CatmullRomCurve3 camera spline flyover through the towers with glowing "Road to Home" light trail. |
| **2** | `#art-deco` | `section ui-dark ui-background shade-container` | *"The new Art Deco era"* — The search for a new expression of the timeless style led to the birth of ERA. *"Art de vivre in a place of art."* |
| **—** | `#cinematic-rotation-section` | `section section--no-overflow ui-dark` | Scroll-driven 360-degree photorealistic building rotation displaying real-time azimuth angle. |
| **—** | `#cinematic-zoom-section` | `section section--no-overflow ui-dark` | Macro architectural facade deep-zoom (1.0x to 2.4x) inspecting stepped limestone reliefs and portal arches. |
| **3** | `#architecture` | `section ui-dark ui-background` | *"A spirited addition to city's cityscape, the ERA towers"*, Grigorios Gavalidis (founder of GAFA bureau) interview and quote. |
| **4** | `#joy` | `section section--no-overflow ui-dark ui-background` | *"Joys of every day"* — 5-item interactive slide showcase with authentic times: *4 min walk to embankment, 6 min walk to House of Music, 7 min walk to park, 7 min walk to Paveletskaya Plaza, 18 min ride to food market*. |
| **5** | `#location` | `section ui-dark ui-background` | Interactive 3D urban map of Danilovsky District and Derbenevskaya Quay with clickable landmark pins. |
| **6** | `#touch` | `section section--no-overflow ui-dark ui-background` | *"A touch of sophistication"* — English landscape courtyard and private spa wellness sanctuary. |
| **7** | `#interiors` | `section section--no-overflow ui-light ui-background` | *"Интерьеры: Getting to the heart of the matter"* — HAAST-designed grand lobby and live ceiling height metric (`5.89 m`). |
| **8** | `#plans` | `section apartments ui-dark` | *"Apartments: Select by criteria / Visual Selection"* — Interactive residence catalog with bedrooms and tower filtering. |
| **9** | `new-era` | `section section--no-overflow new-era ui-dark ui-background` | *"A place where life becomes art: A new ERA for the city, a new chapter in your life."* Request a call action. |
| **10**| `#contacts` | `section section--no-overflow ui-dark ui-background footer` | Tekta Group sales office (Svezhiy Veter Business Center, Derbenevskaya 15B), Article 437 public offer notice, © Tekta Group, *"Website by Vide Infra"*. |

---

## 🚀 Execution & Preview

- **Local Preview Server**: `http://localhost:5173/`
- **Build Status**: Verified with `npm run build` (zero TypeScript errors, bundled assets locally stored in `public/assets/images/`, 0 external dependencies).
