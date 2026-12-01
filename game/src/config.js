// Kebun Senja — konfigurasi game: tanaman, musim, ekonomi, layout.
// Semua angka gameplay hidup di sini supaya mudah dibaca dan diubah.

export const CANVAS_W = 1280;
export const CANVAS_H = 800;

// ---- tanaman ----
// days: hari yang dibutuhkan sampai siap panen (butuh air tiap hari).
// season: musim favorit — panen di musim itu dibayar +50%.
export const CROPS = {
  bayam: {
    id: 'bayam', name: 'Bayam', days: 1, seedCost: 2, sell: 6,
    season: 'semi', leaf: '#7ec850', fruit: '#4c9a2a',
    blurb: 'Cepat panen, cocok untuk pemula.',
  },
  wortel: {
    id: 'wortel', name: 'Wortel', days: 2, seedCost: 5, sell: 14,
    season: 'dingin', leaf: '#5aa843', fruit: '#e07b39',
    blurb: 'Akar manis, tahan dingin.',
  },
  tomat: {
    id: 'tomat', name: 'Tomat', days: 3, seedCost: 9, sell: 26,
    season: 'panas', leaf: '#3f8f3a', fruit: '#e23b2e',
    blurb: 'Manis di musim panas.',
  },
  labu: {
    id: 'labu', name: 'Labu', days: 4, seedCost: 16, sell: 48,
    season: 'gugur', leaf: '#4c8a3f', fruit: '#f08c1e',
    blurb: 'Besar dan mahal, panen musim gugur.',
  },
};
export const CROP_ORDER = ['bayam', 'wortel', 'tomat', 'labu'];

// ---- musim ----
// Satu tahun = 20 hari, 5 hari per musim. Bonus musim: +50% harga jual.
export const SEASONS = [
  { id: 'semi', name: 'Musim Semi', short: 'Semi', days: 5, sky: ['#ffd9a0', '#b678c4'], ground: '#8a6b4f', accent: '#ffb7d5' },
  { id: 'panas', name: 'Musim Panas', short: 'Panas', days: 5, sky: ['#ffe29a', '#ff9e5e'], ground: '#7d5a41', accent: '#ffd23e' },
  { id: 'gugur', name: 'Musim Gugur', short: 'Gugur', days: 5, sky: ['#ffc98a', '#c96f4a'], ground: '#6e4f38', accent: '#ff8c42' },
  { id: 'dingin', name: 'Musim Dingin', short: 'Dingin', days: 5, sky: ['#cdd8f0', '#8fa3c8'], ground: '#5d5348', accent: '#a8d8ff' },
];
export const DAYS_PER_YEAR = 20;
export const SEASON_BONUS = 1.5;

// ---- kebun ----
export const GRID_COLS = 6;
export const GRID_ROWS = 4;
export const PLOT_W = 112;
export const PLOT_H = 104;
export const GRID_X = 36;
export const GRID_Y = 96;
export const GRID_GAP = 10;

// Air: siram menambah kelembapan, tiap akhir hari berkurang.
export const WATER_ADD = 100;
export const WATER_DRAIN = 45;
export const GROW_PER_DAY = 1;

// Ekonomi awal dan target.
export const START_COINS = 30;
export const START_SEEDS = { bayam: 4, wortel: 3, tomat: 2, labu: 1 };
export const SEASON_GOAL = 120; // koin yang ditargetkan tiap musim

// Warna antarmuka.
export const UI = {
  panel: '#2b1d33',
  panelSoft: '#3a2a44',
  panelLine: '#5b4468',
  text: '#fff6e8',
  textDim: '#d9c6a5',
  gold: '#ffd23e',
  green: '#8be06a',
  red: '#ff6b5e',
  blue: '#7ec8ff',
};
