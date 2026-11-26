# Voidfram-2D-motion

**AI-powered cinematic 2D animation skill for coding agents.**

Create original faceless storytelling animation for YouTube, TikTok, and Shorts with PixiJS, Remotion, React, TypeScript, SVG, and optional system FFmpeg. All characters must have no eyes or mouths. A portable Agent Skills package and technical starter, not a turnkey text-to-film service.

## Showcase

The repository includes two reproducible technical demo compositions, **The Last Lantern** (PixiJS + Remotion) and **Graphics** (React + SVG in Remotion). No rendered previews are included yet. See [Showcase](showcase/README.md) to generate verified GIFs and publish them here. Demo artwork is a technical proxy, not final cinematic quality.

## Quick installation

Once this repository has been published at the following address, run:

```sh
npx skills add https://github.com/amzan/Voidfram-2D-motion --skill voidfram-2d-motion -a antigravity -g
```

Restart Antigravity and ask the agent to use `voidfram-2d-motion`. This name is distinct from the legacy `voidframe` skill. It can coexist without overwriting it. For other agents, use the appropriate supported Skills CLI agent identifier or the bundled Python installer. For example:

```sh
python scripts/install.py --agent codex --workspace /path/to/production
```

The installer refuses overwrites. For agents without native discovery, explicitly ask them to read [SKILL.md](skills/voidfram-2d-motion/SKILL.md) and its references. Skill installation does not install engine dependencies. Agent-specific discovery and activation for this new package remain unverified.

## Engine modes

- `pixijs`: deterministic character scenes, environment and camera motion; optional FFmpeg encoding.
- `remotion`: React/SVG motion graphics and frame-based video composition.
- `hybrid`: capture PixiJS frames with Playwright, validate the sequence, compose and render with Remotion.

## First request

> Activate the voidfram-2d-motion skill. Use hybrid engine mode and motion-proof production mode. Create an original eight-second cinematic scene of a faceless traveler discovering warm light behind a door. All characters must have no eyes or mouths. Use 24 fps, expressive body acting, original artwork, layered environments and motivated camera movement. Inspect dependencies before installing. Deliver editable source and verified media if rendering is available. Report quality limitations accurately.

## Technical starter

From the repository root:

```sh
cd skills/voidfram-2d-motion/assets/starter
npm install
npx playwright install chromium
npm test
npm run check
npm run build
npm start
```

Open http://127.0.0.1:9000. Stop the preview before running the capture and export commands below. Review Remotion licensing before use.

```sh
npm run capture
npm run verify:frames
npm run render
npm run render:graphics
```

The outputs are `output/lantern.mp4` and `output/graphics.mp4`. Use `npm run studio` for Remotion Studio. See [starter instructions](skills/voidfram-2d-motion/assets/starter/README.md) for limitations. Node.js 22+, npm and Chromium with working WebGL are required for the bundled starter. Python 3.10+ supports installation and validation. Standalone FFmpeg and ffprobe are optional external tools, not bundled binaries. Install dependencies only with approval.

## Repository contents

- [Portable agent skill](skills/voidfram-2d-motion/SKILL.md) and seven production references.
- [Starter source](skills/voidfram-2d-motion/assets/starter/) with articulated cutout rig, pose sampling, two-link IK math, PixiJS preview, frame capture and validation, and two Remotion compositions.
- [Production templates](skills/voidfram-2d-motion/assets/templates/) and episode manifest validator.
- [Feature inventory](docs/FEATURES.md) distinguishing working code, instructions and future work.
- [Migration and publishing guide](docs/MIGRATION.md).
- Installer, local tests, and root GitHub Actions workflow.

## Verification status

Eleven local tests passed during packaging: five Python structural/installer tests and six Node pose/timeline tests. The npm registry was unreachable (EAI_AGAIN). Dependency-backed TypeScript build, Chromium capture, MP4 render, visual quality, and activation in individual agents remain unverified for this new package. Previous Motion Canvas test results do not apply. Do not present unverified media as a showcase.

## License

The repository source is released under the [MIT License](LICENSE), preserving the legacy copyright notice. Third-party dependencies and assets retain their own licenses. Review the [Remotion license FAQ](https://www.remotion.dev/docs/license/faq) before use. This repository does not bundle third-party reference artwork, music, voices or FFmpeg binaries.
