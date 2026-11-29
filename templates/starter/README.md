# Starter: Star Catch

A complete, playable canvas game that already follows every Moky rule: relative paths, `storage.js` instead of bare `localStorage`, no external requests, mouse + touch + keyboard, scales to the window.

```bash
SKILL=~/.claude/skills/moky-build          # wherever this skill lives
cp -R "$SKILL/templates/starter" my-game && cd my-game
python3 -m http.server 8765                # play at http://127.0.0.1:8765/
python3 "$SKILL/scripts/moky.py" preflight .   # should print ✓ with no must-fix items
```

No build step: the folder itself is what you deploy. Replace the drawing and rules with your own game; keep `storage.js`.
