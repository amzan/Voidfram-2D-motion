# Feature inventory

## Bundled implementation

| Component | Current scope |
| --- | --- |
| Agent skill | English SKILL.md; seven reference guides; six production modes and three engine modes |
| PixiJS | Browser preview, play/pause, frame scrubber, scene graph and simple layered alley |
| Character rig | Hierarchical cutout body, articulated limbs, head rotation and scarf rotation; SVG blank head |
| Motion math | Named idle, step A/B, passing, hesitation, reach, resolve, grief and recoil poses; interpolation, deterministic timeline, standalone two-link IK utility |
| Frame pipeline | Playwright Chromium capture of 192 numbered PNG frames; dimension, sequence and hash validation |
| Remotion | Lantern frame-sequence composition; independent Graphics composition with React/SVG and animated text |
| Templates | Episode manifest, shot plan, character bible, asset ledger, audio cue sheet and QC report |
| Validation | Manifest validator; Python skill/installer tests; Node pose/IK/timeline tests |
| Delivery | H.264/MP4 instructions, optional external FFmpeg/ffprobe, English showcase guide, root CI |

## Production instructions (not fully implemented libraries)

- Story direction, storyboard, color script, art direction, continuity, editing and audio planning.
- Faceless character rule: no eyes, no mouths, no lip-sync; emotions through posture and gesture.
- Original artwork, silhouettes, 2D/2.5D staging, cinematic lighting, parallax, purposeful camera movement, weight, contact, secondary motion, action choreography, shaders and particles.
- Six production modes: design-only, motion-proof, review-first, full-production, adapt, review.
- Three engine modes: pixijs, remotion, hybrid.
- Horizontal 1920x1080 and vertical 1080x1920 production guidance (24 fps default). The bundled demos are horizontal only.
- Five quality gates: structure, art, motion, edit and export. Human or vision-capable review is necessary for artistic validation.

## Not yet bundled or verified

- Production-quality character art, integrated foot-locking or IK rig, complete run/jump/combat motion library, mesh deformation and full shader/VFX library.
- Automatic narration generation, complete audio/caption compositor, ready-made animated maps or infographic templates.
- Rendered GIFs/MP4 files, complete cinematic showcase, vertical sample project, and verified cross-agent runtime.
- Dependency installation, TypeScript/Vite build, browser capture and actual MP4 rendering of the new starter still require real testing.
- No Motion Canvas, Blender, Godot, or Grease Pencil dependencies. System FFmpeg is optional and must be available separately if used.

The legacy Motion Canvas starter was tested separately; its test results do not validate this new engine.
