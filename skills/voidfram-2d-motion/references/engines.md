# PixiJS, Remotion and FFmpeg

PixiJS v8 is the primary 2D scene renderer, not a complete animation editor. Use Container hierarchies, Graphics, Sprite, Assets, masks, filters, mesh deformation and custom shaders where supported. Rig pivots, IK, pose timing and camera logic are authored in TypeScript. Use original SVG paths, layered PNG artwork and authored silhouette swaps. The demo contains an original blank-head SVG and primitive proxy body; replace these for final art. Do not promise cinematic quality just because a GPU renderer is present.

## Deterministic frame contract
Use absolute integer frame indices [0, duration_frames) and t = frame / fps. Sample each shot from immutable pose data; do not accumulate deltas, use Date.now(), uncontrolled random or live tickers during export. Use seeded particles, explicit camera transforms and layer ordering. Preview may use requestAnimationFrame only to choose an integer frame. PixiJS v8 Application.init is async; wait for Assets.load and readiness, stop the ticker and render explicitly. Export PNG using an initialized WebGL renderer with preserveDrawingBuffer enabled. Playwright browser dependencies and GPU/software WebGL support vary by machine. Never silently replace a failed capture with blank images.

## Hybrid bridge
The starter uses a local Vite preview and Playwright capture script to write `public/frames/frame000000.png` onward. It checks the expected frame count and dimensions and writes through a staging folder. Verify the PNG sequence with `npm run verify:frames` before Remotion. Remotion `Img` + `staticFile` + `useCurrentFrame` reads the exact frame number; `Sequence` can place each shot on the edit timeline. Keep dimensions, FPS, color space and timing aligned. Add original React/SVG typography, subtitles, transitions or approved audio in Remotion, not duplicate effects already baked into PixiJS. For long episodes, prefer shot-level cached video intermediates after validating frame boundaries; never load a whole episode of full-resolution PNGs into memory. For a transparent overlay use an explicitly tested alpha-preserving format, not H.264.

## Commands (from copied starter)
- `npm install` after approval; `npx playwright install chromium` after approval.
- `npm test`, `npm run check`, `npm run build` validate code, not a movie.
- `npm start` opens PixiJS preview at http://127.0.0.1:9000.
- `npm run capture` starts its own local capture server on port 9010, creates 192 PNGs, and refuses to overwrite an existing sequence.
- `npm run verify:frames` checks sequence completeness, size and distinct file hashes; this is not visual QC.
- `npm run studio` opens Remotion Studio; `npm run render` exports the Lantern composition after frame capture; `npm run render:graphics` exports the standalone React/SVG proof without Pixi frames.
- Optional system FFmpeg: `ffmpeg -framerate 24 -start_number 0 -i public/frames/frame%06d.png -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart output/pixi.mp4` (create output first). Use ffprobe to inspect actual export.

Pin aligned Remotion package versions and commit a lockfile after successful install. Respect upstream licensing and verify eligibility before commercial use. Standalone FFmpeg is not bundled. Never add secrets or generated media to the repository. The sample is landscape; vertical production requires re-staging and consistent changes to manifest, scene, capture and composition dimensions.

Docs: https://pixijs.com/8.x/guides/components/application | https://remotion.dev/docs/render | https://remotion.dev/docs/license/faq | https://playwright.dev/docs/intro | https://ffmpeg.org/documentation.html
