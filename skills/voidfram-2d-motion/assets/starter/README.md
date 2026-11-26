# Voidfram-2D-motion hybrid technical starter

Requires Node.js 22, npm, and a Chromium environment supporting WebGL (software WebGL may work). Python 3.10+ is optional for manifest checks. FFmpeg/ffprobe are optional system tools, not bundled. Review Remotion license eligibility before use: https://www.remotion.dev/docs/license/faq.

From this directory, after approving dependency and browser downloads:

```sh
npm install
npx playwright install chromium
npm test
npm run check
npm run build
npm start
```

Preview at http://127.0.0.1:9000; play or scrub. Stop the preview if desired. Then:

```sh
npm run capture
npm run verify:frames
npm run studio
```

Choose Lantern in Remotion Studio. Stop Studio and run:

```sh
npm run render
npm run render:graphics
```

The first writes `output/lantern.mp4` from the 192 PixiJS frames; the second writes `output/graphics.mp4`, an independent React/SVG typography proof. Inspect the actual video, frame count, resolution, FPS, duration and blank face. Optional `ffprobe -v error -show_streams -show_format -of json output/lantern.mp4`.

Capture refuses to overwrite `public/frames` or `public/frames-staging`. Archive generated files before re-running. Browser startup may require Chromium OS dependencies or graphics driver changes; do not disable system security or assume WebGL is always available. Remotion may download its own browser. See engine guide for alternate FFmpeg-only export. This is a silent 192-frame landscape proxy, not final artwork or a complete motion library. No foot-locking or integrated IK claim. No automatic visual pass claim.
