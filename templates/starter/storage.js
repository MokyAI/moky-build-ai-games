// moky-safe-storage — Sandbox-safe storage: Moky runs games in a sandboxed iframe where localStorage throws.
// Try real storage once; fall back to memory (saves then last for the session).
const memory = new Map();
let real = null;
try { const k = '__moky_probe__'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); real = window.localStorage; } catch (_) { real = null; }

export const store = {
  get(key, fallback = null) {
    try { const v = real ? real.getItem(key) : memory.get(key); return v == null ? fallback : JSON.parse(v); } catch (_) { return fallback; }
  },
  set(key, value) {
    const v = JSON.stringify(value);
    try { if (real) real.setItem(key, v); else memory.set(key, v); } catch (_) { memory.set(key, v); }
  },
};
