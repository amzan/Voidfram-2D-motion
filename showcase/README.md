# Showcase

No rendered media is bundled. The demo source is a technical proof, not the final cinematic aesthetic. Publish only original, verified renders produced with the skill. Keep user projects, private audio and copyrighted reference materials out of this folder.

## Reproducible technical previews

Run capture and both render commands from the starter as described in the root README. Inspect both actual videos. With system FFmpeg available, run these commands from the repository root (PowerShell or a shell that accepts the quoted arguments):

```sh
ffmpeg -n -i "skills/voidfram-2d-motion/assets/starter/output/lantern.mp4" -filter_complex "fps=12,scale=800:-2:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" -loop 0 "showcase/lantern.gif"
ffmpeg -n -i "skills/voidfram-2d-motion/assets/starter/output/graphics.mp4" -filter_complex "fps=12,scale=800:-2:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" -loop 0 "showcase/graphics.gif"
```

Check GIF playback and size. Only after both files exist, add these links to the root README under Showcase:

```markdown
### The Last Lantern (technical proof)
![PixiJS and Remotion technical animation](showcase/lantern.gif)

### Graphics (technical proof)
![React and SVG motion graphic](showcase/graphics.gif)
```

Full-quality MP4s can be attached to a GitHub Release after approval; keep them outside normal Git history. Planned artistic showcase: The Forgotten Kingdom (hybrid), The Last Warrior (PixiJS), and Echoes of Time (Remotion/SVG). They are production briefs, not existing renders.
