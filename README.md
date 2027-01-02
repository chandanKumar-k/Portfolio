# Chandan Kumar K · Horizon

I study computer science at PES University in Bengaluru. This portfolio lets you try four engineering problems in the browser, from matching rides across a city to deciding who gets the last seat.

![Horizon entrance at night, with a luminous ring above a mountain lake](./horizon.jpg)

## Open the portfolio

Download [index.html](./index.html) with GitHub’s **Download raw file** button and open it in Chrome or Edge. If you cloned this repository, double-click the root `index.html`. The page contains the artwork, fonts, demos, résumé and certificate. Only external links need an internet connection.

Select **Enter portfolio** to travel through the orbit and star field. **Esc** skips the flight. Use the sun or moon to change themes. Under **Work**, swipe or select a project, then choose **Run demo**. You can pause any animated preview. With reduced motion enabled, the gallery opens without the flight and the previews start paused.

![Selected work in day mode, showing Bengaluru traffic and a metro train](./gallery.jpg)

## Try the demos

| Project | Try this |
| --- | --- |
| [Bengaluru Ride Dispatch](https://github.com/chandanKumar-k/Bengaluru-Ride-Dispatch) | Choose **Batch mode** and **Load sample** to compare pickup times. Ask Milo how rain affects the fare. |
| [GhostMerge](https://github.com/chandanKumar-k/GhostMerge) | Combine two discounts on a ₹100 order and see how two passing branches can fail together. |
| [LastSeat](https://github.com/chandanKumar-k/LastSeat) | Send 50 requests for one seat, cancel the winning ticket and watch the next person move off the waitlist. |
| [DriveDesk](https://github.com/chandanKumar-k/DriveDesk) | Raise the CGPA to 8.0 or above and choose **Verify as officer** to see when eligibility changes. |

The demos use local examples. The linked repositories contain the full projects. Open **About → Certifications, workshops & hackathons** to see the Gemini for Bharat participation certificate. The top bar has a **Résumé** download.

## Run the React app

Use Node.js 24 and npm. From the repository root, run these commands in PowerShell or a terminal.

```sh
cd source
npm ci
npm run dev
```

Open the URL printed by Vite. Stop the server with Ctrl+C. The [source guide](./source/README.md) maps the React components, Canvas scenes, WebGL reflections and styles.

## Build and check the standalone edition

From the repository root, after installing dependencies, run the following.

```sh
npm --prefix source run build
node standalone.mjs
node --test verify.mjs
```

The build type-checks the app and creates `source/dist/`. The packaging script replaces the root `index.html` with a self-contained copy. The five checks cover the reviewed file’s SHA-256, inline scripts and styles, embedded files, scene labels and certificate placement. If you change the release, review it in a browser before updating the expected hash.

[Third-party notices](./source/public/THIRD-PARTY.txt)
