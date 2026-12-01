// Kebun Senja — titik masuk game: loop render, input, partikel.
// Dimainkan dengan mouse dan keyboard di desktop browser, tanpa network.

import { CANVAS_H, CANVAS_W, GRID_COLS, GRID_GAP, GRID_X, GRID_Y, PLOT_H, PLOT_W } from './config.js';
import { newState } from './state.js';
import { render } from './render.js';
import { click, hover, key } from './input.js';
import { applyShot } from './shots.js';
import { setMuted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const seed = Number.parseInt(params.get('seed') ?? '1', 10) || 1;
const shot = params.get('shot') ?? '';

let state = newState(seed);
if (shot) applyShot(state, shot);
setMuted(state.muted);

// Partikel ringan: tetes air saat menyiram, kilau saat panen.
const particles = [];
function burst(x, y, color, n, spread = 3) {
  for (let i = 0; i < n; i++) {
    particles.push({
      x: x + (Math.random() - 0.5) * 24,
      y: y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * spread,
      vy: 1 + Math.random() * 2,
      age: 0,
      life: 0.5 + Math.random() * 0.4,
      color,
      r: 2 + Math.random() * 2.5,
    });
  }
}

let zones = { seeds: [], tools: [], endDay: null };

function toCanvas(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * CANVAS_W,
    y: ((ev.clientY - rect.top) / rect.height) * CANVAS_H,
  };
}

function plotCenter(index) {
  const col = index % GRID_COLS;
  const row = Math.floor(index / GRID_COLS);
  return {
    x: GRID_X + col * (PLOT_W + GRID_GAP) + PLOT_W / 2,
    y: GRID_Y + row * (PLOT_H + GRID_GAP) + PLOT_H / 2,
  };
}

canvas.addEventListener('mousemove', (ev) => {
  const { x, y } = toCanvas(ev);
  hover(state, x, y);
});

canvas.addEventListener('click', (ev) => {
  const { x, y } = toCanvas(ev);
  const before = state.tool;
  const msg = click(state, x, y, zones);
  if (msg) {
    state.message = msg;
    // Partikel sesuai aksi: siram = biru, panen = emas.
    if (msg.startsWith('Menyiram')) {
      const c = plotCenter(state.gardener.plot);
      burst(c.x + 20, c.y - 10, '#7ec8ff', 12);
    } else if (msg.startsWith('Panen')) {
      const c = plotCenter(state.gardener.plot);
      burst(c.x, c.y, '#ffd23e', 14);
    }
  }
  void before;
});

window.addEventListener('keydown', (ev) => {
  if (ev.code === 'Space') ev.preventDefault();
  const msg = key(state, ev.code, () => {
    state = newState(seed);
    if (shot) applyShot(state, shot);
    particles.length = 0;
  });
  if (msg) state.message = msg;
});

// Untuk play-test dan screenshot driver.
window.__kebun = {
  get state() {
    return state;
  },
  get zones() {
    return zones;
  },
};

function frame(now) {
  const t = now / 1000;
  if (!state.paused) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += 1 / 60;
      p.x += p.vx;
      p.y += p.vy;
      if (p.age >= p.life) particles.splice(i, 1);
    }
    zones = render(ctx, state, t, particles);
  }
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
