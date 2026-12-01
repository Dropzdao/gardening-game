// Kebun Senja — angka acak deterministik (mulberry32) supaya screenshot
// dan play-test bisa diulang dengan ?seed= yang sama.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Acak satu nilai dari rentang [min, max).
export function range(rng, min, max) {
  return min + rng() * (max - min);
}

// Pilih satu elemen dari array.
export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

// Acak urutan array (Fisher-Yates) tanpa mengubah aslinya.
export function shuffle(rng, arr) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
