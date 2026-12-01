// Kebun Senja — input mouse dan keyboard.
// Klik petak = pakai alat yang dipilih; klik panel kanan = beli benih /
// pilih alat; tombol = akhiri hari, jeda, bisu, ulang.

import { CROPS, GRID_COLS, GRID_GAP, GRID_ROWS, GRID_X, GRID_Y, PLOT_H, PLOT_W } from './config.js';
import { buySeed, endDay, harvest, plant, water } from './plants.js';
import { isReady } from './state.js';
import { setMuted, sfx } from './audio.js';

// Kotak-kotak antarmuka yang bisa diklik, dihitung render.js dan dibagikan
// lewat objek `zones` (lihat main.js): { seeds: [{id,x,y,w,h}], tools, endDay }.
export function plotAt(x, y) {
  const col = Math.floor((x - GRID_X) / (PLOT_W + GRID_GAP));
  const row = Math.floor((y - GRID_Y) / (PLOT_H + GRID_GAP));
  if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return -1;
  const px = GRID_X + col * (PLOT_W + GRID_GAP);
  const py = GRID_Y + row * (PLOT_H + GRID_GAP);
  if (x < px || x > px + PLOT_W || y < py || y > py + PLOT_H) return -1;
  return row * GRID_COLS + col;
}

function inside(x, y, r) {
  return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

// Aksi klik di kanvas. `zones` datang dari render terakhir.
export function click(state, x, y, zones) {
  if (state.over) return 'Tahun selesai — tekan R untuk mulai lagi.';
  // Panel kanan: beli benih.
  if (zones && zones.seeds) {
    for (const z of zones.seeds) {
      if (inside(x, y, z)) {
        const msg = buySeed(state, z.id);
        if (msg) {
          if (msg.startsWith('Membeli')) sfx.coin();
          else sfx.error();
          return msg;
        }
      }
    }
  }
  // Toolbelt bawah: pilih alat/benih.
  if (zones && zones.tools) {
    for (const z of zones.tools) {
      if (inside(x, y, z)) {
        state.tool = z.id;
        return z.id === 'can'
          ? 'Alat: penyiram. Klik petak untuk menyiram.'
          : z.id === 'harvest'
            ? 'Alat: keranjang panen. Klik tanaman matang.'
            : `Benih: ${CROPS[z.id].name}. Klik petak kosong untuk menanam.`;
      }
    }
  }
  // Tombol akhiri hari.
  if (zones && inside(x, y, zones.endDay)) {
    const msg = endDay(state);
    sfx.day();
    return msg;
  }
  // Petak kebun.
  const index = plotAt(x, y);
  if (index >= 0) {
    const plot = state.plots[index];
    if (plot.crop && isReady(plot)) {
      const msg = harvest(state, index);
      if (msg) {
        sfx.harvest();
        sfx.coin();
        return msg;
      }
    }
    if (state.tool === 'can') {
      const msg = water(state, index);
      if (msg) sfx.water();
      return msg;
    }
    if (state.tool === 'harvest') {
      return plot.crop ? 'Tanaman ini belum matang — siram tiap hari.' : 'Petak ini kosong.';
    }
    const msg = plant(state, index);
    if (msg) {
      if (msg.startsWith('Menanam')) sfx.plant();
      else sfx.error();
      return msg;
    }
    return plot.crop ? 'Petak ini sudah ditanami.' : null;
  }
  return null;
}

// Hover: petak mana yang sedang ditunjuk mouse.
export function hover(state, x, y) {
  state.hover = plotAt(x, y);
}

// Keyboard: 1-4 benih, 5/Q siram, 6/E panen, N akhiri hari, P jeda, M bisu, R ulang.
export function key(state, code, onReset) {
  const map = { Digit1: 'bayam', Digit2: 'wortel', Digit3: 'tomat', Digit4: 'labu' };
  if (map[code]) {
    state.tool = map[code];
    return `Benih: ${CROPS[map[code]].name}. Klik petak kosong untuk menanam.`;
  }
  if (code === 'Digit5' || code === 'KeyQ') {
    state.tool = 'can';
    return 'Alat: penyiram. Klik petak untuk menyiram.';
  }
  if (code === 'Digit6' || code === 'KeyE') {
    state.tool = 'harvest';
    return 'Alat: keranjang panen. Klik tanaman matang.';
  }
  if (code === 'KeyN') {
    const msg = endDay(state);
    sfx.day();
    return msg;
  }
  if (code === 'KeyP') {
    state.paused = !state.paused;
    return state.paused ? 'Jeda. Tekan P lagi untuk lanjut.' : 'Lanjut berkebun!';
  }
  if (code === 'KeyM') {
    state.muted = !state.muted;
    setMuted(state.muted);
    return state.muted ? 'Suara dimatikan.' : 'Suara dinyalakan.';
  }
  if (code === 'KeyR') {
    onReset();
    return 'Kebun baru dimulai!';
  }
  return null;
}
