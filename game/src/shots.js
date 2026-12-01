// Kebun Senja — keadaan deterministik untuk screenshot (?shot=...&seed=1).
// Setiap shot menunjukkan kebun yang hidup: tanaman di berbagai tahap,
// penyiram di tangan, stok benih, hasil panen, dan kalender musim.

import { plotIndex } from './plants.js';

// Isi satu petak dengan tanaman pada tahap tertentu.
function setPlot(state, col, row, crop, growth, water) {
  const i = plotIndex(col, row);
  if (i < 0) return;
  state.plots[i] = { crop, growth, water };
}

// Keadaan awal yang rapi untuk tiap shot.
export function applyShot(state, shot) {
  state.tool = 'can';
  state.message = '';
  if (shot === 'garden') {
    // Cover: musim panas hari ke-7, kebun ramai di semua tahap.
    state.day = 7;
    state.coins = 86;
    state.seeds = { bayam: 3, wortel: 2, tomat: 4, labu: 1 };
    state.harvest = { bayam: 6, wortel: 3, tomat: 2, labu: 0 };
    state.earnedThisSeason = 74;
    setPlot(state, 0, 0, 'bayam', 1, 60);
    setPlot(state, 1, 0, 'wortel', 1, 80);
    setPlot(state, 2, 0, 'tomat', 2, 100);
    setPlot(state, 3, 0, 'labu', 2, 40);
    setPlot(state, 4, 0, 'bayam', 0, 100);
    setPlot(state, 5, 0, 'tomat', 3, 0);
    setPlot(state, 0, 1, 'wortel', 2, 100);
    setPlot(state, 1, 1, 'tomat', 1, 60);
    setPlot(state, 2, 1, 'labu', 3, 80);
    setPlot(state, 3, 1, 'bayam', 1, 0);
    setPlot(state, 4, 1, 'wortel', 0, 100);
    setPlot(state, 5, 1, 'labu', 4, 0);
    setPlot(state, 0, 2, 'tomat', 2, 100);
    setPlot(state, 1, 2, 'labu', 1, 60);
    setPlot(state, 2, 2, 'bayam', 1, 100);
    setPlot(state, 3, 2, 'wortel', 2, 0);
    setPlot(state, 4, 2, 'tomat', 0, 80);
    setPlot(state, 5, 2, 'bayam', 1, 100);
    setPlot(state, 0, 3, 'labu', 0, 60);
    setPlot(state, 1, 3, 'wortel', 1, 100);
    setPlot(state, 2, 3, 'tomat', 3, 0);
    setPlot(state, 3, 3, 'bayam', 1, 80);
    setPlot(state, 4, 3, 'labu', 4, 0);
    setPlot(state, 5, 3, 'wortel', 2, 100);
    state.gardener.plot = plotIndex(2, 0);
    state.message = 'Musim Panas — tomat sedang manis-manisnya!';
  } else if (shot === 'water') {
    // Musim gugur hari ke-12: menyiram labu yang hampir matang.
    state.day = 12;
    state.coins = 142;
    state.seeds = { bayam: 2, wortel: 4, tomat: 1, labu: 3 };
    state.harvest = { bayam: 9, wortel: 6, tomat: 5, labu: 2 };
    state.earnedThisSeason = 96;
    setPlot(state, 0, 0, 'labu', 3, 100);
    setPlot(state, 1, 0, 'labu', 4, 0);
    setPlot(state, 2, 0, 'tomat', 3, 100);
    setPlot(state, 3, 0, 'wortel', 2, 80);
    setPlot(state, 4, 0, 'bayam', 1, 100);
    setPlot(state, 5, 0, 'labu', 2, 60);
    setPlot(state, 0, 1, 'tomat', 2, 100);
    setPlot(state, 1, 1, 'wortel', 1, 0);
    setPlot(state, 2, 1, 'labu', 3, 100);
    setPlot(state, 3, 1, 'bayam', 1, 60);
    setPlot(state, 4, 1, 'tomat', 1, 100);
    setPlot(state, 5, 1, 'wortel', 2, 80);
    setPlot(state, 0, 2, 'bayam', 0, 100);
    setPlot(state, 1, 2, 'labu', 1, 40);
    setPlot(state, 2, 2, 'tomat', 3, 0);
    setPlot(state, 3, 2, 'wortel', 0, 100);
    setPlot(state, 4, 2, 'labu', 4, 0);
    setPlot(state, 5, 2, 'bayam', 1, 60);
    setPlot(state, 0, 3, 'wortel', 2, 100);
    setPlot(state, 1, 3, 'tomat', 2, 80);
    setPlot(state, 2, 3, 'labu', 2, 100);
    setPlot(state, 3, 3, 'bayam', 1, 0);
    setPlot(state, 4, 3, 'wortel', 1, 60);
    setPlot(state, 5, 3, 'tomat', 0, 100);
    state.gardener.plot = plotIndex(0, 0);
    state.message = 'Musim Gugur — labu dibayar lebih mahal sekarang!';
  } else if (shot === 'harvest') {
    // Musim dingin hari ke-16: banyak tanaman siap panen, keranjang penuh.
    state.day = 16;
    state.coins = 214;
    state.seeds = { bayam: 5, wortel: 3, tomat: 2, labu: 2 };
    state.harvest = { bayam: 14, wortel: 9, tomat: 7, labu: 4 };
    state.earnedThisSeason = 132;
    state.tool = 'harvest';
    setPlot(state, 0, 0, 'wortel', 2, 0);
    setPlot(state, 1, 0, 'bayam', 1, 0);
    setPlot(state, 2, 0, 'tomat', 3, 0);
    setPlot(state, 3, 0, 'labu', 4, 0);
    setPlot(state, 4, 0, 'wortel', 2, 0);
    setPlot(state, 5, 0, 'bayam', 1, 0);
    setPlot(state, 0, 1, 'tomat', 3, 0);
    setPlot(state, 1, 1, 'labu', 4, 0);
    setPlot(state, 2, 1, 'wortel', 2, 0);
    setPlot(state, 3, 1, 'bayam', 1, 0);
    setPlot(state, 4, 1, 'tomat', 3, 0);
    setPlot(state, 5, 1, 'labu', 4, 0);
    setPlot(state, 0, 2, 'wortel', 1, 60);
    setPlot(state, 1, 2, 'bayam', 0, 100);
    setPlot(state, 2, 2, 'tomat', 2, 80);
    setPlot(state, 3, 2, 'labu', 3, 40);
    setPlot(state, 4, 2, 'wortel', 2, 0);
    setPlot(state, 5, 2, 'bayam', 1, 0);
    setPlot(state, 0, 3, 'tomat', 1, 100);
    setPlot(state, 1, 3, 'labu', 2, 60);
    setPlot(state, 2, 3, 'wortel', 2, 0);
    setPlot(state, 3, 3, 'bayam', 1, 0);
    setPlot(state, 4, 3, 'tomat', 3, 0);
    setPlot(state, 5, 3, 'labu', 4, 0);
    state.gardener.plot = plotIndex(3, 0);
    state.message = 'Musim Dingin — wortel tahan dingin, panen besar!';
  } else if (shot === 'season') {
    // Akhir tahun, hari ke-19: kebun campuran, kalender hampir penuh.
    state.day = 19;
    state.coins = 268;
    state.seeds = { bayam: 2, wortel: 2, tomat: 3, labu: 1 };
    state.harvest = { bayam: 18, wortel: 12, tomat: 9, labu: 6 };
    state.earnedThisSeason = 118;
    setPlot(state, 0, 0, 'bayam', 1, 100);
    setPlot(state, 1, 0, 'wortel', 2, 0);
    setPlot(state, 2, 0, 'tomat', 1, 60);
    setPlot(state, 3, 0, 'labu', 3, 100);
    setPlot(state, 4, 0, 'bayam', 0, 80);
    setPlot(state, 5, 0, 'wortel', 1, 0);
    setPlot(state, 0, 1, 'tomat', 3, 0);
    setPlot(state, 1, 1, 'labu', 4, 0);
    setPlot(state, 2, 1, 'bayam', 1, 100);
    setPlot(state, 3, 1, 'wortel', 2, 60);
    setPlot(state, 4, 1, 'tomat', 2, 0);
    setPlot(state, 5, 1, 'labu', 1, 100);
    setPlot(state, 0, 2, 'wortel', 0, 80);
    setPlot(state, 1, 2, 'bayam', 1, 0);
    setPlot(state, 2, 2, 'labu', 2, 60);
    setPlot(state, 3, 2, 'tomat', 3, 0);
    setPlot(state, 4, 2, 'wortel', 2, 100);
    setPlot(state, 5, 2, 'bayam', 1, 0);
    setPlot(state, 0, 3, 'labu', 0, 100);
    setPlot(state, 1, 3, 'tomat', 2, 40);
    setPlot(state, 2, 3, 'wortel', 1, 0);
    setPlot(state, 3, 3, 'bayam', 1, 80);
    setPlot(state, 4, 3, 'labu', 4, 0);
    setPlot(state, 5, 3, 'tomat', 1, 100);
    state.gardener.plot = plotIndex(3, 0);
    state.message = 'Hari ke-19 — satu hari lagi tahun berkebun selesai!';
  }
  // Setelah shot dipasang, hitung ulang tahap tumbuh tidak perlu —
// render memakai growth apa adanya.
}
