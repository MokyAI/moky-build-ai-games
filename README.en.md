# moky-build-ai-games · build AI games that publish cleanly on Moky

**English** | [中文](README.md)

When you vibe-code a web game, what breaks on a real host is rarely the gameplay — it's habits that work on your laptop: absolute paths, `localStorage`, CDN scripts. This skill has your agent follow Moky's rules from the first line, gives it a playable starter, and checks the build locally before you publish.

> **For AI coding agents:** use this when the user is making a web game to publish on Moky, or when a game breaks or won't deploy there. Steps in [`SKILL.md`](SKILL.md); full rules in [`references/requirements.md`](references/requirements.md). Hand over to [moky-deploy-ai-games-free](https://github.com/MokyAI/moky-deploy-ai-games-free) to publish.

## Install

```bash
git clone https://github.com/MokyAI/moky-build-ai-games.git ~/.claude/skills/moky-build
```

## Sign in first (every Moky skill requires it)

Register at https://moky.com.cn, then run `export MOKY_TOKEN="$(python3 scripts/moky.py token)"` **yourself** and give only the token to your agent.

## Five rules

1. Static files with `index.html` at the root (no server code).
2. Relative paths only (Vite: `base: './'`).
3. Storage through `storage.js` (`localStorage` throws in the sandbox; it falls back to memory).
4. Bundle every dependency — no CDNs, web fonts or analytics.
5. Zip ≤ 100 MB; unpacked ≤ 400 MB and 5,000 files.

## Starter

[`templates/starter/`](templates/starter/) is a complete "Star Catch" game that already follows every rule — no build step, copy it and make it yours.

## Pre-flight check

```bash
python3 scripts/moky.py preflight dist
```

Must-fix items block `deploy`; should-fix items don't, but the game may misbehave inside Moky's sandbox.

## The Moky skill family (build → check → publish → grow)

| Repo | What it does |
|---|---|
| [moky-build-ai-games](https://github.com/MokyAI/moky-build-ai-games) | Build: requirements, starter template, pre-flight check |
| [moky-deploy-ai-games-free](https://github.com/MokyAI/moky-deploy-ai-games-free) | Publish: free cloud deploy |
| [moky-release-ai-games-free](https://github.com/MokyAI/moky-release-ai-games-free) | Publish: link a game on your own site, free |
| [moky-manage-my-games](https://github.com/MokyAI/moky-manage-my-games) | Grow: status, review, reports, updates, take-down |
| [moky-find-ai-games](https://github.com/MokyAI/moky-find-ai-games) | Find AI games |
| [moky-skills](https://github.com/MokyAI/moky-skills) | Every skill in one place |

## Contact

hi@moky.ai
