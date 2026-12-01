// Kebun Senja — state game: kebun, inventaris, hari dan musim.
// State dibuat polos (plain object) supaya mudah di-reset dan di-screenshot.

import { CROPS, CROP_ORDER, DAYS_PER_YEAR, GRID_COLS, GRID_ROWS, SEASONS, START_COINS, START_SEEDS } from './config.js';

// Satu petak kebun: kosong, atau berisi tanaman.
export function emptyPlot() {
  return { crop: null, growth: 0, water: 0 };
}

export function newState(seed) {
  const plots = [];
  for (let i = 0; i < GRID_COLS * GRID_ROWS; i++) plots.push(emptyPlot());
  return {
    seed,
    day: 1, // hari 1..20 dalam satu tahun
    year: 1,
    coins: START_COINS,
    earnedThisSeason: 0,
    seeds: { ...START_SEEDS },
    harvest: { bayam: 0, wortel: 0, tomat: 0, labu: 0 },
    plots,
    tool: 'can', // 'can' | 'harvest' | crop id
    hover: -1, // index petak di bawah mouse, -1 kalau tidak ada
    gardener: { plot: 7, facing: 1 }, // posisi tukang kebun
    message: 'Selamat datang di Kebun Senja! Pilih benih, tanam, siram, panen.',
    messageUntil: 0,
    over: false, // tahun selesai
    paused: false,
    muted: false,
    stats: { planted: 0, watered: 0, harvested: 0, earned: 0 },
  };
}

// Musim dan hari-ke berapa di musim itu untuk suatu hari (1..20).
export function seasonOf(day) {
  const idx = Math.floor((day - 1) / 5) % SEASONS.length;
  const season = SEASONS[idx];
  return { season, dayInSeason: ((day - 1) % 5) + 1, index: idx };
}

// Nama hari untuk kalender, mis. "Hari 7".
export function dayLabel(day) {
  return `Hari ${day}`;
}

// Apakah tanaman di petak sudah siap panen.
export function isReady(plot) {
  if (!plot.crop) return false;
  return plot.growth >= CROPS[plot.crop].days;
}

// Tahap tumbuh visual 0..3 (0 = benih, 3 = matang).
export function growthStage(plot) {
  if (!plot.crop) return -1;
  const crop = CROPS[plot.crop];
  if (plot.growth >= crop.days) return 3;
  return Math.min(2, Math.floor((plot.growth / crop.days) * 3));
}

// Harga jual satu hasil panen, dengan bonus musim bila cocok.
export function sellPrice(state, cropId) {
  const crop = CROPS[cropId];
  const { season } = seasonOf(state.day);
  const bonus = season.id === crop.season;
  return { price: Math.round(crop.sell * (bonus ? 1.5 : 1)), bonus };
}

// Daftar tanaman yang bisa ditanam (urut sesuai toolbelt).
export function cropList() {
  return CROP_ORDER.map((id) => CROPS[id]);
}
