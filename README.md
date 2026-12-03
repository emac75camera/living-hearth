# The Living Hearth

An illustrated, browser-based fireplace and development journal. Flames are drawn live to a canvas from a moving, overlapping heat field; drifting embers, pause, intensity control, reduced-motion behavior, and hidden-tab suspension are included. This is an illustrative simulation, not a fluid/combustion model.

## Run locally

Requires Node.js 18 or later and npm. From the project directory:

```sh
npm install
npm run dev
```

Open the local address printed by Vite. Stop the server with Ctrl+C. To create a production build and preview it:

```sh
npm run build
npm run preview
```

The generated `dist/` contains static files for a web server. For GitHub Pages at a repository subpath, configure Vite's `base` to `/<repository-name>/` before building. Publishing to GitHub or GitHub Pages is a separate step; this package does not create a repository.

## How it works

`src/App.tsx` contains the simulation and journal; `src/style.css` draws the hearth; `src/photos/` contains actual development captures. This standalone version replaces Sones-specific page components with simple local React components in `src/components.tsx`; the simulation and assets come from the hosted prototype. The standalone layout will differ slightly from the Sones-hosted version.

The browser's `crypto.getRandomValues` supplies numbers when available, with `Math.random` as a fallback. Neither guarantees true physical randomness, and a procedural simulation cannot promise mathematically unique frames forever. The project has no sound or saved settings and has not been benchmarked on a physical phone.

Hosted prototype and journal: https://sones.ai/f/9gijo08lgbl6-the-living-hearth

## Realism prototype (December 3)

The second generation replaces the illustrated scene with an AI-generated still background of logs, coals, grate and brick. The flames are generated live and layered over it, not a video. Fireplace view uses the Fullscreen API where supported, with an in-page fallback and an exit control; Escape exits. This is still an approximation: the background does not change with the fire, the fire may look soft or disconnected, and extended runtime/mobile performance have not been measured.
