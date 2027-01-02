# Chandan Kumar K · Horizon

An interactive engineering portfolio built with React, TypeScript, Vite, Tailwind CSS and Framer Motion. The landing scene uses a perspective projection on Canvas 2D and a WebGL shader on the lake. It has separate day and night artwork for wide and portrait screens.

## Local development on Windows

Install Node.js 22.12+ or 24. In VS Code, open the extracted folder that contains package.json. Run these commands in PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. Use Ctrl+C to stop the server. To check TypeScript and preview the optimized output, run the following.

```powershell
npm.cmd run build
npm.cmd run preview
```

## Exploring the portfolio

- Select Enter portfolio or the luminous ring, scroll down, swipe up, or press Page Down. Home returns to the landscape. The camera glides over a star-lit horizon and lands on the current project. Skip animation or Escape ends the flight. Reduced motion goes straight to the gallery with the previews paused.
- The gallery supports swipe, project tabs and previous or next controls. Use the top-right pause button to stop or resume the preview. The previews use simulated data and pause off screen or behind the demo. Run demo opens an interactive example. The Ride Dispatch simulator includes the offline Milo guide. The other three examples illustrate specific behaviors with local data.
- About includes the HID hackathon result and an expandable list of certifications. The résumé is available from the top bar.
- The moon or sun changes the scene. Where local storage is available, the browser remembers the choice.

## Editing

- src/main.tsx contains the navigation, gallery, project links, background, credentials and contact information.
- src/Horizon.tsx connects the scene, input events and camera motion. src/gate.ts projects the orbiting light and particle paths. src/Water.tsx handles water reflection. With WebGL disabled the scene keeps the underlying image.
- src/demos.tsx contains the featured project descriptions and demos. public/dispatch.html is the self-contained dispatch simulation.
- src/style.css and src/demo.css control the layout and themes.
- src/scenes/Orbit.ts renders the second act of the entrance. LiveScene.tsx manages the drawing clock for City.ts, Merge.ts, Theatre.ts, and Desk.ts. The active preview is also the landing frame of the portal.
- The landscape backgrounds are generated imagery. The landscape figure is illustrative. The contact details, PDF résumé and participation certificate are personal material. Check them before making the site public.
- Bundled library and font notices are in public/THIRD-PARTY.txt.
