import { store } from './storage.js';

const cv = document.getElementById('game'), ctx = cv.getContext('2d');
const scoreEl = document.getElementById('score'), bestEl = document.getElementById('best'), overlay = document.getElementById('overlay');
let W = 0, H = 0, dpr = 1, items = [], player = { x: 0.5, w: 90 }, score = 0, alive = false, last = 0, spawn = 0, keys = {};

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize); resize();
const showBest = () => { const b = store.get('best', 0); bestEl.textContent = b ? `Best ${b}` : ''; };
showBest();

addEventListener('pointermove', (e) => { player.x = e.clientX / W; });
addEventListener('pointerdown', (e) => { player.x = e.clientX / W; });   // a tap moves the paddle too (touch screens)
addEventListener('keydown', (e) => { keys[e.key] = true; });
addEventListener('keyup', (e) => { keys[e.key] = false; });
document.getElementById('start').addEventListener('click', () => { items = []; score = 0; scoreEl.textContent = '0'; alive = true; overlay.hidden = true; last = performance.now(); requestAnimationFrame(loop); });

function loop(t) {
  if (!alive) return;
  const dt = Math.min(0.05, (t - last) / 1000); last = t;
  if (keys.ArrowLeft) player.x -= dt * 0.9; if (keys.ArrowRight) player.x += dt * 0.9;
  player.x = Math.max(0.05, Math.min(0.95, player.x));
  spawn -= dt; if (spawn <= 0) { spawn = 0.55; items.push({ x: Math.random() * 0.9 + 0.05, y: -20, rock: Math.random() < 0.28, v: 160 + score * 3 }); }
  const px = player.x * W, py = H - 60;
  for (const it of items) it.y += it.v * dt;
  for (const it of items) {
    if (it.y > py - 14 && it.y < py + 14 && Math.abs(it.x * W - px) < player.w / 2) {
      if (it.rock) { alive = false; const best = Math.max(store.get('best', 0), score); store.set('best', best); showBest(); overlay.hidden = false; overlay.querySelector('h1').textContent = `Score ${score}`; }
      else { score += 1; scoreEl.textContent = String(score); }
      it.y = H + 99;
    }
  }
  items = items.filter((it) => it.y < H + 40);
  ctx.fillStyle = '#0f1424'; ctx.fillRect(0, 0, W, H);
  for (const it of items) { ctx.fillStyle = it.rock ? '#8a8f9e' : '#ffd36e'; ctx.beginPath(); ctx.arc(it.x * W, it.y, it.rock ? 16 : 12, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#22b8a6'; ctx.fillRect(px - player.w / 2, py, player.w, 14);
  requestAnimationFrame(loop);
}
