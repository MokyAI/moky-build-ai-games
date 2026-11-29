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

When the request is really about something else, hand over to the sibling skill instead:

| The user wants to… | Use |
|---|---|
| make a web game (or fix one) so it runs on Moky | moky-build |
| host a finished game's files on Moky | moky-deploy |
| plug a game already on their own site into Moky | moky-link |
| check status, review, stats, reports; update or take down | moky-manage |
| find games to play | moky-find |

## Steps

1. **Start from the template when there is no project yet.** Copy `templates/starter/` (a complete, playable canvas game with sandbox-safe storage) and build on it. With an existing project, read `references/requirements.md` and apply it.
2. **Follow the five rules** — the reasons and fixes are in `references/requirements.md`:
   1. static output with `index.html` at the root (no server code);
   2. relative paths only (`./main.js`, `assets/a.png`; Vite `base: './'`);
   3. storage through `storage.js` (in-memory fallback), never bare `localStorage` / `sessionStorage` / `IndexedDB` / cookies;
   4. every dependency bundled — no CDN scripts, web fonts or analytics;
   5. zip ≤ 100 MB, unpacked ≤ 400 MB and 5,000 files.
3. **Play it from a sub-path**, the way Moky serves it:

   ```bash
   mkdir -p /tmp/moky-check/play && ln -sfn "$PWD/dist" /tmp/moky-check/play/my-game
   (cd /tmp/moky-check && python3 -m http.server 8765)   # open http://127.0.0.1:8765/play/my-game/
   ```

4. **Run the pre-flight check** on the build output and fix every 必须改 (must fix) item; fix the 建议改 (should fix) items unless you're sure they're harmless:

   ```bash
   python3 scripts/moky.py preflight dist
   ```

5. **Prepare the listing:** a 1–30 character title, a 2–200 character intro, one category (动作 射击 跑酷 治愈 休闲 策略 解谜 竞速) and a real-gameplay cover (PNG/JPG/WebP ≤ 2 MB, 1280×720 or 900×1200).
6. Hand over to **moky-deploy** to publish.

## Report back to the user

- what you built or changed, and where the build output is;
- the pre-flight result (copy the ✓ / ✗ / ! lines) and whether you actually played it from the sub-path;
- the listing fields you prepared, and that the next step is moky-deploy.

## If something fails

Pre-flight messages say what to change; `references/requirements.md` has the fix for each rule. If the game needs a back-end or multiplayer server, Moky's cloud deploy can't host it — suggest moky-link (the game stays on the user's own server).

## Safety

- Never print, store or commit the token or password.
- Don't add analytics, trackers or third-party scripts to the user's game.
