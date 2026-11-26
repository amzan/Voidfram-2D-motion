# Migration to Voidfram-2D-motion

This is a standalone repository, not a patch to the legacy VOIDFRAME repository. The new skill identifier is `voidfram-2d-motion`. Keep the legacy repository and installed `voidframe` skill intact. Do not copy its .git directory, node_modules, lockfile, generated frames, credentials or Motion Canvas-specific source into the new project.

## 1. Prepare the repository

Extract the standalone ZIP into a new directory. Open that directory in VS Code. The root must contain README.md, LICENSE, AGENTS.md, skills/, scripts/, tests/, docs/, showcase/, and .github/. No nested repository root is required.

## 2. Validate locally (PowerShell)

From the new repository root:

```powershell
python -m unittest discover -s tests -v
cd skills/voidfram-2d-motion/assets/starter
node -v
npm -v
npm install
npx playwright install chromium
npm test
npm run check
npm run build
npm start
```

Preview http://127.0.0.1:9000. Play and scrub; inspect the blank face and articulated motion. Stop the server with Ctrl+C. Run:

```powershell
npm run capture
npm run verify:frames
npm run render
npm run render:graphics
```

Check both MP4 files for expected 1920x1080, 24 fps, eight seconds, readable motion and no unintended blank frames. Audio is not included. Do not claim visual quality or render success without checking the files. Review [showcase instructions](../showcase/README.md). Keep package-lock.json after a successful installation; do not copy the legacy lockfile.

## 3. Publish a separate repository

Create an empty repository named `Voidfram-2D-motion` at https://github.com/new. Start private if validation is incomplete. Do not initialize a remote README or license because these are already included. From the starter directory return to the root with `cd ../../../..`. Verify the root with `Get-Location` and `Get-ChildItem`. Then run:

```powershell
git init
git add .
git commit -m "feat: initialize Voidfram-2D-motion"
git branch -M main
git remote add origin https://github.com/amzan/Voidfram-2D-motion.git
git remote -v
git push -u origin main
```

Alternatively use VS Code Source Control: Initialize Repository, stage, commit, then Publish to GitHub (if you have not already created the remote). Check the Actions tab and update README verification status only for real passing tests. The optional manual render workflow requires Remotion license eligibility. Never commit secrets, user episode files, node_modules or full renders.

## 4. Install the new skill

After the repository exists and is accessible:

```powershell
npx skills add https://github.com/amzan/Voidfram-2D-motion --skill voidfram-2d-motion -a antigravity -g
```

Restart Antigravity. Verify the new file at `$env:USERPROFILE\.gemini\config\skills\voidfram-2d-motion\SKILL.md` if the CLI reports that installation directory. Ask the agent to activate the new skill and identify PixiJS, Remotion, and hybrid modes. Do not activate both legacy and new skills for the same production unless needed. For other agents use the bundled installer or compatible Skills CLI options.

## 5. Migrate an episode only when necessary

Keep the old source and rendered master. Copy portable storyboards, asset ledgers, audio cues, owned SVG/PNG assets, and timing into a new episode workspace. Reauthor Motion Canvas nodes, generator functions, and rig bindings in PixiJS/Remotion. Validate frame ranges, review the visual result and re-render. There is no automatic Motion Canvas scene converter.
