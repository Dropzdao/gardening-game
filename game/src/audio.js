// Kebun Senja — suara disintesis WebAudio, tanpa file audio.
// Nada pentatonik lembut: tanam, siram, panen, koin, dan lonceng hari.

let ctx = null;
let muted = false;

function audio() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return null;
    }
  }
  if (ctx && ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

// Satu nada sine/triangle dengan envelope naik-turun.
function tone(freq, dur, type = 'sine', vol = 0.12, when = 0) {
  if (muted) return;
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// Desis air: noise yang difilter, pendek.
function splash() {
  if (muted) return;
  const ac = audio();
  if (!ac) return;
  const dur = 0.35;
  const buffer = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  const gain = ac.createGain();
  gain.gain.value = 0.15;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start();
}

export const sfx = {
  plant() {
    tone(392, 0.12, 'triangle', 0.12);
    tone(523, 0.16, 'triangle', 0.1, 0.07);
  },
  water() {
    splash();
    tone(660, 0.1, 'sine', 0.05, 0.1);
  },
  harvest() {
    tone(523, 0.12, 'triangle', 0.12);
    tone(659, 0.12, 'triangle', 0.12, 0.08);
    tone(784, 0.2, 'triangle', 0.12, 0.16);
  },
  coin() {
    tone(988, 0.1, 'sine', 0.09);
    tone(1319, 0.18, 'sine', 0.09, 0.07);
  },
  error() {
    tone(196, 0.15, 'sawtooth', 0.06);
  },
  day() {
    tone(523, 0.25, 'sine', 0.08);
    tone(784, 0.3, 'sine', 0.08, 0.14);
  },
  season() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.09, i * 0.12));
  },
};
