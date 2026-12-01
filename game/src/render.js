// Kebun Senja — semua gambar digambar di canvas, tanpa aset luar.
// Layout 1280x800: bar atas, kebun 6x4 di kiri, panel kanan (kalender
// musim, stok benih, hasil panen), toolbelt di bawah.

import { CANVAS_H, CANVAS_W, CROPS, CROP_ORDER, GRID_COLS, GRID_GAP, GRID_ROWS, GRID_X, GRID_Y, PLOT_H, PLOT_W, SEASONS, SEASON_GOAL, UI } from './config.js';
import { growthStage, isReady, seasonOf, sellPrice } from './state.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, s, x, y, size, color, align = 'left', bold = false) {
  ctx.fillStyle = color;
  ctx.font = `${bold ? '700' : '400'} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

// ---- langit dan tanah ----

function drawSky(ctx, season, t) {
  const g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  g.addColorStop(0, season.sky[0]);
  g.addColorStop(1, season.sky[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  // Matahari senja + burung.
  ctx.fillStyle = '#fff2c9';
  ctx.beginPath();
  ctx.arc(1150, 62, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,30,60,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const bx = 180 + i * 70 + Math.sin(t * 0.4 + i) * 8;
    const by = 52 + i * 14;
    ctx.beginPath();
    ctx.moveTo(bx - 10, by);
    ctx.quadraticCurveTo(bx, by - 7, bx + 10, by);
    ctx.stroke();
  }
  // Tanah kebun.
  ctx.fillStyle = season.ground;
  ctx.fillRect(0, 84, CANVAS_W, CANVAS_H - 84);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.fillRect(0, 84, CANVAS_W, 6);
}

// ---- tanaman ----

function drawCrop(ctx, cx, baseY, cropId, stage, t) {
  const crop = CROPS[cropId];
  const sway = Math.sin(t * 1.6 + cx * 0.05) * 2;
  ctx.save();
  ctx.translate(cx + sway, baseY);
  if (stage === 0) {
    // Benih: dua daun kecil.
    ctx.strokeStyle = crop.leaf;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-8, -10, -14, -12);
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(8, -10, 14, -12);
    ctx.stroke();
  } else if (stage === 1) {
    // Tunas: batang + daun.
    ctx.strokeStyle = crop.leaf;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -22);
    ctx.stroke();
    ctx.fillStyle = crop.leaf;
    ctx.beginPath();
    ctx.ellipse(-9, -18, 9, 5, -0.5, 0, Math.PI * 2);
    ctx.ellipse(9, -18, 9, 5, 0.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (stage === 2) {
    // Tumbuh: rumpun daun.
    ctx.fillStyle = crop.leaf;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 11, -14 - Math.abs(i) * -2, 11, 16, i * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#2f6b2a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -16);
    ctx.stroke();
  } else {
    // Matang: bentuk khas tiap tanaman.
    if (cropId === 'bayam') {
      ctx.fillStyle = crop.leaf;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.ellipse(i * 9, -16 - (2 - Math.abs(i)) * 5, 10, 18, i * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (cropId === 'wortel') {
      ctx.fillStyle = crop.leaf;
      ctx.beginPath();
      ctx.ellipse(-8, -26, 7, 12, -0.4, 0, Math.PI * 2);
      ctx.ellipse(8, -26, 7, 12, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crop.fruit;
      ctx.beginPath();
      ctx.moveTo(-9, -14);
      ctx.lineTo(9, -14);
      ctx.lineTo(0, 6);
      ctx.closePath();
      ctx.fill();
    } else if (cropId === 'tomat') {
      ctx.strokeStyle = crop.leaf;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-12, -20, 0, -34);
      ctx.stroke();
      ctx.fillStyle = crop.leaf;
      ctx.beginPath();
      ctx.ellipse(-10, -20, 10, 6, -0.4, 0, Math.PI * 2);
      ctx.ellipse(10, -24, 10, 6, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crop.fruit;
      for (const [fx, fy] of [[-11, -10], [10, -14], [0, -30]]) {
        ctx.beginPath();
        ctx.arc(fx, fy, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Labu: buah besar oranye.
      ctx.fillStyle = crop.leaf;
      ctx.beginPath();
      ctx.ellipse(0, -26, 16, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crop.fruit;
      ctx.beginPath();
      ctx.ellipse(0, -12, 20, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#c96a12';
      ctx.lineWidth = 2;
      for (const dx of [-8, 0, 8]) {
        ctx.beginPath();
        ctx.moveTo(dx, -26);
        ctx.quadraticCurveTo(dx * 1.3, -12, dx, 2);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

// Gambar tanaman dengan skala (untuk ikon kecil di panel / tanaman besar di petak).
function drawCropScaled(ctx, x, y, cropId, stage, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  drawCrop(ctx, 0, 0, cropId, stage, 0);
  ctx.restore();
}

function plotRect(index) {
  const col = index % GRID_COLS;
  const row = Math.floor(index / GRID_COLS);
  return {
    x: GRID_X + col * (PLOT_W + GRID_GAP),
    y: GRID_Y + row * (PLOT_H + GRID_GAP),
    w: PLOT_W,
    h: PLOT_H,
  };
}

function drawBeds(ctx, state, t) {
  for (let i = 0; i < state.plots.length; i++) {
    const plot = state.plots[i];
    const r = plotRect(i);
    const ready = isReady(plot);
    // Tanah: gelap bila basah, terang bila kering.
    ctx.fillStyle = plot.water > 0 ? '#4a2f1d' : '#6b4a2f';
    rr(ctx, r.x, r.y, r.w, r.h, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 2;
    rr(ctx, r.x, r.y, r.w, r.h, 10);
    ctx.stroke();
    // Alur tanah.
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 2;
    for (let l = 1; l <= 2; l++) {
      ctx.beginPath();
      ctx.moveTo(r.x + 10, r.y + (r.h / 3) * l);
      ctx.lineTo(r.x + r.w - 10, r.y + (r.h / 3) * l);
      ctx.stroke();
    }
    if (plot.crop) {
      drawCropScaled(ctx, r.x + r.w / 2, r.y + r.h - 16, plot.crop, growthStage(plot), 1.25);
      // Tetes air bila tanah basah.
      if (plot.water > 0) {
        ctx.fillStyle = '#7ec8ff';
        ctx.beginPath();
        ctx.arc(r.x + r.w - 16, r.y + 16, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (ready) {
        // Kilau emas berdenyut: siap panen.
        const pulse = 0.5 + 0.5 * Math.sin(t * 4);
        ctx.strokeStyle = `rgba(255,210,62,${0.5 + pulse * 0.5})`;
        ctx.lineWidth = 3;
        rr(ctx, r.x + 2, r.y + 2, r.w - 4, r.h - 4, 9);
        ctx.stroke();
        text(ctx, 'PANEN!', r.x + r.w / 2, r.y + 16, 11, '#ffd23e', 'center', true);
      } else {
        const left = CROPS[plot.crop].days - plot.growth;
        text(ctx, `${left} hari lagi`, r.x + r.w / 2, r.y + 16, 10, 'rgba(255,246,232,0.75)', 'center');
      }
    } else {
      text(ctx, '+', r.x + r.w / 2, r.y + r.h / 2 + 12, 30, 'rgba(255,246,232,0.35)', 'center');
    }
    if (state.hover === i) {
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 2;
      rr(ctx, r.x + 1, r.y + 1, r.w - 2, r.h - 2, 10);
      ctx.stroke();
    }
  }
}

// ---- tukang kebun ----

function drawGardener(ctx, state, t) {
  const r = plotRect(state.gardener.plot);
  const x = r.x + r.w - 6;
  const y = r.y + r.h - 8;
  const bob = Math.sin(t * 2) * 1.5;
  ctx.save();
  ctx.translate(x, y + bob);
  // Bayangan.
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 16, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Badan + kepala + topi jerami.
  ctx.fillStyle = '#4a7a3f';
  rr(ctx, -11, -34, 22, 26, 7);
  ctx.fill();
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(0, -42, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c85a';
  ctx.beginPath();
  ctx.ellipse(0, -48, 16, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(0, -50, 8, Math.PI, 0);
  ctx.fill();
  // Lengan memegang alat.
  ctx.strokeStyle = '#4a7a3f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(8, -28);
  ctx.lineTo(20, -18);
  ctx.stroke();
  if (state.tool === 'can') {
    // Penyiram biru di tangan.
    ctx.fillStyle = '#3f8fd2';
    rr(ctx, 14, -26, 22, 14, 4);
    ctx.fill();
    ctx.strokeStyle = '#2c6aa0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(36, -22);
    ctx.lineTo(48, -12);
    ctx.stroke();
    // Tetes air jatuh.
    ctx.fillStyle = '#7ec8ff';
    for (let d = 0; d < 3; d++) {
      const dy = ((t * 60 + d * 14) % 42) - 8;
      ctx.beginPath();
      ctx.arc(48 + d * 3, -12 + dy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (state.tool === 'harvest') {
    ctx.fillStyle = '#b07a3f';
    ctx.beginPath();
    ctx.ellipse(24, -16, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#8a8a8a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(16, -22);
    ctx.lineTo(26, -8);
    ctx.stroke();
  }
  ctx.restore();
}

// ---- panel kanan ----

function panel(ctx, x, y, w, h, title) {
  ctx.fillStyle = UI.panel;
  rr(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = UI.panelLine;
  ctx.lineWidth = 1;
  rr(ctx, x, y, w, h, 12);
  ctx.stroke();
  text(ctx, title, x + 14, y + 22, 13, UI.gold, 'left', true);
}

function drawCalendar(ctx, state, x, y, w) {
  const h = 132;
  panel(ctx, x, y, w, h, 'KALENDER MUSIM');
  const { season } = seasonOf(state.day);
  text(ctx, `${season.name} — Tahun ${state.year}`, x + 14, y + 44, 12, UI.text);
  const cw = (w - 28 - 3 * 6) / 4;
  SEASONS.forEach((s, si) => {
    const sx = x + 14 + si * (cw + 6);
    ctx.fillStyle = s.id === season.id ? s.accent : UI.panelSoft;
    rr(ctx, sx, y + 52, cw, 66, 8);
    ctx.fill();
    text(ctx, s.short, sx + cw / 2, y + 70, 11, s.id === season.id ? '#2b1d33' : UI.textDim, 'center', true);
    for (let d = 0; d < 5; d++) {
      const dayNum = si * 5 + d + 1;
      const dx = sx + 8 + d * ((cw - 16) / 5);
      const isToday = dayNum === state.day;
      ctx.fillStyle = isToday ? '#fff6e8' : 'rgba(255,246,232,0.25)';
      ctx.beginPath();
      ctx.arc(dx + (cw - 16) / 10, y + 96, isToday ? 7 : 5, 0, Math.PI * 2);
      ctx.fill();
      if (isToday) text(ctx, String(dayNum), dx + (cw - 16) / 10, y + 99, 9, '#2b1d33', 'center', true);
    }
  });
  return h;
}

function drawSeedShop(ctx, state, x, y, w, zones) {
  const h = 158;
  panel(ctx, x, y, w, h, 'STOK BENIH — klik untuk membeli');
  CROP_ORDER.forEach((id, i) => {
    const crop = CROPS[id];
    const ry = y + 42 + i * 30;
    zones.seeds.push({ id, x, y: ry - 20, w, h: 28 });
    ctx.fillStyle = state.tool === id ? 'rgba(139,224,106,0.18)' : 'transparent';
    rr(ctx, x + 6, ry - 20, w - 12, 28, 7);
    ctx.fill();
    drawCropScaled(ctx, x + 30, ry + 4, id, 2, 0.65);
    text(ctx, crop.name, x + 52, ry + 2, 13, UI.text, 'left', true);
    text(ctx, `${crop.days} hari`, x + 150, ry + 2, 11, UI.textDim);
    text(ctx, `jual ${crop.sell}`, x + 215, ry + 2, 11, UI.textDim);
    text(ctx, `x${state.seeds[id] ?? 0}`, x + 300, ry + 2, 13, UI.gold, 'left', true);
    text(ctx, `${crop.seedCost} koin`, x + w - 16, ry + 2, 11, UI.textDim, 'right');
  });
  text(ctx, 'Benih favorit musim ini +50% saat panen.', x + 14, y + h - 8, 10, UI.textDim);
  return h;
}

function drawHarvest(ctx, state, x, y, w) {
  const h = 158;
  panel(ctx, x, y, w, h, 'HASIL PANEN MUSIM INI');
  CROP_ORDER.forEach((id, i) => {
    const crop = CROPS[id];
    const ry = y + 42 + i * 30;
    drawCropScaled(ctx, x + 30, ry + 4, id, 3, 0.65);
    text(ctx, crop.name, x + 52, ry + 2, 13, UI.text);
    text(ctx, `x${state.harvest[id] ?? 0}`, x + 150, ry + 2, 13, UI.gold, 'left', true);
    const { price, bonus } = sellPrice(state, id);
    text(ctx, `jual ${price} koin${bonus ? ' ★' : ''}`, x + w - 16, ry + 2, 11, bonus ? UI.gold : UI.textDim, 'right');
  });
  text(ctx, '★ = musim favorit, harga +50%.', x + 14, y + h - 8, 10, UI.textDim);
  return h;
}

// ---- bar atas, toolbelt, pesan ----

function drawTopBar(ctx, state) {
  ctx.fillStyle = 'rgba(43,29,51,0.92)';
  ctx.fillRect(0, 0, CANVAS_W, 72);
  text(ctx, 'KEBUN SENJA', 36, 46, 28, UI.gold, 'left', true);
  text(ctx, 'berkebun santai di senja hari', 258, 46, 13, UI.textDim);
  const { season, dayInSeason } = seasonOf(state.day);
  text(ctx, `${season.name} · Hari ${dayInSeason}/5 (Hari ${state.day}/20)`, CANVAS_W / 2, 46, 16, UI.text, 'center', true);
  text(ctx, `🪙 ${state.coins} koin`, CANVAS_W - 230, 46, 18, UI.gold, 'right', true);
  // Progres target musim.
  const pct = Math.min(1, state.earnedThisSeason / SEASON_GOAL);
  ctx.fillStyle = 'rgba(255,246,232,0.2)';
  rr(ctx, CANVAS_W - 210, 28, 170, 12, 6);
  ctx.fill();
  ctx.fillStyle = UI.green;
  rr(ctx, CANVAS_W - 210, 28, 170 * pct, 12, 6);
  ctx.fill();
  text(ctx, `Target ${state.earnedThisSeason}/${SEASON_GOAL}`, CANVAS_W - 210, 62, 11, UI.textDim);
}

function drawToolbelt(ctx, state, zones) {
  const y = 566;
  const items = [
    ...CROP_ORDER.map((id) => ({ id, label: CROPS[id].name, key: String(CROP_ORDER.indexOf(id) + 1) })),
    { id: 'can', label: 'Penyiram', key: '5' },
    { id: 'harvest', label: 'Panen', key: '6' },
  ];
  const bw = 118;
  const gap = 10;
  const totalW = items.length * bw + (items.length - 1) * gap;
  let x = (CANVAS_W - totalW) / 2 - 60;
  items.forEach((item) => {
    const selected = state.tool === item.id;
    ctx.fillStyle = selected ? '#4c7a3f' : UI.panel;
    rr(ctx, x, y, bw, 56, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? UI.green : UI.panelLine;
    ctx.lineWidth = selected ? 2 : 1;
    rr(ctx, x, y, bw, 56, 10);
    ctx.stroke();
    if (item.id === 'can') {
      ctx.fillStyle = '#3f8fd2';
      rr(ctx, x + 14, y + 20, 20, 12, 3);
      ctx.fill();
    } else if (item.id === 'harvest') {
      ctx.fillStyle = '#b07a3f';
      ctx.beginPath();
      ctx.ellipse(x + 24, y + 28, 11, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      drawCropScaled(ctx, x + 24, y + 44, item.id, 2, 0.7);
    }
    text(ctx, item.label, x + 44, y + 26, 12, UI.text, 'left', true);
    text(ctx, `[${item.key}]`, x + 44, y + 44, 11, UI.textDim);
    zones.tools.push({ id: item.id, x, y, w: bw, h: 56 });
    x += bw + gap;
  });
  // Tombol akhiri hari.
  const bx = x + 6;
  ctx.fillStyle = '#8a5a2b';
  rr(ctx, bx, y, 150, 56, 10);
  ctx.fill();
  ctx.strokeStyle = '#ffd23e';
  ctx.lineWidth = 2;
  rr(ctx, bx, y, 150, 56, 10);
  ctx.stroke();
  text(ctx, 'Akhiri Hari [N]', bx + 75, y + 35, 14, '#fff6e8', 'center', true);
  zones.endDay = { x: bx, y, w: 150, h: 56 };
}

function drawHints(ctx, state) {
  text(ctx, 'Klik petak untuk memakai alat · 1-4 benih · 5 siram · 6 panen · N akhiri hari · P jeda · M suara · R ulang', 36, 668, 12, UI.textDim);
  if (state.message) {
    text(ctx, state.message, 36, 700, 14, UI.text);
  }
  if (state.paused) {
    ctx.fillStyle = 'rgba(20,10,26,0.6)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    text(ctx, 'JEDA — tekan P untuk lanjut', CANVAS_W / 2, CANVAS_H / 2, 32, UI.text, 'center', true);
  }
  if (state.over) {
    ctx.fillStyle = 'rgba(20,10,26,0.72)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.fillStyle = UI.panel;
    rr(ctx, 340, 260, 600, 260, 16);
    ctx.fill();
    text(ctx, `Tahun ${state.year} selesai!`, 640, 320, 30, UI.gold, 'center', true);
    text(ctx, `Panen: ${state.stats.harvested} tanaman · ${state.stats.earned} koin`, 640, 370, 18, UI.text, 'center');
    text(ctx, `Ditanam ${state.stats.planted} · disiram ${state.stats.watered} kali`, 640, 400, 16, UI.textDim, 'center');
    text(ctx, 'Tekan R untuk berkebun di tahun berikutnya', 640, 450, 16, UI.text, 'center');
  }
}

// ---- gambar utama ----

// Menggambar satu frame dan mengembalikan zona klik.
export function render(ctx, state, t, particles) {
  const { season } = seasonOf(state.day);
  const zones = { seeds: [], tools: [], endDay: null };
  drawSky(ctx, season, t);
  drawBeds(ctx, state, t);
  drawGardener(ctx, state, t);
  // Partikel (tetes air, kilau panen).
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Panel kanan.
  const px = 800;
  const pw = CANVAS_W - px - 36;
  let py = 96;
  py += drawCalendar(ctx, state, px, py, pw) + 12;
  py += drawSeedShop(ctx, state, px, py, pw, zones) + 12;
  py += drawHarvest(ctx, state, px, py, pw) + 12;
  drawTopBar(ctx, state);
  drawToolbelt(ctx, state, zones);
  drawHints(ctx, state);
  return zones;
}
