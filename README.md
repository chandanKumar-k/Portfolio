# Chandan Kumar K · Software portfolio

I study computer science at PES University in Bengaluru. My projects explore how software handles competing requests, matches riders with drivers and catches bugs before a merge.

<img src="source/public/desk.webp" alt="Pixel art of a programming desk at night with a sleeping ginger cat" width="540">

## Open the portfolio

Download [index.html](./index.html) using GitHub’s raw file download button. Open the saved file in Chrome or Edge. You can also clone this repository and double-click the root `index.html`.

The standalone edition includes the fonts, illustrations, demos, résumé and certificate. External project and pull request links need internet access. This repository is private. The HTML contains personal documents, so review them before sharing the file.

## Try the demos

| Project | What to explore |
| --- | --- |
| [GhostMerge](https://github.com/chandanKumar-k/GhostMerge) | Compare two branches with a trial merge and see why the combined code can fail. |
| [Bengaluru Ride Dispatch](https://github.com/chandanKumar-k/Bengaluru-Ride-Dispatch) | Choose **Batch mode** and **Load sample** to compare pickup times. Ask Milo how rain affects the fare. |
| [LastSeat](https://github.com/chandanKumar-k/LastSeat) | Change the number of requests competing for one seat and inspect the waitlist. |
| [DriveDesk](https://github.com/chandanKumar-k/DriveDesk) | Raise the CGPA to 8.0 or above and choose **Verify as officer** to see the eligibility change. |

The demos run in the browser. Follow the project links for the full implementations.

Use the theme switch in the header to change between light and dark. In **About me**, expand **Certifications, workshops & hackathons** and select **View certificate** beside the Gemini for Bharat Challenge.

## Develop locally

Use Node.js 24 and npm. Run these commands from the repository root in PowerShell or a terminal.

```sh
cd source
npm ci
npm run dev
```

Open the local address printed by Vite. The React components live in `src/main.tsx` and `src/demos.tsx`. The styles live in `src/style.css` and `src/panels.css`. Images, documents and the ride simulator live in `public/`.

## Verify a change

From the repository root, run the release checks and build the editable project.

```sh
node --test verify.mjs
cd source
npm run build
npm run preview
```

The checks verify the reviewed file’s SHA-256, inline scripts, embedded assets and certificate placement. The build type-checks the React source and writes to `source/dist/`. It leaves the reviewed root file untouched. Treat changes to the standalone HTML as a separate release and update the expected hash only after reviewing the replacement.
