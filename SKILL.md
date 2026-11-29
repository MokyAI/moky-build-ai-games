---
name: moky-build
description: "Build or fix a browser game so it runs and publishes cleanly on Moky (蒙奇大陆): static HTML5 build, relative paths, sandbox-safe storage, size limits, plus a starter template and a local pre-flight check. Requires the user's Moky login token (MOKY_TOKEN). Use this whenever the user wants to make a web game or vibe-code a game for Moky, start a new HTML5 / canvas / Three.js / Phaser game they plan to publish there, or asks why their game breaks or won't deploy on Moky — even before they mention deploying."
compatibility: "Python 3.8+ (standard library only); Node only if the user's project already uses a bundler."
---

# Build a game for Moky

Moky hosts static web games inside a sandboxed iframe at `https://clawapps.cn/play/NAME/`. Most failures come from a handful of habits that work on a laptop but not there: absolute paths, `localStorage`, external CDNs. This skill helps the user build a game that avoids them from the start, and checks the build before it is published.

## Before you start: sign in (required)

Every Moky skill acts on the user's own Moky account, so it needs their login token.

1. The user registers at https://moky.com.cn (phone number + password) if they haven't.
2. Ask the user to run this themselves and hand you only the token — never ask for, type or store their password:

   ```bash
   export MOKY_TOKEN="$(python3 scripts/moky.py token)"
   ```

3. Tokens last 7 days. Keep the token in the `MOKY_TOKEN` environment variable only: never write it to a file, a commit or a log. If a command answers `login_required` (HTTP 401), the token is missing or expired: ask the user to sign in again instead of retrying.

## When to use this skill

- The user wants to make a new web game to publish on Moky, or vibe-code one with you.
- The user has a game that fails on Moky (blank screen, missing assets, save errors) or fails `preflight`.

When the request is really about something else, hand over to the sibling skill instead (skill name → repo to install):

| The user wants to… | Skill | Repo |
|---|---|---|
| make a web game (or fix one) so it runs on Moky | moky-build | MokyAI/moky-build-ai-games |
| host a finished game's files on Moky | moky-deploy | MokyAI/moky-deploy-ai-games-free |
| plug a game already on their own site into Moky | moky-release | MokyAI/moky-release-ai-games-free |
| check status, review, stats, reports; update or take down | moky-manage | MokyAI/moky-manage-my-games |
| find games to play | moky-find | MokyAI/moky-find-ai-games |

Answer the user in their own language; the tool prints Chinese, so translate what you report when the user writes in another language.

## Steps

Paths like `scripts/moky.py` and `templates/starter/` are relative to **this skill's folder** — use the full path when the user's project lives elsewhere (e.g. `python3 ~/.claude/skills/moky-build/scripts/moky.py`).

0. **Check sign-in** with `python3 scripts/moky.py whoami`. Building is local, but every Moky skill starts signed in so the game can be published straight after (moky-deploy).
1. **Start from the template when there is no project yet.** Copy `templates/starter/` into the user's project folder (a complete, playable canvas game with sandbox-safe storage) and build on it. The starter has no build step: the project folder itself is the build output. With an existing project, read `references/requirements.md` and apply it.
2. **Follow the five rules** — the reasons and fixes are in `references/requirements.md`:
   1. static output with `index.html` at the root (no server code);
   2. relative paths only (`./main.js`, `assets/a.png`; Vite `base: './'`);
   3. storage through `storage.js` (in-memory fallback), never bare `localStorage` / `sessionStorage` / `IndexedDB` / cookies;
   4. every dependency bundled — no CDN scripts, web fonts or analytics;
   5. zip ≤ 100 MB, unpacked ≤ 400 MB and 5,000 files.
3. **Play it from a sub-path**, the way Moky serves it. `BUILD` is the build output — `dist/` for bundlers, the project folder itself for the starter:

   ```bash
   mkdir -p /tmp/moky-check/play && ln -sfn "$(cd BUILD && pwd)" /tmp/moky-check/play/my-game
   (cd /tmp/moky-check && python3 -m http.server 8765)   # open http://127.0.0.1:8765/play/my-game/
   ```

   Without a browser, at least serve it this way and confirm every file loads (HTTP 200) and the JS parses — ES modules need `node --input-type=module --check < main.js` (plain `node --check` reports a false error). Then tell the user plainly that it still needs a real playtest.

4. **Run the pre-flight check** on the build output and fix every 必须改 (must fix) item; fix the 建议改 (should fix) items unless you're sure they're harmless:

   ```bash
   python3 scripts/moky.py preflight BUILD
   ```

5. **Prepare the listing:**
   - URL name: lowercase letter first, 3–31 characters of `a-z 0-9 -` (it becomes `clawapps.cn/play/NAME/`; same name later = update);
   - title 1–30 characters; intro 2–200 characters;
   - one category: 动作 action, 射击 shooter, 跑酷 runner, 治愈 cozy, 休闲 casual, 策略 strategy, 解谜 puzzle, 竞速 racing — pick the one a player would search for;
   - a cover, **required on the first deploy**: PNG/JPG/WebP ≤ 2 MB, short side ≥ 480 px, landscape 16:9 (1280×720) or portrait 3:4 (900×1200). Use a real frame of gameplay — take a screenshot if you can render the game, otherwise ask the user for one. If the user isn't around and you can't render, you may draw a cover from the game's own scene (its colours, sprites and layout), but say clearly that it's a drawn stand-in and suggest replacing it with a real screenshot by deploying again. Never publish a logo or blank placeholder.
6. Hand over to **moky-deploy** to publish.

## Report back to the user

- what you built or changed, and where the build output is;
- the pre-flight result (copy the ✓ / ✗ / ! lines; 必须改 = must fix, 建议改 = should fix) and whether you actually played it, or only served and syntax-checked it;
- the listing fields you prepared, and that the next step is moky-deploy.

## If something fails

Pre-flight messages say what to change; `references/requirements.md` has the fix for each rule. If the game needs a back-end or multiplayer server, Moky's cloud deploy can't host it — suggest moky-release (the game stays on the user's own server).

## Safety

- Never print, store or commit the token or password.
- Don't add analytics, trackers or third-party scripts to the user's game.
