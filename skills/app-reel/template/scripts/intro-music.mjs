// An original, light tune with small interface sounds for the introduction: no samples, so no licence is needed.
import fs from 'fs';
const SR = 44100, SLOW = 1.12, LEAD = 2, AFTER = 6, LEN = (28.5 + AFTER + LEAD) * SLOW, N = Math.floor(SR * LEN), out = new Float32Array(N), T = 2 * Math.PI;
let s = 9; const noise = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
const add = (at, len, fn) => { const o = Math.round((at + LEAD) * SLOW * SR); for (let i = 0; i < len * SR && o + i < N; i++) if (o + i >= 0) out[o + i] += fn(i / SR); };
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const keys = (at, m, g = 0.1, len = 1.6) => add(at, len, (t) => g * Math.min(1, t * 250) * Math.exp(-3.2 * t) * (Math.sin(T * hz(m) * t + 0.9 * Math.exp(-6 * t) * Math.sin(T * 2 * hz(m) * t))));
const pluck = (at, m, g = 0.1) => add(at, 0.5, (t) => g * Math.min(1, t * 500) * Math.exp(-10 * t) * (Math.sin(T * hz(m) * t) + 0.3 * Math.sin(T * 3 * hz(m) * t) * Math.exp(-20 * t)));
const bass = (at, m, len = 0.45) => add(at, len, (t) => 0.2 * Math.min(1, t * 150) * Math.min(1, (len - t) * 40) * (Math.sin(T * hz(m) * t) + 0.22 * Math.sin(T * 2 * hz(m) * t)));
const kick = (at) => add(at, 0.3, (t) => 0.3 * Math.exp(-13 * t) * Math.sin(T * (46 * t + 5 * (1 - Math.exp(-30 * t)))));
const hiss = (at, len, g, k) => { let p = 0; add(at, len, (t) => { const n = noise(), h = n - p; p = n; return g * h * Math.exp(-k * t); }); };
const whoosh = (at, g = 0.05) => { let l = 0; add(at - 0.16, 0.36, (t) => { l += 0.22 * (noise() - l); return g * 2 * l * Math.sin(Math.PI * t / 0.36) ** 2; }); };
const pop = (at, f = 520) => add(at, 0.09, (t) => 0.16 * Math.exp(-34 * t) * Math.sin(T * (f * t + f * 4 * t * t)));
const tick = (at) => hiss(at, 0.02, 0.07, 260);
const chords = [[57, 64, 67, 72], [53, 60, 64, 69], [60, 64, 67, 74], [55, 62, 67, 71]];
for (let b = -4; b < 60; b++) {
  const at = b / 2, c = chords[((b >> 2) + 4) % 4];
  if (b % 4 === 0) c.forEach((m, i) => keys(at + i * 0.012, m, b < 8 ? 0.06 : 0.075, 2));
  if (b >= 8) { kick(at); hiss(at + 0.25, 0.05, 0.05, 80); if (b % 2) hiss(at, 0.14, 0.09, 28); bass(at, c[0] - 12, 0.32); if (b % 2) bass(at + 0.375, c[0] - 12, 0.12); [3, 1, 2, 3].forEach((k, i) => (b + i) % 3 && pluck(at + i / 8, c[k] + 12, 0.045)); }
}
// Interface sounds, at the moments of the picture (src/Intro.tsx).
// The pen on the paper: the words of the notebook, one soft scratch for every stroke.
for (const [at, len, strokes] of [[-2, 0.95, 13], [-0.92, 0.7, 10], [0, 0.2, 4], [0.3, 0.2, 4], [0.62, 0.24, 6], [0.96, 0.2, 4], [1.28, 0.24, 6], [1.62, 0.17, 3], [1.91, 0.24, 8], [2.23, 0.12, 2]]) {
  let a = 0, z = 0; add(at, len * SLOW, (t) => { a += 0.5 * (noise() - a); z += 0.12 * (a - z); return 0.075 * (a - z) * Math.abs(Math.sin(Math.PI * strokes * t / (len * SLOW))) ** 0.7; });
}
for (let i = 0; i < 11; i++) tick(3.08 + i * 0.05);
[2.75, 4.2, 5.8, 9.8, 11.3, 13.35, 14.3, 15.1, 18.8, 19.65, 20.45, 21.25, 22.3, 24.6, 26.2, 28.15, 29.95].forEach((x) => whoosh(x, 0.032));
[72, 76, 79].forEach((m, i) => pluck(4.75 + i * 0.07, m, 0.13)); [6.2, 6.34, 6.48].forEach((x, i) => pop(x, 300 + i * 80));
pop(7.05, 380); hiss(7.12, 0.05, 0.14, 90); add(7.35, 0.75, (t) => 0.022 * Math.sin(T * (500 * t + 280 * t * t)) * Math.sin(Math.PI * t / 0.75)); [79, 84].forEach((m, i) => pluck(8.17 + i * 0.09, m, 0.16));
[19.05, 19.85, 20.65, 21.45].forEach((x, i) => pop(x, 420 + i * 70)); [76, 79, 84].forEach((m, i) => pluck(11.62 + i * 0.5, m, 0.15)); pop(14.7, 400);
pop(15.3, 460); for (let i = 0; i < 3; i++) tick(16.1 + i * 0.15); pop(16.67, 620); for (let i = 0; i < 6; i++) pop(28.45 + i * 0.06, 400 + i * 60);
// The badges: day seven with the strawberry, then all the others.
pop(23.5, 520); [79, 84, 88].forEach((m, i) => pluck(24.07 + i * 0.07, m, 0.13));
for (let i = 0; i < 18; i++) pluck(24.75 + i * 0.055, 72 + [0, 2, 4, 7, 9][i % 5] + 12 * Math.floor(i / 9), 0.075);
// The 16 languages, one soft note each.
for (let i = 0; i < 16; i++) pluck(26.65 + i * 0.035, 76 + [0, 3, 5, 8, 10][i % 5] + 12 * Math.floor(i / 10), 0.05);
[60, 64, 67, 72, 76, 79].forEach((m, i) => keys(30.02 + i * 0.05, m, 0.09, 4)); kick(30); bass(30, 36, 1.4); [84, 88, 91].forEach((m, i) => pluck(30.6 + i * 0.08, m, 0.1)); [79, 84, 88].forEach((m, i) => pluck(31.35 + i * 0.09, m, 0.09));
let peak = 0; for (const v of out) peak = Math.max(peak, Math.abs(v));
const b = Buffer.alloc(44 + N * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) b.writeInt16LE(Math.round(Math.tanh(out[i] / peak * 1.3) / Math.tanh(1.3) * 0.82 * 32767 * Math.min(1, (N - i) / (1.2 * SR))), 44 + i * 2);
fs.writeFileSync(process.argv[2], b);
