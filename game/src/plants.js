// Kebun Senja — aturan main: tanam, siram, panen, akhiri hari.
// Semua perubahan state lewat sini supaya render dan input tetap polos.

import { CROPS, GRID_COLS, GRID_ROWS, SEASON_GOAL, WATER_ADD, WATER_DRAIN } from './config.js';
import { isReady, sellPrice, seasonOf } from './state.js';

// Tanam benih di petak kosong. Mengembalikan pesan atau null bila gagal.
export function plant(state, index) {
  const plot = state.plots[index];
  if (!plot || plot.crop) return null;
  const tool = state.tool;
  if (!CROPS[tool]) return null;
  if ((state.seeds[tool] ?? 0) <= 0) {
    return `Benih ${CROPS[tool].name} habis — klik stok benih untuk membeli.`;
  }
  state.seeds[tool]--;
  plot.crop = tool;
  plot.growth = 0;
  plot.water = 0;
  state.stats.planted++;
  state.gardener.plot = index;
  return `Menanam ${CROPS[tool].name}. Jangan lupa disiram!`;
}

// Siram petak: kelembapan penuh. Tanaman hanya tumbuh bila tanah basah.
export function water(state, index) {
  const plot = state.plots[index];
  if (!plot) return null;
  plot.water = WATER_ADD;
  state.stats.watered++;
  state.gardener.plot = index;
  if (plot.crop) return `Menyiram ${CROPS[plot.crop].name}.`;
  return 'Menyiram tanah.';
}

// Panen tanaman yang sudah matang: koin masuk, stok panen bertambah.
export function harvest(state, index) {
  const plot = state.plots[index];
  if (!plot || !plot.crop || !isReady(plot)) return null;
  const cropId = plot.crop;
  const { price, bonus } = sellPrice(state, cropId);
  state.coins += price;
  state.earnedThisSeason += price;
  state.stats.earned += price;
  state.stats.harvested++;
  state.harvest[cropId]++;
  state.plots[index] = { crop: null, growth: 0, water: 0 };
  state.gardener.plot = index;
  const note = bonus ? ' (bonus musim +50%!)' : '';
  return `Panen ${CROPS[cropId].name} +${price} koin${note}.`;
}

// Beli satu benih dari toko (klik stok benih di panel kanan).
export function buySeed(state, cropId) {
  const crop = CROPS[cropId];
  if (!crop) return null;
  if (state.coins < crop.seedCost) return `Koin kurang untuk benih ${crop.name} (${crop.seedCost} koin).`;
  state.coins -= crop.seedCost;
  state.seeds[cropId] = (state.seeds[cropId] ?? 0) + 1;
  return `Membeli benih ${crop.name} (${crop.seedCost} koin).`;
}

// Akhiri hari: tanaman yang tanahnya basah tumbuh, tanah mengering,
// hari dan musim maju. Di akhir tahun, game selesai dengan ringkasan.
export function endDay(state) {
  if (state.over) return 'Tahun sudah selesai — tekan R untuk berkebun lagi.';
  for (const plot of state.plots) {
    if (plot.crop && plot.water > 0) plot.growth += 1;
    plot.water = Math.max(0, plot.water - WATER_DRAIN);
  }
  state.day++;
  if (state.day > 20) {
    state.day = 20;
    state.over = true;
    return `Tahun ${state.year} selesai! Total panen: ${state.stats.harvested} tanaman, ${state.stats.earned} koin.`;
  }
  const { season, dayInSeason } = seasonOf(state.day);
  if (dayInSeason === 1) {
    state.earnedThisSeason = 0;
    return `${season.name} tiba! Target musim ini: ${SEASON_GOAL} koin.`;
  }
  const ready = state.plots.filter(isReady).length;
  return ready > 0
    ? `Hari ${state.day} — ${ready} tanaman siap panen!`
    : `Hari ${state.day}. Tanaman tumbuh bila tanahnya basah.`;
}

// Petak (col, row) -> index, dan sebaliknya.
export function plotIndex(col, row) {
  if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return -1;
  return row * GRID_COLS + col;
}
