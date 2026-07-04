# PTB — 3D Airport Digital Twin (React + react-three-fiber)

A multi-floor 3D digital twin of the Passenger Terminal Building, with a
modeled glass shell over the real CAD floor plans (Levels 1–3) and a live
**lane-congestion simulation** on the departures level.

![levels](public/plans/L3.png)

## Run

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # type-check + production build to dist/
```

> The 3D engine (three.js / react-three-fiber) runs fully offline. The floor
> plans are static PNGs in `public/plans/`, so no network is required at runtime.

## What it does

- **Three stacked floor plates** — L1 Arrivals, L2 Processing, L3 Departures —
  each showing the real plan as a blueprint, wrapped in a modeled envelope
  (hexagonal processor hub, three pier volumes with arched roofs, columns,
  jet bridges, portal canopy).
- **Floor selector** with smooth camera moves; focus a level to ghost the others.
- **Click-to-inspect** 20 components across the floors (check-in, security,
  gates A/B/C, baggage, immigration, lounges, plant…) → info card with live stats.
- **Lane-congestion sim on L3** — agent-based passenger flow
  (Portal → Check-in → Security → Pier → Gate). Corridors glow green→amber→red
  by density; KPIs (throughput, transit time, congestion index) update live.
  Controls: arrival rate, security lanes, check-in desks, walk/sim speed,
  Peak-Surge, heatmap toggle.

## Integrate into your own React app

The twin is a single self-contained component. Copy `src/sim`, `src/state`,
`src/three`, `src/ui`, `src/DigitalTwin.tsx` and `src/styles.css` into your app,
copy `public/plans/*.png` into your `public/`, then:

```tsx
import { DigitalTwin } from './DigitalTwin'

export default function Page() {
  // Give the parent an explicit size; the twin fills it.
  return <DigitalTwin />
}
```

Dependencies: `three`, `@react-three/fiber`, `@react-three/drei`, `zustand`.

### Architecture

```
src/
  sim/geometry.ts   plan nodes, lanes, gates, components, congestion helpers
  sim/engine.ts     framework-agnostic passenger-flow simulation (Engine class)
  state/store.ts    zustand store (view mode, sim params, live KPIs)
  three/            R3F scene: Floors, Shell, Gates, Lanes, Pins, Passengers, CameraRig
  ui/               Sidebar, Hud, InfoCard (HTML overlays)
  DigitalTwin.tsx   <Canvas> + overlays — the reusable export
```

The simulation is decoupled from rendering: `engine.update(dt, params)` advances
state; `SimDriver` ticks it from `useFrame`; `Passengers`/`Lanes` read the engine
and update their meshes. You can drive the same `Engine` headless (e.g. tests).

## Regenerating the floor plans

The blueprints were rendered from the source PDFs with PyMuPDF + Pillow
(grayscale → navy/cyan blueprint, cropped, quantized). Re-run that script and
drop the PNGs into `public/plans/` if the drawings change.
