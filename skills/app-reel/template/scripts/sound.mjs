// An original, light tune with small interface sounds: no samples, so no licence is needed.
// score({length, end, seconds of silence before the drums}, effects) writes one film's sound file.
import fs from 'fs';
/** `length` and `end` in plan seconds. `end`: when the end page opens, an odd number, so that the last chord is the home chord. */
export const score = (file, {length, end, drums = 3}, effects) => {
const SR = 44100, SLOW = 1.12, LEAD = 0, LEN = length * SLOW, N = Math.floor(SR * LEN), out = new Float32Array(N), T = 2 * Math.PI;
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
chords[3].forEach((m, i) => keys(i * 0.012, m, 0.06, 2));
for (let b = 0; b < (end - 1) * 2; b++) {
  const at = 1 + b / 2, c = chords[(b >> 2) % 4];
  if (b % 4 === 0) c.forEach((m, i) => keys(at + i * 0.012, m, at < drums ? 0.06 : 0.075, 2));
  if (at >= drums) { kick(at); hiss(at + 0.25, 0.05, 0.05, 80); if (b % 2) hiss(at, 0.14, 0.09, 28); bass(at, c[0] - 12, 0.32); if (b % 2) bass(at + 0.375, c[0] - 12, 0.12); [3, 1, 2, 3].forEach((k, i) => (b + i) % 3 && pluck(at + i / 8, c[k] + 12, 0.045)); }
}
effects({pluck, pop, tick, whoosh, hiss, keys});
[60, 64, 67, 72, 76, 79].forEach((m, i) => keys(end + 0.02 + i * 0.05, m, 0.09, 4)); kick(end); bass(end, 36, 1.4); [84, 88, 91].forEach((m, i) => pluck(end + 0.6 + i * 0.08, m, 0.1)); [79, 84, 88].forEach((m, i) => pluck(end + 1.35 + i * 0.09, m, 0.09));
let peak = 0; for (const v of out) peak = Math.max(peak, Math.abs(v));
const b = Buffer.alloc(44 + N * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) b.writeInt16LE(Math.round(Math.tanh(out[i] / peak * 1.3) / Math.tanh(1.3) * 0.82 * 32767 * Math.min(1, (N - i) / (1.2 * SR))), 44 + i * 2);
fs.writeFileSync(file, b);
};
