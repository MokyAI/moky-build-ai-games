# Moky game requirements

Moky serves every cloud-deployed game as static files at `https://clawapps.cn/play/NAME/`, inside a sandboxed iframe, behind a sign-in. These rules follow from that.

## 1. Static output, `index.html` at the root

Only static files are hosted: HTML, JS, CSS, images, audio, models, wasm. No server code, no PHP, no Node server. Deploy the **build output** (`dist/`, `build/`), not the source folder — `index.html` must sit at the top of what you zip.

## 2. Relative paths only

The game lives under `/play/NAME/`, not at the domain root, so `/assets/a.png` points at the wrong place.

| Wrong | Right |
|---|---|
| `<script src="/main.js">` | `<script src="./main.js">` |
| `url(/img/bg.png)` | `url(img/bg.png)` |
| `fetch('/levels/1.json')` | `fetch('levels/1.json')` |

Vite: `export default { base: './' }`. Create React App: `"homepage": "."`. Webpack: `output.publicPath = ''`.

## 3. Storage is unavailable — use an in-memory fallback

The sandbox has no same-origin storage: touching `localStorage`, `sessionStorage`, `indexedDB` or `document.cookie` throws. Use `templates/starter/storage.js`, which tries real storage and falls back to memory:

```js
import { store } from './storage.js';
store.set('best', 120);
const best = store.get('best', 0);
```

If you write your own wrapper, put the comment `moky-safe-storage` in that file so `preflight` knows the access is guarded. Saves therefore last for the session only. Keep progress short, or let the player copy a save code.

## 4. Bundle every dependency

No CDN `<script>` tags, Google Fonts, analytics, ads or external APIs — they may be blocked and make the game hang on load. Install libraries through npm and bundle them, or copy the files into the project; self-host fonts.

## 5. Size limits

- zip ≤ 100 MB (large packages can take about five minutes to go live);
- unpacked ≤ 400 MB and ≤ 5,000 files.

Compress textures (WebP/KTX2), audio (Ogg/MP3 at 96–128 kbps) and drop source maps.

## 6. Other things that don't work

- `window.open` and links that open new windows;
- requesting camera / microphone / geolocation;
- `new Worker('worker.js')` — create workers from a Blob instead;
- calling Moky's own `/api/` from the game, or `fetch(…, { credentials: 'include' })` (no sign-in is ever sent);
- any single file over 100 MB.

`alert` / `confirm` / `prompt` do work, but drawing your own dialogs looks better.

## 7. Make it feel good on Moky

- Works with mouse **and** touch; scales to the window (`resize` + `devicePixelRatio`).
- Starts within a few seconds; show progress while loading big assets.
- Sound starts muted or after the first tap (browsers block autoplay with sound).
- The cover is a real frame of gameplay, not a logo.

Pre-flight flags `window.open`, camera / microphone / geolocation, file-path Workers, `credentials: 'include'`, files over 100 MB, and estimates the real zip size for large builds.

## Check it

```bash
python3 scripts/moky.py preflight dist
```

| Message | Meaning |
|---|---|
| 必须改 / must fix | Deploy will fail or the game won't load — fix before deploying (`deploy` refuses to continue) |
| 建议改 / should fix | Likely broken inside the sandbox — fix unless you know it's guarded |
