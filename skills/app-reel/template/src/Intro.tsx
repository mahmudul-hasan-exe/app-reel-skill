import React, {createContext, useContext, useEffect, useState} from 'react';
import {AbsoluteFill, Html5Audio, Img, continueRender, delayRender, staticFile} from 'remotion';
import {BRAND} from './brand';
import {C, Character, easeInOut, part, useTime as useSeconds} from './kit';

// Introduction of CalGo AI for Instagram. Flat, white page. One green shape goes through the whole film:
// text cursor, logo, photo card, circle, chat bubble, last page. One camera moves over everything.
// Calm and even: nothing shakes, jumps or swings. All times are seconds of the plan; SLOW stretches the plan.
// The notebook at the start begins LEAD seconds before zero.
export const FPS = 60, W = 1080, LENGTH = 28.5, SLOW = 1.12, LEAD = 2;
// Everything after the coach stands AFTER seconds later, to make room for the badges and the languages.
// The home page and the coach follow the photo: EARLY seconds before the times written in them. The four things come after the coach, THINGS_LATER seconds later.
export const AFTER = 6, EARLY = 3.75, THINGS_LATER = 9, Later = createContext(0);
export const useTime = () => useSeconds() / SLOW - LEAD - useContext(Later);
export const LOGO = BRAND.main, LIME = BRAND.accent, MINT = BRAND.pale;
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const swift = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);
export const easeOut = (x: number) => 1 - (1 - clamp(x)) ** 4;
/** Comes in fast and lands softly. */
export const spring = (x: number) => 1 - (1 - clamp(x)) ** 5;
const pic = (name: string) => staticFile(`intro/${name}`);

/** Values that rest at each key and move swiftly between two keys. */
export type Key = [at: number, ...values: number[]];
export const keyed = (t: number, keys: Key[], ease = swift) => {
  const i = keys.findIndex((k) => k[0] > t);
  if (i === 0) return keys[0].slice(1);
  if (i < 0) return keys[keys.length - 1].slice(1);
  const [a, ...from] = keys[i - 1], [b, ...to] = keys[i], s = ease((t - a) / (b - a));
  return from.map((v, k) => v + (to[k] - v) * s);
};
export const Show: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => { const t = useTime(); return t >= from && t < to ? <>{children}</> : null; };

let pen: CanvasRenderingContext2D | null = null;
const wide = (text: string, size: number) => {
  pen ??= document.createElement('canvas').getContext('2d')!;
  pen.font = `800 ${size}px Jakarta`;
  return pen.measureText(text).width - size * 0.035 * text.length;
};

/** Words rise out of a hidden line one by one, and leave upwards the same way. */
export const Words: React.FC<{text: string; from: number; to?: number; step?: number; green?: string}> = ({text, from, to = 99, step = 0.09, green}) => {
  const t = useTime();
  return <>{text.split(' ').map((w, i) => {
    const s = easeOut(part(t, from + i * step, 0.62)), o = easeInOut(part(t, to + i * 0.025, 0.34)), y = (1 - s) * 112 - o * 112;
    return (
      <React.Fragment key={i}>{i ? ' ' : ''}
        <span style={{display: 'inline-block', position: 'relative', overflow: s < 1 || o > 0 ? 'hidden' : 'visible', verticalAlign: 'top', padding: '0 .05em .14em', margin: '0 -.05em -.14em'}}>
          <span style={{display: 'inline-block', opacity: s * (1 - o), transform: `translateY(${y * 0.7}%)`, color: green && green.split(' ').includes(w) ? LOGO : undefined}}>{w}</span>
        </span>
      </React.Fragment>
    );
  })}</>;
};
export const Title: React.FC<{top: number; size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({top, size = 108, children, style}) => <div style={{position: 'absolute', left: 0, width: W, top, textAlign: 'center', fontSize: size, lineHeight: 1.16, fontWeight: 800, letterSpacing: -size * 0.035, wordSpacing: size * 0.05, color: C.ink, whiteSpace: 'nowrap', ...style}}>{children}</div>;

export const Touch: React.FC<{x: number; y: number; at: number; scale?: number}> = ({x, y, at, scale = 1}) => {
  const t = useTime();
  const come = easeOut(part(t, at - 0.5, 0.45)), press = part(t, at, 0.08) - part(t, at + 0.1, 0.14), gone = part(t, at + 0.22, 0.16);
  if (come <= 0 || t > at + 0.7) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${scale})`}}>
      {[0, 0.12].map((d) => { const w = part(t, at + 0.04 + d, 0.45); return <div key={d} style={{position: 'absolute', left: -130, top: -130, width: 260, height: 260, borderRadius: '50%', border: `7px solid ${LOGO}`, opacity: w > 0 ? (1 - w) * 0.7 : 0, transform: `scale(${0.25 + easeOut(w) * 0.85})`}} />; })}
      <div style={{position: 'absolute', left: -42, top: -42, width: 84, height: 84, borderRadius: '50%', background: '#0f172a66', border: '5px solid #fff', boxShadow: '0 8px 24px #0f172a40', opacity: come * (1 - gone), transform: `translate(${(1 - come) * 260 + Math.sin(come * Math.PI) * 60}px, ${(1 - come) * 420}px) scale(${1 - press * 0.3})`}} />
    </div>
  );
};

/* The camera: which point is in the middle of the picture, and how near. */
const CAMERA: Key[] = [
  [0, 540, 960, 1], [2.6, 540, 950, 1.035], [3, 540, 960, 1], [6.6, 540, 960, 1], [7.35, 540, 900, 1.09], [8, 540, 900, 1.09], [8.6, 540, 960, 1],
  [10.7, 540, 960, 1], [11.55, 540, 1350, 1.28], [12.85, 540, 1350, 1.28], [13.55, 540, 1130, 1.45], [13.8, 540, 1130, 1.45], [14.5, 560, 1560, 1.14], [14.75, 560, 1560, 1.14], [15.4, 540, 960, 1], [23.3, 540, 960, 1], [24.05, 540, 1350, 1.26], [25.95, 540, 1350, 1.26], [26.55, 540, 960, 1], [24.2 + AFTER, 540, 960, 1], [LENGTH + AFTER + 1, 540, 930, 1.05],
];

/* The shape: middle, width, height, corner, red, green, blue. */
const SHAPE_A: Key[] = [
  [3.98, 0, 960, 10, 124, 5, 88, 204, 2], [4.55, 540, 790, 340, 340, 77, 88, 190, 14], [5.45, 540, 790, 340, 340, 77, 88, 190, 14],
  [6.05, 540, 890, 780, 780, 90, 232, 251, 224], [9.45, 540, 890, 780, 780, 90, 232, 251, 224], [10.1, 540, 1290, 1120, 1120, 560, 243, 252, 236],
];
const SHAPE_B: Key[] = [
  [18.6, 666, 1990, 70, 70, 35, 61, 163, 0], [19.2, 620, 640, 760, 227, 56, 61, 163, 0], [22.2, 620, 640, 760, 227, 56, 61, 163, 0],
  [22.75, 540, 820, 520, 520, 260, 221, 243, 255],
];
export const SHAPE_C: Key[] = [
  [22.2, 540, 800, 0, 0, 0, 61, 163, 0], [22.8, 540, 800, 300, 300, 68, 61, 163, 0], [23.6, 540, 800, 300, 300, 68, 61, 163, 0], [24.3, 540, -640, 3400, 3400, 1700, 61, 163, 0],
];
const TYPED = 'Introducing', SIZE = 132;
export const Shape: React.FC<{keys: Key[]}> = ({keys}) => {
  const t = useTime();
  const [x0, y, w, h, r, red, green, blue] = keyed(t, keys);
  const x = keys === SHAPE_A && t < 4.55 ? 540 + (wide(TYPED, SIZE) / 2 + 14) * (1 - swift(part(t, 3.98, 0.57))) : x0;
  const lift = keys === SHAPE_A ? part(t, 5.8, 0.2) * (1 - part(t, 9.6, 0.2)) : 0;
  const logo = keys === SHAPE_A ? part(t, 4.25, 0.3) * (1 - part(t, 5.45, 0.25)) : keys === SHAPE_B ? 0 : part(t, 22.5, 0.3) * (1 - part(t, 23.6, 0.25));
  return <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: r, background: `rgb(${red},${green},${blue})`, boxShadow: `0 ${30 * (lift + logo)}px ${70 * (lift + logo)}px rgba(61,163,0,${0.1 * lift + 0.22 * logo})`}}>{logo ? <div style={{position: 'absolute', inset: 0, borderRadius: r, opacity: logo, background: `linear-gradient(135deg, #6FDB1C, ${LOGO})`}} /> : null}</div>;
};
export const Mark: React.FC<{at: number; size: number; x: number; y: number; out?: number}> = ({at, size, x, y, out = 99}) => {
  const t = useTime();
  const c = easeInOut(part(t, at, 0.75)), a = part(t, at + 0.4, 0.6), o = swift(part(t, out, 0.4));
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" style={{position: 'absolute', left: x - size / 2, top: y - size / 2, overflow: 'visible', opacity: 1 - o, transform: `scale(${1 + o * 0.35})`}}>
      <path d="M349 357.1A136 136 0 1 1 349 154.9" pathLength={1} strokeDasharray={`${c} 2`} stroke="#fff" strokeWidth="52" strokeLinecap="round" fill="none" opacity={c > 0.01 ? 1 : 0} />
      <path d="M250 200L310 256L250 312" stroke={LIME} strokeWidth="48" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={clamp(a * 3)} transform={`translate(${(1 - spring(a)) * -60} 0)`} />
    </svg>
  );
};
const Name: React.FC<{from: number; to?: number; color?: string; ai?: string}> = ({from, to = 99, color = C.ink, ai = LOGO}) => {
  const t = useTime();
  return <>{[...BRAND.name].map((c, i) => { const s = part(t, from + i * 0.045, 0.7), y = 1 - spring(s), o = easeInOut(part(t, to + i * 0.02, 0.2)); return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', color: i >= BRAND.accentFrom ? ai : color, opacity: clamp(s * 2.6) * (1 - o), transform: `translateY(${y * 60 - o * 40}px) `}}>{c}</span>; })}</>;
};

/** An Android phone seen from the front: metal frame, side keys, thin black edge, camera hole and a reflection on the glass. */
export const Phone: React.FC<{width: number; style?: React.CSSProperties; children: React.ReactNode}> = ({width, style, children}) => {
  const u = width / 700, metal = 'linear-gradient(90deg, #6B7280 0%, #E7EAEE 1.1%, #AEB5BE 2.2%, #8B929C 50%, #AEB5BE 97.8%, #E7EAEE 98.9%, #6B7280 100%)';
  const key = (top: number, height: number) => <div style={{position: 'absolute', right: -6 * u, top: top * u, width: 9 * u, height: height * u, borderRadius: `0 ${4 * u}px ${4 * u}px 0`, background: 'linear-gradient(90deg, #7B828C, #D5D9DE 45%, #7F8691)', boxShadow: `inset 0 ${2 * u}px ${2 * u}px #ffffff80, inset 0 ${-2 * u}px ${2 * u}px #0f172a50`}} />;
  const joint = (side: React.CSSProperties) => <div style={{position: 'absolute', width: 9 * u, height: 5 * u, background: '#5B626C66', ...side}} />;
  return (
    <div style={{position: 'absolute', left: (W - width) / 2, width, height: width * 2.11, borderRadius: 92 * u, boxShadow: `0 ${6 * u}px ${14 * u}px #0f172a26, 0 ${34 * u}px ${60 * u}px #0f172a24, 0 ${90 * u}px ${140 * u}px #0f172a1c`, ...style}}>
      {key(300, 190)}{key(545, 112)}
      <div style={{position: 'absolute', inset: 0, borderRadius: 92 * u, background: metal, boxShadow: `inset 0 0 0 ${1.5 * u}px #4B5563aa, inset 0 ${3 * u}px ${3 * u}px #ffffffb0, inset 0 ${-3 * u}px ${3 * u}px #00000040`}} />
      {joint({left: 0, top: 150 * u})}{joint({right: 0, top: 150 * u})}{joint({left: 0, bottom: 150 * u})}{joint({right: 0, bottom: 150 * u})}
      <div style={{position: 'absolute', inset: 8 * u, borderRadius: 84 * u, background: '#050608', boxShadow: `inset 0 0 0 ${1.5 * u}px #2B2F36`}} />
      <div style={{position: 'absolute', inset: 21 * u, borderRadius: 71 * u, overflow: 'hidden', background: '#fff'}}>
        {children}
        <div style={{position: 'absolute', left: '50%', top: 25 * u, width: 27 * u, height: 27 * u, marginLeft: -13.5 * u, borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%, #1B2A4A 0 16%, #0A0F1C 34%, #020305 62%)', boxShadow: `0 0 0 ${1.5 * u}px #0f172a1f`}}><i style={{position: 'absolute', left: '34%', top: '28%', width: '17%', height: '17%', borderRadius: '50%', background: '#9DB7E8b0'}} /></div>
        <div style={{position: 'absolute', left: '50%', bottom: 13 * u, width: 206 * u, height: 7 * u, marginLeft: -103 * u, borderRadius: 4 * u, background: '#0F172A', opacity: 0.8}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: 71 * u, background: 'linear-gradient(118deg, #ffffff66 0%, #ffffff1f 17%, transparent 17.2%, transparent 74%, #0f172a05 74.2%, #0f172a00 100%)', boxShadow: `inset 0 0 ${5 * u}px #0f172a30`}} />
      </div>
    </div>
  );
};

/* -2 to 3: the old way, every meal written down by hand in a notebook. */
const HAND = "'Bradley Hand'", BLUE = '#1D3A8A', GAP = 132, TOP = 470;
type Stroke = {text: string; x: number; row: number; size: number; from: number; length: number; color?: string};
const WRITTEN: Stroke[] = [
  {text: 'Tired of writing', x: 235, row: 0, size: 102, from: -2.2, length: 1.15}, {text: 'every meal?', x: 235, row: 1, size: 102, from: -0.92, length: 0.7},
  {text: 'Rice', x: 235, row: 3, size: 88, from: 0, length: 0.2}, {text: '158 g', x: 720, row: 3, size: 88, from: 0.3, length: 0.2},
  {text: 'Lentils', x: 235, row: 4, size: 88, from: 0.62, length: 0.24}, {text: '198 g', x: 720, row: 4, size: 88, from: 0.96, length: 0.2},
  {text: 'Salmon', x: 235, row: 5, size: 88, from: 1.28, length: 0.24}, {text: '85 g', x: 720, row: 5, size: 88, from: 1.62, length: 0.17},
  {text: 'Olive oil', x: 235, row: 6, size: 88, from: 1.91, length: 0.24}, {text: '? g', x: 745, row: 6, size: 88, from: 2.23, length: 0.12, color: '#E5383B'},
];
const inked = (s: Stroke) => { wide('', 1); pen!.font = `700 ${s.size}px ${HAND}`; return pen!.measureText(s.text).width; };
const Notebook: React.FC = () => {
  const t = useTime();
  const down = swift(part(t, 2.5, 0.55)), base = (row: number) => TOP + row * GAP;
  // Where the tip of the pen is: along the words, and lifted from one word to the next.
  let [px, py, lift, writing] = [WRITTEN[0].x, base(0), 0, 0];
  WRITTEN.forEach((s, i) => {
    if (t < s.from) return;
    const w = inked(s), k = part(t, s.from, s.length), next = WRITTEN[i + 1];
    px = s.x + w * k; py = base(s.row) - 14 - s.size * 0.17 * (1 + Math.sin(k * s.text.length * 5.2)); lift = 0; writing = 1;
    if (k < 1) return;
    writing = 0;
    const end = s.from + s.length, g = next ? easeInOut(part(t, end, next.from - end)) : 0, y1 = next ? base(next.row) - 14 - next.size * 0.17 : py;
    if (next) { px += (next.x - px) * g; py += (y1 - py) * g; lift = Math.sin(g * Math.PI) * 34; }
    else { const o = easeOut(part(t, end, 0.45)); px += o * 190; py += o * 150; }
  });
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${down * 1900}px)`}}>
      <div style={{position: 'absolute', left: 70, top: 250, width: 940, height: 1900, borderRadius: 46, background: '#FFFEFB', border: '2px solid #ECEFF3', boxShadow: '0 40px 100px #0f172a24, 0 6px 18px #0f172a0f'}} />
      <svg width={1080} height={2200} style={{position: 'absolute', overflow: 'visible'}}>
        {[...Array(13)].map((_, i) => <path key={i} d={`M72 ${base(i) + 12}H1008`} stroke="#D5E3F5" strokeWidth={3} />)}
        <path d="M200 252V2150" stroke="#F7B9BC" strokeWidth={3} />
        {[...Array(12)].map((_, i) => { const x = 128 + i * 75; return <g key={i}><circle cx={x} cy={302} r={15} fill="#E2E8F0" /><path d={`M${x} 302C${x - 16} 296 ${x - 16} 212 ${x} 212S${x + 14} 262 ${x + 9} 290`} stroke="#94A3B8" strokeWidth={9} strokeLinecap="round" fill="none" /><path d={`M${x - 9} 262C${x - 9} 232 ${x - 5} 218 ${x} 216`} stroke="#E2E8F0" strokeWidth={3} strokeLinecap="round" fill="none" /></g>; })}
      </svg>
      {WRITTEN.map((s) => {
        const k = part(t, s.from, s.length), w = inked(s);
        if (k <= 0) return null;
        // The ink ends softly at the tip of the pen.
        const edge = `linear-gradient(90deg, #000 ${k * (w + 40) - 26}px, transparent ${k * (w + 40) + 4}px)`;
        return <div key={s.text + s.row} style={{position: 'absolute', left: s.x, top: base(s.row) - s.size * 1.1, width: w + 40, height: s.size * 1.6, lineHeight: `${s.size * 1.6}px`, fontFamily: HAND, fontWeight: 700, fontSize: s.size, whiteSpace: 'pre', color: s.color ?? BLUE, WebkitMaskImage: k < 1 ? edge : undefined, maskImage: k < 1 ? edge : undefined}}>{s.text}</div>;
      })}
      <svg width={420} height={420} viewBox="0 0 420 420" style={{position: 'absolute', left: px - 6, top: py - 6 - lift, overflow: 'visible', filter: `drop-shadow(${-8 - lift * 0.4}px ${14 + lift}px ${9 + lift * 0.3}px #0f172a30)`}}>
        <g transform={`translate(6 6) rotate(${-38 + (writing ? Math.sin(t * 24) * 1.2 : 0)})`}>
          <path d="M0 0L-13 40H13Z" fill="#CBD5E1" /><path d="M0 0L-4 13H4Z" fill={BLUE} />
          <path d="M-13 40H13L23 92H-23Z" fill={C.ink} /><rect x={-23} y={92} width={46} height={330} fill={LOGO} /><rect x={-23} y={92} width={13} height={330} fill="#6FDB1C" opacity={0.65} /><rect x={-23} y={92} width={46} height={12} fill={LIME} />
          <path d="M-23 422H23V446Q23 466 0 466T-23 446Z" fill="#2C7A00" /><rect x={15} y={330} width={13} height={118} rx={6.5} fill={LIME} />
        </g>
      </svg>
    </div>
  );
};

/* 3 to 5.8: the cursor writes, and becomes the logo. */
const Introducing: React.FC = () => {
  const t = useTime();
  const text = TYPED.slice(0, Math.ceil(part(t, 3.08, 0.55) * TYPED.length)), start = 540 - wide(TYPED, SIZE) / 2, out = swift(part(t, 3.92, 0.35));
  return (
    <>
      <div style={{position: 'absolute', left: start, top: 883, fontSize: SIZE, lineHeight: 1.16, fontWeight: 800, letterSpacing: -SIZE * 0.035, color: C.ink, clipPath: `inset(-10% -5% -10% ${out * 106}%)`, transform: `translateX(${out * 120}px)`}}>{text}</div>
      {t < 3.98 ? <div style={{position: 'absolute', left: start + wide(text, SIZE) + 9, top: 898, width: 10, height: 124, borderRadius: 5, background: C.green, opacity: t < 3.68 || Math.floor(t * 8) % 2 ? 1 : 0.25}} /> : null}
    </>
  );
};

/* 5.6 to 9.8: one photo. */
const FOODS = [['egg', 'Boiled egg', '50 g', 78, 390, 190, 200], ['rice', 'Rice', '158 g', 205, 185, 170, 230], ['salmon', 'Salmon', '85 g', 175, 215, 330, 330]] as const;
const Snap: React.FC = () => {
  const t = useTime();
  const scan = part(t, 7.35, 0.75), sum = easeOut(part(t, 8.55, 0.6)), out = swift(part(t, 9.45, 0.55)), flash = part(t, 7.12, 0.5);
  const lock = 1 - 0.035 * Math.sin(part(t, 7.05, 0.4) * Math.PI) + 0.14 * (1 - easeOut(part(t, 6.6, 0.4)));
  return (
    <>
      <Title top={275}><Words text="Just take a photo." from={5.85} to={9.45} green="photo." /></Title>
      <div style={{position: 'absolute', left: 150, top: 500, width: 780, height: 780, opacity: 1 - part(t, 9.5, 0.3), transform: `scale(${1 - out * 0.45})`}}>
        <div style={{position: 'absolute', left: 135, top: 135, width: 510, height: 510, borderRadius: '50%', background: '#fff', boxShadow: '0 24px 50px #1e50001f', transform: `scale(${spring(part(t, 5.85, 0.8))})`}}><div style={{margin: 36, width: 438, height: 438, borderRadius: '50%', border: '4px solid #EEF3F8'}} /></div>
        {FOODS.map(([key, , , , x, y, w], i) => {
          const s = part(t, 6.05 + i * 0.13, 0.85), seen = 0.05 * Math.sin(part(t, 7.45 + (key === 'salmon' ? 0.35 : 0.1), 0.5) * Math.PI);
          return <Img key={key} src={pic(`${key}.svg`)} style={{position: 'absolute', left: x, top: y, width: w, opacity: clamp(s * 3), transform: `translateY(${(1 - spring(s)) * -70}px) scale(${0.86 + 0.14 * spring(s) + seen})`}} />;
        })}
        <svg width={780} height={780} viewBox="-390 -390 780 780" style={{position: 'absolute', opacity: part(t, 6.6, 0.2), transform: `scale(${lock})`}}>
          <defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop stopColor={C.green} stopOpacity="0" /><stop offset="1" stopColor={C.green} stopOpacity=".35" /></linearGradient></defs>
          {[0, 90, 180, 270].map((r) => <path key={r} d="M-300 -205V-232A68 68 0 0 1 -232 -300H-205" transform={`rotate(${r})`} stroke={C.green} strokeWidth={16} strokeLinecap="round" fill="none" />)}
          {scan > 0 && scan < 1 ? <g transform={`translate(0 ${-275 + 550 * easeInOut(scan)})`}><rect x={-280} y={-130 * Math.sin(scan * Math.PI)} width={560} height={130 * Math.sin(scan * Math.PI)} fill="url(#beam)" /><rect x={-290} width={580} height={10} rx={5} fill={C.green} /></g> : null}
        </svg>
        <div style={{position: 'absolute', inset: 0, borderRadius: 90, background: '#fff', opacity: flash > 0 && flash < 1 ? (1 - flash) ** 2 * 0.6 : 0}} />
        <div style={{position: 'absolute', right: -34, top: -34, width: 134, height: 134, borderRadius: '50%', background: LOGO, transform: `scale(${spring(part(t, 8.15, 0.7))})`, opacity: t > 8.15 ? 1 : 0}}>
          <svg width={134} height={134} viewBox="0 0 24 24"><path d="M6.5 12.5L10.3 16.2L17.6 8.4" pathLength={1} strokeDasharray={`${swift(part(t, 8.25, 0.35))} 2`} stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
        </div>
      </div>
      <Touch x={540} y={890} at={7.05} />
      {FOODS.map(([key, name, , kcal], i) => {
        const s = part(t, 8.2 + i * 0.09, 0.7), o = swift(part(t, 9.45 + i * 0.03, 0.3));
        return <div key={key} style={{position: 'absolute', left: 120 + i * 285, top: 1345, width: 270, textAlign: 'center', opacity: clamp(s * 2.6) * (1 - o), transform: `translateY(${(1 - spring(s)) * 50 + o * 30}px)`, color: C.ink}}><div style={{fontSize: 38, fontWeight: 600, color: C.soft, letterSpacing: -0.6}}>{name}</div><div style={{fontSize: 64, fontWeight: 800, letterSpacing: -2}}>{Math.round(kcal * easeOut(part(t, 8.2 + i * 0.09, 0.5)))}</div></div>;
      })}
      <Title top={1525} size={96} style={{opacity: part(t, 8.5, 0.3) * (1 - part(t, 9.5, 0.2)), transform: `scale(${0.92 + 0.08 * spring(part(t, 8.5, 0.8))})`, fontVariantNumeric: 'tabular-nums'}}><span style={{color: LOGO}}>{Math.round(458 * sum)}</span> kcal</Title>
    </>
  );
};

/* 10 to 13.6, THINGS_LATER later: four things roll by. The last one, the streak, opens the page of the badges. */
const ICON = {fill: 'none', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
const THINGS: [string, string, string, string[]][] = [
  ['Scan barcodes', '#DDF3FF', '#0E9BDC', ['M2.75 8.25V7.25C2.75 4.75 4.75 2.75 7.25 2.75H8.25', 'M15.75 2.75H16.75C19.25 2.75 21.25 4.75 21.25 7.25V8.25', 'M21.25 15.75V16.75C21.25 19.25 19.25 21.25 16.75 21.25H15.75', 'M8.25 21.25H7.25C4.75 21.25 2.75 19.25 2.75 16.75V15.75', 'M7.5 8.25V15.75', 'M10.5 8.25V15.75', 'M13.5 8.25V15.75', 'M16.5 8.25V15.75']],
  ['Read labels', '#FFEBD1', '#E98500', ['M7.75 2.75H16.25C19.3 2.75 21.25 4.85 21.25 7.85V16.15C21.25 19.15 19.3 21.25 16.25 21.25H7.75C4.7 21.25 2.75 19.15 2.75 16.15V7.85C2.75 4.85 4.7 2.75 7.75 2.75Z', 'M7.75 8H16.25', 'M7.75 12H16.25', 'M7.75 16H12.25']],
  ['Check halal', '#DFF7CE', LOGO, ['M12 21.25C17.1 21.25 21.25 17.1 21.25 12S17.1 2.75 12 2.75 2.75 6.9 2.75 12 6.9 21.25 12 21.25Z', 'M8.4 12.2L10.9 14.7L15.8 9.6']],
  ['Keep your streak', '#FFE0DE', '#F04438', ['M12 2.75C12.6 5.9 14.3 7.45 15.75 9.2C17.15 10.9 18.75 12.55 18.75 15C18.75 18.6 15.75 21.25 12 21.25C8.25 21.25 5.25 18.6 5.25 15C5.25 12.7 6.35 10.75 7.75 9.5C8 10.9 8.7 11.75 9.6 12.1C9.3 8.6 10.1 5.1 12 2.75Z', 'M12 21.25C10.35 21.25 9.25 20.05 9.25 18.55C9.25 17 10.6 16.15 12 14.75C13.4 16.15 14.75 17 14.75 18.55C14.75 20.05 13.65 21.25 12 21.25Z']],
];
export const Icon: React.FC<{lines: string[]; color: string; size: number; at: number}> = ({lines, color, size, at}) => {
  const t = useTime();
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{overflow: 'visible'}}>{lines.map((d, i) => { const s = easeInOut(part(t, at + i * (0.3 / lines.length), 0.35)); return <path key={i} d={d} pathLength={1} strokeDasharray={`${s} 2`} opacity={s > 0.01 ? 1 : 0} stroke={color} {...ICON} />; })}</svg>;
};
const Circles: React.FC = () => {
  const t = useTime();
  const at = (i: number) => 10 + i * 0.8, slide = [1, 2, 3].reduce((x, i) => x + swift(part(t, at(i) - 0.36, 0.66)), 0), last = swift(part(t, 13.05, 0.62));
  return (
    <>
      {THINGS.map(([name, soft, strong, lines], i) => {
        const off = i - slide, far = Math.min(1, Math.abs(off)), end = i === 3 ? last : 0;
        if (Math.abs(off) > 1.4) return null;
        return (
          <React.Fragment key={name}>
            <div style={{position: 'absolute', left: 280 + off * 900, top: 560 + end * 470, width: 520, height: 520, borderRadius: '50%', background: end ? `rgb(255,${224 + 22 * end},${222 + 11 * end})` : soft, display: 'grid', placeItems: 'center', transform: `scale(${1 - far * 0.2 + end * 1.154})`}}>
              <div style={{opacity: 1 - end * 1.6}}><Icon lines={lines} color={strong} size={270} at={at(i) - 0.05} /></div>
            </div>
            <Title top={1150} size={88} style={{transform: `translateX(${off * 900}px)`, opacity: 1 - far}}><Words text={name} from={at(i) - 0.12} to={i === 3 ? 12.95 : 99} step={0.07} /></Title>
          </React.Fragment>
        );
      })}
    </>
  );
};

/* 13.6 to 19, EARLY earlier: the home page of the app, alive. The same sums as in the app. */
const MACROS: [string, number, string, number[]][] = [['Protein', 120, C.red, [6.3, 4.3, 18.8]], ['Carbs', 230, C.orange, [0.6, 44.5, 0]], ['Fat', 65, C.blue, [5.3, 0.4, 10.5]]];
const EAT = [15.15, 15.7, 16.25];
const Home: React.FC = () => {
  const t = useTime();
  const eaten = EAT.map((at) => easeInOut(part(t, at + 0.1, 0.6))), sum = (v: readonly number[]) => v.reduce((x, y, i) => x + y * eaten[i], 0), kcal = sum(FOODS.map((f) => f[3])), round = 2 * Math.PI * 50;
  const tab = part(t, 18.5, 0.12), gray = '#64748B';
  const text = (left: number, top: number, size: number, weight: number, color = C.ink, more: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', left, top, fontSize: size, lineHeight: 1.2, fontWeight: weight, color, letterSpacing: -size * 0.015, whiteSpace: 'nowrap', ...more});
  const TABS: [string, string][] = [['Home', 'M3.5 10.2L12 3.2L20.500 10.2V18.2C20.500 19.8 19.300 21 17.700 21H14.800V15.500H9.200V21H6.300C4.700 21 3.500 19.800 3.500 18.200Z'], ['Stats', 'M20.500 14.500A9 9 0 1 1 9.500 3.500V14.500ZM14 2.750A7.500 7.500 0 0 1 21.250 10H14Z'], ['', ''], ['Coach', 'M12 3C17 3 21 6.900 21 11.800S17 20.600 12 20.600C10.500 20.600 9.100 20.300 7.900 19.600L3.700 20.600L4.900 16.900C3.700 15.500 3 13.700 3 11.800C3 6.900 7 3 12 3ZM8 12H8.010M12 12H12.010M16 12H16.010'], ['Profile', 'M12 11.500A4.200 4.200 0 1 0 12 3.100A4.200 4.200 0 0 0 12 11.500ZM4.500 20.500C4.500 16.800 7.500 14.800 12 14.800S19.500 16.800 19.500 20.500Z']];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 416, height: 900, transform: `scale(${658 / 416})`, transformOrigin: '0 0'}}>
      <span style={text(25, 13, 16, 700)}>9:41</span>
      <svg style={{position: 'absolute', left: 328, top: 17}} width="62" height="14" viewBox="0 0 64 14" fill={C.ink}><rect y="9" width="3" height="4" rx="1" /><rect x="5" y="6" width="3" height="7" rx="1" /><rect x="10" y="3" width="3" height="10" rx="1" /><rect x="15" width="3" height="13" rx="1" /><rect x="36" y="1" width="24" height="12" rx="4" fill="none" stroke={C.ink} strokeWidth="1.4" /><rect x="38.5" y="3.5" width="16" height="7" rx="2" /></svg>
      <span style={text(25, 56, 14.5, 600, gray)}>Saturday, December 26</span><span style={text(25, 74, 25, 800)}>Today</span>
      {[...'MTWTFSS'].map((d, i) => { const s = spring(part(t, 14.15 + i * 0.04, 0.6)), on = i === 5; return <div key={i} style={{position: 'absolute', left: 25 + i * 54.4, top: 119, width: 39, textAlign: 'center', transform: `scale(${s})`, fontWeight: 700, fontSize: 14, color: on ? '#fff' : C.ink}}><div style={{fontSize: 12, color: on ? C.green : gray, height: 22}}>{d}</div><div style={{height: 39, lineHeight: '37px', borderRadius: 20, border: `1px solid ${on ? C.green : C.line}`, background: on ? C.green : '#F8FAFC'}}>{21 + i}</div></div>; })}
      <svg style={{position: 'absolute', left: 25, top: 200}} width="112" height="112" viewBox="-56 -56 112 112"><circle r="50" fill="none" stroke="#F1F5F9" strokeWidth="9" /><circle r="50" fill="none" stroke={C.green} strokeWidth="9" strokeLinecap="round" transform="rotate(-90)" strokeDasharray={`${round * kcal / 2000} ${round}`} opacity={kcal > 1 ? 1 : 0} /></svg>
      <div style={{position: 'absolute', left: 25, top: 233, width: 112, textAlign: 'center', transform: `scale(${1 + EAT.reduce((v, at) => v + 0.035 * Math.sin(part(t, at + 0.1, 0.5) * Math.PI), 0)})`}}><div style={{fontSize: 26, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.15, fontVariantNumeric: 'tabular-nums'}}>{Math.round(2000 - kcal).toLocaleString('en-US')}</div><div style={{fontSize: 12.5, color: gray, fontWeight: 600}}>kcal left</div></div>
      <span style={text(158, 222, 18, 700)}>Calories</span><span style={text(235, 221, 12.5, 600, LOGO, {background: MINT, borderRadius: 11, padding: '4px 9px', transform: `scale(${spring(part(t, 15.5, 0.6))})`})}>On Track</span>
      <span style={text(158, 252, 12.5, 600, gray)}>Eaten</span><span style={text(158, 272, 15.5, 700)}>{Math.round(kcal)} kcal</span><span style={text(237, 252, 12.5, 600, gray)}>Daily Goal</span><span style={text(237, 272, 15.5, 700)}>2,000 kcal</span>
      {MACROS.map(([name, goal, color, grams], i) => { const g = sum(grams); return <div key={name} style={{position: 'absolute', left: 25 + i * 128, top: 332, width: 109}}><div style={{fontSize: 13.5, fontWeight: 600, color: gray}}><i style={{display: 'inline-block', width: 7, height: 7, borderRadius: 4, background: color, marginRight: 6, verticalAlign: 1.5}} />{name}</div><div style={{fontSize: 16, fontWeight: 700, margin: '5px 0 6px', letterSpacing: -0.4}}>{Math.round(g)}g <span style={{fontSize: 12.5, color: gray, fontWeight: 600}}>/ {goal}g</span></div><div style={{height: 5, borderRadius: 3, background: '#F1F5F9'}}><div style={{height: 5, borderRadius: 3, width: `${100 * g / goal}%`, background: color}} /></div></div>; })}
      <i style={{position: 'absolute', left: 25, right: 26, top: 410, height: 1, background: C.line}} />
      <div style={{position: 'absolute', left: 25, top: 430, width: 41, height: 41, borderRadius: 11, background: '#E0F4FF', display: 'grid', placeItems: 'center'}}><svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 3C12 3 5.500 9.300 5.500 14.300C5.500 18 8.400 20.800 12 20.800S18.500 18 18.500 14.300C18.500 9.300 12 3 12 3Z" fill={C.blue} /></svg></div>
      <span style={text(79, 435, 16, 700)}>Water <span style={{marginLeft: 5, fontWeight: 600, fontSize: 14, color: gray}}>1.0 / 2.0 L</span></span><div style={{position: 'absolute', left: 79, top: 460, display: 'flex', gap: 4}}>{[...Array(8)].map((_, i) => <i key={i} style={{width: 16, height: 5, borderRadius: 3, background: i < 4 ? C.blue : '#EEF2F7'}} />)}</div>
      <span style={{...text(355, 432, 24, 600, C.ink), width: 34, height: 34, lineHeight: '30px', textAlign: 'center', borderRadius: 17, border: `1px solid ${C.line}`}}>+</span>
      <i style={{position: 'absolute', left: 25, right: 26, top: 490, height: 1, background: C.line}} /><span style={text(25, 507, 18, 700)}>Today’s Meals</span>
      {FOODS.map(([key, name, grams, cal], i) => {
        // The newest meal is on top and pushes the others down.
        const s = part(t, EAT[i] + 0.16, 0.6), below = EAT.slice(i + 1).reduce((n, at) => n + easeInOut(part(t, at - 0.05, 0.36)), 0);
        return <div key={key} style={{position: 'absolute', left: 25, right: 26, top: 540 + below * 61, height: 60, borderBottom: `1px solid ${C.line}`, opacity: clamp(s * 2.5), transform: `translateY(${(1 - spring(s)) * -14}px)`, background: `rgba(232,251,224,${clamp(s * 4) * (1 - part(t, EAT[i] + 0.4, 0.7))})`}}><div style={{position: 'absolute', top: 6, width: 48, height: 48, borderRadius: 12, background: '#F8FAFC', display: 'grid', placeItems: 'center'}}><Img src={pic(`${key}.svg`)} style={{width: 42}} /></div><span style={text(62, 10, 16, 700)}>{name}</span><span style={text(62, 31, 13.5, 600, gray)}>{grams}</span><div style={{position: 'absolute', right: 0, top: 10, textAlign: 'right', fontSize: 16, fontWeight: 700, lineHeight: 1.2}}>{cal}<div style={{fontSize: 12.5, color: gray, fontWeight: 600}}>kcal</div></div></div>;
      })}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 94, borderTop: `1px solid ${C.line}`, background: '#fff'}}>
        {TABS.map(([name, d], i) => name ? <div key={name} style={{position: 'absolute', left: 7 + i * 80.5, width: 80, top: 13, textAlign: 'center', fontSize: 12, fontWeight: 600, color: name === 'Coach' && tab > 0.5 ? LOGO : i ? gray : C.ink, transform: name === 'Coach' ? `scale(${1 + 0.08 * Math.sin(part(t, 18.5, 0.3) * Math.PI)})` : undefined}}><svg width="25" height="25" viewBox="0 0 24 24"><path d={d} {...ICON} stroke="currentColor" fill={i ? 'none' : 'currentColor'} strokeWidth={name === 'Coach' ? 1.8 : 1.5} /></svg><div>{name}</div></div> : <div key="scan" style={{position: 'absolute', left: 180, top: 10, width: 56, height: 56, borderRadius: 28, background: C.green, display: 'grid', placeItems: 'center'}}><svg width="32" height="32" viewBox="0 0 24 24"><path d="M2.9 8.200V7.400C2.900 4.900 4.900 2.900 7.400 2.900H8.200M15.800 2.900H16.600C19.100 2.900 21.100 4.900 21.100 7.400V8.200M21.100 15.800V16.600C21.100 19.100 19.100 21.100 16.600 21.100H15.800M8.200 21.100H7.400C4.900 21.100 2.900 19.100 2.900 16.600V15.800" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M12 9.550C11.200 9 10.200 8.750 9.300 8.950C7.600 9.300 6.750 10.850 6.850 12.650C6.980 15 8.400 17.350 10.150 17.400C10.850 17.420 11.300 17.050 12 17.050C12.700 17.050 13.150 17.420 13.850 17.400C15.600 17.350 17.020 15 17.150 12.650C17.250 10.850 16.400 9.300 14.700 8.950C13.800 8.750 12.800 9 12 9.550ZM12.050 8.150C11.950 6.550 13.050 5.450 14.750 5.500C14.800 7.100 13.700 8.150 12.050 8.150Z" fill="#fff" /></svg></div>)}
      </div>
    </div>
  );
};
const Day: React.FC = () => {
  const t = useTime();
  const up = spring(part(t, 13.7, 1.25)), off = swift(part(t, 18.6, 0.6));
  return (
    <>
      <div style={{opacity: 1 - off}}>{([[560, '#F3FCEC'], [420, '#E4F8D6'], [290, '#D3F2BD']] as const).map(([r, c], i) => { const s = (i ? spring(part(t, 13.7 + i * 0.09, 0.9)) : part(t, 13.86, 0.01)) * (1 + 0.015 * Math.sin(t * 1.6 - i)); return <div key={c} style={{position: 'absolute', left: 540 - r, top: 1290 - r, width: r * 2, height: r * 2, borderRadius: '50%', background: c, transform: `scale(${s})`}} />; })}</div>
      <Title top={250} size={116}><Words text="See what is left" from={13.6} to={14.72} /></Title>
      <Title top={384} size={116}><Words text="for today." from={13.85} to={14.76} green="today." /></Title>
      <Phone width={700} style={{top: 640 + (1 - up) * 1300 + off * 1700}}><Home /></Phone>
      <Touch x={666} y={1990} at={18.45} scale={0.85} />
    </>
  );
};

/* 19 to 22.4, EARLY earlier: the coach, in the words of the website. */
const Coach: React.FC = () => {
  const t = useTime();
  const reply = spring(part(t, 20.4, 0.8)), out = easeInOut(part(t, 22.1, 0.35));
  const bubble: React.CSSProperties = {position: 'absolute', fontSize: 54, lineHeight: 1.36, fontWeight: 600, letterSpacing: -1, padding: '40px 50px', width: 760};
  return (
    <>
      <Title top={275}><Words text="Ask your AI coach." from={18.85} to={22.05} green="coach." /></Title>
      <div style={{...bubble, left: 240, top: 527, color: '#fff', opacity: 1 - part(t, 22.1, 0.2)}}><Words text="I have 400 kcal left. What can I have for dinner?" from={18.98} step={0.045} /></div>
      <div style={{opacity: 1 - out, transform: `translateY(${-out * 60}px)`}}>
        <Character name="coach_tomato" from={(19.3 - EARLY + LEAD) * SLOW} width={480} height={360} zoom={1.35} style={{position: 'absolute', left: -10, top: 780, transformOrigin: '50% 85%', transform: `translateY(${(1 - spring(part(t, 19.4, 0.9))) * 50}px)`, opacity: part(t, 19.4, 0.35)}} />
        <Show from={19.8} to={20.4}><div style={{position: 'absolute', left: 80, top: 1140, background: '#F1F5F9', borderRadius: '14px 60px 60px 60px', padding: '44px 50px', display: 'flex', gap: 18, transform: `scale(${0.9 + 0.1 * spring(part(t, 19.8, 0.5))})`, opacity: part(t, 19.8, 0.2), transformOrigin: '0 0'}}>{[0, 1, 2].map((i) => <i key={i} style={{width: 24, height: 24, borderRadius: 12, background: C.muted, transform: `translateY(${-Math.max(0, Math.sin(t * 9 - i * 0.7)) * 10}px)`}} />)}</div></Show>
        {t >= 20.4 ? <div style={{...bubble, left: 80, top: 1140, background: '#F1F5F9', color: C.ink, borderRadius: '14px 56px 56px 56px', transform: `scale(${0.92 + reply * 0.08})`, opacity: part(t, 20.4, 0.25), transformOrigin: '0 0'}}><Words text="Grilled fish with vegetables and a little rice fits well." from={20.5} step={0.055} /></div> : null}
      </div>
    </>
  );
};

/* 22.3 to 26.6: the streak grows and the badges come alive. The page "Streak & Rewards" of the app. */
type Frame = [x: number, y: number, size: number];
/** A square of the artboard of a character, as the app cuts it. Drawn larger than shown, for the camera. */
const Cut: React.FC<{name: string; size: number; frame?: Frame; from: number}> = ({name, size, frame = [128, 60, 344], from}) => {
  const k = size / frame[2], fine = 2.2;
  return <div style={{position: 'relative', width: size, height: size, overflow: 'hidden', margin: '0 auto'}}><Character name={name} from={(from + LEAD) * SLOW} width={Math.round(600 * k * fine)} height={Math.round(450 * k * fine)} style={{position: 'absolute', left: -frame[0] * k, top: -frame[1] * k, transform: `scale(${1 / fine})`, transformOrigin: '0 0'}} /></div>;
};
const BADGES: [character: string, title: string, goal: string, progress: string][] = [
  ['01_splash_wave', 'First Bite', '1st meal', ''], ['lemon', 'Fresh Start', '1st water goal', ''], ['mushroom', 'Full Plate', '3 meals in a day', ''],
  ['eggplant', 'Light & Lean', '1st balanced day', ''], ['peach', 'Vitamin E Calm', '1st freeze saved', ''], ['strawberry', 'Berry Shield', '7-day streak', '6 / 7 days'],
  ['avocado', 'Omega Fuel', '7d protein', '4 / 7 days'], ['orange', 'Vitamin C Glow', '7 breakfasts', '5 / 7 breakfasts'], ['mango', 'Vitamin A Gold', '20 AI scans', '14 / 20 AI scans'],
  ['bell_pepper', 'Rainbow Plate', '20 foods in 7d', '12 / 20 foods in 7d'], ['watermelon', 'Low-Cal Splash', '20d water', '5 / 20 days'], ['kiwi', 'Weekend Hero', '4 weekends', '1 / 4 weekends'],
  ['blueberry', 'Brain Berry', '30 dinners', '6 / 30 dinners'], ['tomato', 'Lycopene Glow', '30 low-sugar', '3 / 30 low-sugar'], ['carrot', 'Beta-Carotene', '50 veggies', '9 / 50 veggies'],
  ['pear', 'Fiber Balance', '30 macro days', '2 / 30 macro days'], ['corn', 'Lutein Crunch', '50 scans', '7 / 50 scans'], ['banana', 'Potassium Pro', '25 weigh-ins', '2 / 25 weigh-ins'],
  ['pumpkin', 'Unstoppable', '100-day streak', '6 / 100 days'], ['coconut', 'Hydro Hero', '180d water', '5 / 180 water days'], ['grapes', 'Resveratrol', '1000 logs', '21 / 1000 logs'],
  ['broccoli', 'Iron Greens', '365 days', '6 / 365 days'], ['pineapple', 'Enzyme Gold', '730 days', '6 / 730 days'], ['dragon_fruit', 'Total Vitality', 'Reach target', 'Reach target'],
];
const SEVEN = 23.45, ALL = 24.45;
/** When a badge is unlocked. */
const opens = (i: number) => (i < 5 ? 0 : i === 5 ? 24.05 : 24.75 + (i - 6) * 0.055);
const Rewards: React.FC = () => {
  const t = useTime();
  const gray = '#64748B', faint = '#94A3B8';
  const seven = easeInOut(part(t, SEVEN, 0.4)), run = easeInOut(part(t, ALL + 0.15, 1)), days = Math.round(6 + seven + 723 * run ** 2.2), count = BADGES.filter((_, i) => t >= opens(i)).length;
  const scroll = 352 * easeInOut(part(t, ALL + 0.3, 1.1));
  const mid = (top: number, size: number, weight: number, color: string): React.CSSProperties => ({position: 'absolute', left: 0, width: 390, top, textAlign: 'center', fontSize: size, lineHeight: 1.25, fontWeight: weight, color, whiteSpace: 'nowrap'});
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 390, height: 846, overflow: 'hidden', color: C.ink, transform: `scale(${658 / 390})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-scroll}px)`}}>
        <div style={{position: 'absolute', left: 28, top: 51, width: 32, height: 32, borderRadius: 17, border: `1px solid ${C.line}`, background: '#F8FAFC', display: 'grid', placeItems: 'center'}}><svg width="16" height="16" viewBox="0 0 24 24"><path d="M15 5L8 12L15 19" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></div>
        <span style={{position: 'absolute', left: 74, top: 55, fontSize: 20, lineHeight: '24px', fontWeight: 800, letterSpacing: -0.4}}>Streak & Rewards</span>
        <span style={{position: 'absolute', right: 20, top: 53, padding: '6px 13px', border: `1px solid ${C.line}`, borderRadius: 16, background: '#F8FAFC', fontSize: 12, fontWeight: 700, lineHeight: '15px'}}>Share</span>
        <div style={{position: 'absolute', left: 0, width: 390, top: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8}}>
          <div style={{transform: `scale(${1 + 0.12 * Math.sin(part(t, SEVEN, 0.5) * Math.PI)})`}}><Cut name="streak_fire" size={48} frame={[186, 124, 228]} from={22.3} /></div>
          <span style={{fontSize: 42, lineHeight: '46px', fontWeight: 800, letterSpacing: -1, fontVariantNumeric: 'tabular-nums'}}>{days}</span>
        </div>
        <div style={mid(151, 14, 700, C.ink)}>Day Streak&nbsp; •&nbsp; Rank: {BADGES[count - 1][1]}</div>
        <div style={mid(173, 12.5, 600, gray)}>Log at least 1 meal every day to keep your streak alive.</div>
        {[...'MTWTFSS'].map((d, i) => { const on = i < 5 ? 1 : i === 5 ? seven : 0; return <div key={i} style={{position: 'absolute', left: 28 + i * 52, top: 205, width: 30, textAlign: 'center', fontSize: 11, fontWeight: 600, color: i === 5 ? LOGO : gray}}><div style={{position: 'relative', height: 30, marginBottom: 5, borderRadius: 15, background: '#F8FAFC', boxShadow: `inset 0 0 0 1px ${C.line}`}}><div style={{position: 'absolute', inset: 0, borderRadius: 15, background: C.green, transform: `scale(${on})`, display: 'grid', placeItems: 'center'}}><svg width="15" height="15" viewBox="0 0 24 24"><path d="M5.250 12.600L9.700 17L18.750 7.500" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></div></div>{d}</div>; })}
        {[270, 326].map((y) => <i key={y} style={{position: 'absolute', left: 28, right: 20, top: y, height: 1, background: '#EEF2F6'}} />)}
        {([['Best Streak', `${days} days`, C.ink], ['Streak Freeze', '2 left', C.blue], ['Badges', `${count} / 24`, LOGO]] as const).map(([name, value, color], i) => <div key={name} style={{position: 'absolute', left: 28 + i * 114, width: 114, top: 281, textAlign: 'center', borderLeft: i ? '1px solid #EEF2F6' : undefined}}><div style={{fontSize: 11.5, lineHeight: '15px', fontWeight: 600, color: gray}}>{name}</div><div style={{fontSize: 15, lineHeight: '21px', fontWeight: 700, color}}>{value}</div></div>)}
        <span style={{position: 'absolute', left: 28, top: 344, fontSize: 15, lineHeight: '19px', fontWeight: 700}}>Milestone Badges</span><span style={{position: 'absolute', right: 20, top: 345, fontSize: 12, lineHeight: '16px', fontWeight: 600, color: gray}}>{count} of 24 unlocked</span>
        {BADGES.map(([character, title, goal, progress], i) => {
          const s = i < 5 ? 1 : easeOut(part(t, opens(i), 0.55)), ring = i < 5 ? 0 : part(t, opens(i), 0.7);
          return (
            <div key={title} style={{position: 'absolute', left: 22 + (i % 3) * 118, top: 378 + Math.floor(i / 3) * 101, width: 118, textAlign: 'center'}}>
              {ring > 0 && ring < 1 ? <div style={{position: 'absolute', left: 29, top: -5, width: 60, height: 60, borderRadius: 30, background: '#BFF09A', opacity: (1 - ring) * 0.8, transform: `scale(${0.4 + easeOut(ring) * 0.95})`}} /> : null}
              <div style={{position: 'relative', opacity: 0.32 + 0.68 * s, transform: `scale(${1 + 0.13 * Math.sin(part(t, opens(i), 0.55) * Math.PI) * (i < 5 ? 0 : 1)})`}}><Cut name={character} size={50} from={i < 5 ? 22.3 : opens(i)} /></div>
              <div style={{fontSize: 12, lineHeight: '15px', marginTop: 4, fontWeight: 700, color: s > 0.4 ? C.ink : gray}}>{title}</div>
              <div style={{fontSize: 10.5, lineHeight: '13px', marginTop: 4, fontWeight: 600, color: s > 0.4 ? LOGO : faint}}>{s > 0.4 ? `${goal} ✓` : progress}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 42, background: '#fff'}} />
      <span style={{position: 'absolute', left: 26, top: 14, fontSize: 15, lineHeight: '18px', fontWeight: 700}}>9:41</span>
      <svg style={{position: 'absolute', right: 22, top: 16}} width="58" height="13" viewBox="0 0 64 14" fill={C.ink}><rect y="9" width="3" height="4" rx="1" /><rect x="5" y="6" width="3" height="7" rx="1" /><rect x="10" y="3" width="3" height="10" rx="1" /><rect x="15" width="3" height="13" rx="1" /><rect x="36" y="1" width="24" height="12" rx="4" fill="none" stroke={C.ink} strokeWidth="1.4" /><rect x="38.5" y="3.5" width="16" height="7" rx="2" /></svg>
    </div>
  );
};
const Badges: React.FC = () => {
  const t = useTime();
  const up = spring(part(t, 22.4, 1.2)), off = swift(part(t, 26, 0.6));
  return (
    <>
      <div style={{opacity: 1 - off}}>{([[560, '#FFF6E9'], [420, '#FFEDD3'], [290, '#FFE1B5']] as const).map(([r, c], i) => <div key={c} style={{position: 'absolute', left: 540 - r, top: 1290 - r, width: r * 2, height: r * 2, borderRadius: '50%', background: c, transform: `scale(${(i ? spring(part(t, 22.4 + i * 0.09, 1)) : part(t, 22.65, 0.01)) * (1 + 0.015 * Math.sin(t * 1.6 - i))})`}} />)}</div>
      <Title top={250} size={116}><Words text="Good habits" from={22.45} to={23.55} /></Title>
      <Title top={384} size={116}><Words text="unlock badges." from={22.65} to={23.58} green="badges." /></Title>
      <Phone width={700} style={{top: 640 + (1 - up) * 1300 + off * 1700}}><Rewards /></Phone>
    </>
  );
};

/* 22.4 to 24: everything gathers around the logo. */
const Around: React.FC = () => {
  const t = useTime();
  const items: React.ReactNode[] = [
    ...THINGS.map(([name, soft, strong, lines]) => <div key={name} style={{width: 170, height: 170, borderRadius: '50%', background: soft, display: 'grid', placeItems: 'center'}}><Icon lines={lines} color={strong} size={88} at={22.5} /></div>),
    ...['rice', 'salmon'].map((n) => <div key={n} style={{width: 170, height: 170, borderRadius: '50%', background: '#F1F5F9', display: 'grid', placeItems: 'center'}}><Img src={pic(`${n}.svg`)} style={{width: 118}} /></div>),
  ];
  return (
    <>
      {items.map((item, i) => {
        const inn = spring(part(t, 22.4 + i * 0.05, 1.1)), away = swift(part(t, 23.2 + i * 0.015, 0.5)), a = i * Math.PI / 3 + (t - 22.4) * 0.4 + away * 0.7, r = (355 + (1 - inn) * 260) * (1 - away);
        return <div key={i} style={{position: 'absolute', left: 540 - 85 + Math.cos(a) * r, top: 800 - 85 + Math.sin(a) * r, transform: `scale(${1 - away * 0.8})`, opacity: clamp(part(t, 22.4 + i * 0.05, 0.4)) * (1 - part(away, 0.7, 0.3))}}>{item}</div>;
      })}
    </>
  );
};
/** `soon`: only the introduction says that the app is still to come. The others show Google's own badge, unchanged
 * and with its clear space (a quarter of its height), so they may only be posted once the app is on Google Play. */
export const End: React.FC<{soon?: boolean}> = ({soon = true}) => {
  const t = useTime();
  const later = useContext(Later);
  const play = spring(part(t, 25.3, 0.9));
  return (
    <>
      <Title top={620} size={184}><Name from={24.45} color="#fff" ai={LIME} /></Title>
      <Title top={850} size={62} style={{color: '#fff', fontWeight: 600, letterSpacing: -1.2}}><Words text={BRAND.tagline} from={24.9} step={0.08} /></Title>
      {soon ? <>
      <div style={{position: 'absolute', left: 0, width: W, top: 1150, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, color: C.ink, opacity: part(t, 25.3, 0.4), transform: `translateY(${(1 - play) * 50}px)`}}>
        <Img src={pic('googleplay.svg')} style={{width: 112}} />
        <div><div style={{fontSize: 38, fontWeight: 600, lineHeight: 1.25, color: C.soft}}>Coming soon to</div><div style={{fontSize: 70, fontWeight: 800, letterSpacing: -2, lineHeight: 1.12}}>Google Play</div></div>
      </div>
      <Character name="02e_allset_jump" from={(25.2 + later + LEAD) * SLOW} width={760} height={570} style={{position: 'absolute', left: 160, top: 1250 + (1 - spring(part(t, 25.2, 1.1))) * 120, opacity: part(t, 25.2, 0.4)}} />
      </> : <>
        <Title top={1100} size={92}><Words text="Download the app" from={25.25} /></Title>
        <Img src={pic('google-play-badge.png')} style={{position: 'absolute', left: 217, top: 1222 + (1 - play) * 50, width: 646, height: 250, opacity: part(t, 25.5, 0.4)}} />
        <Character name="02e_allset_jump" from={(25.6 + later + LEAD) * SLOW} width={560} height={420} style={{position: 'absolute', left: 260, top: 1450 + (1 - spring(part(t, 25.6, 1.1))) * 100, opacity: part(t, 25.6, 0.4)}} />
        <div style={{position: 'absolute', left: 0, width: W, top: 1858, textAlign: 'center', fontSize: 23, lineHeight: 1.3, fontWeight: 600, color: C.muted, opacity: part(t, 25.9, 0.5)}}>Google Play and the Google Play logo are trademarks of Google LLC.</div>
      </>}
    </>
  );
};

/* 26.3 to 28.4: the 16 languages of the app, each written in its own font. */
const LANGUAGES: [name: string, font?: string][][] = [
  [['English'], ['বাংলা', 'Bangla'], ['हिंदी', 'Hindi']], [['Español'], ['Français']], [['Deutsch'], ['中文', 'Chinese'], ['Türkçe']],
  [['한국어', 'Korean'], ['Bahasa Indonesia']], [['日本語', 'Japanese'], ['Русский', 'Russian'], ['اردو', 'Urdu']], [['Português'], ['العربية', 'Arabic']], [['Português (Brasil)']],
];
const Languages: React.FC = () => {
  const t = useTime();
  let n = 0;
  return (
    <>
      <Title top={270} size={128}><Words text="Works in" from={26.4} to={27.98} /></Title>
      <Title top={418} size={128}><Words text="16 languages." from={26.5} to={28} green="16" /></Title>
      {LANGUAGES.map((row, y) => (
        <div key={y} style={{position: 'absolute', left: 0, width: W, top: 690 + y * 132, height: 132, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 64, fontSize: 74, fontWeight: 700, letterSpacing: -1.5, color: C.ink, whiteSpace: 'nowrap'}}>
          {row.map(([name, font]) => {
            const at = 26.6 + n++ * 0.035, s = easeOut(part(t, at, 0.6)), o = easeInOut(part(t, 27.95 + y * 0.02, 0.32)), fresh = 1 - easeInOut(part(t, at + 0.25, 0.5));
            return (
              <span key={name} style={{position: 'relative', fontFamily: font ? `${font}, Jakarta` : undefined, letterSpacing: font ? 0 : undefined, lineHeight: 1.3, ...(font === 'Urdu' ? {fontSize: 86, top: -14} : {}), opacity: s * (1 - o), transform: `translateY(${(1 - s) * 60 - o * 40}px)`}}>
                {name}<span style={{position: 'absolute', left: 0, top: 0, color: LOGO, opacity: fresh}}>{name}</span>
              </span>
            );
          })}
        </div>
      ))}
    </>
  );
};

const FONTS: [string, string, number][] = [['Jakarta', 'jakarta_extrabold', 800], ['Jakarta', 'jakarta_bold', 700], ['Jakarta', 'jakarta_semibold', 600]];
const SCRIPTS = {Bangla: 'hind-700', Hindi: 'hi-700', Chinese: 'zh-400-700', Korean: 'ko-400-700', Japanese: 'ja-400-700', Russian: 'ru-400-700', Urdu: 'ur-400-700', Arabic: 'ar-400-700'};
export const useFonts = () => {
  const [ready, setReady] = useState(false), [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([
      ...FONTS.map(([family, file, weight]) => new FontFace(family, `url(${staticFile(`fonts/${file}.ttf`)})`, {weight: `${weight}`})),
      ...Object.entries(SCRIPTS).map(([family, file]) => new FontFace(family, `url(${staticFile(`fonts/${file}.woff2`)})`, {weight: '700'})),
    ].map(async (font) => document.fonts.add(await font.load()))).then(() => { setReady(true); continueRender(handle); });
  }, [handle]);
  return ready;
};

export const INTRO_FRAMES = Math.floor((LENGTH + AFTER + LEAD) * SLOW * FPS);
export const Intro: React.FC = () => {
  const ready = useFonts(), t = useTime();
  const [x, y, zoom] = keyed(t, CAMERA);
  return (
    <AbsoluteFill style={{fontFamily: 'Jakarta', background: '#fff', overflow: 'hidden'}}>
      {ready ? (
        <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${540 - x * zoom}px, ${960 - y * zoom}px) scale(${zoom})`}}>
          <Show from={-LEAD - 1} to={3.05}><Notebook /></Show>
          <Show from={3} to={4.5}><Introducing /></Show>
          <Show from={3.98} to={10.12}><Shape keys={SHAPE_A} /></Show>
          <Show from={4.3} to={6}><Mark at={4.32} size={340} x={540} y={790} out={5.5} /><Title top={1020} size={164}><Name from={4.6} to={5.5} /></Title></Show>
          <Show from={5.8} to={9.95}><Snap /></Show>
          <Later.Provider value={-EARLY}>
          <Show from={13.6} to={19.1}><Day /></Show>
          <Show from={18.6} to={22.75}><Shape keys={SHAPE_B} /></Show>
          <Show from={18.85} to={22.6}><Coach /></Show>
          </Later.Provider>
          <Later.Provider value={THINGS_LATER}><Show from={10} to={13.67}><Circles /></Show></Later.Provider>
          <Show from={22.25} to={26.7}><Badges /></Show>
          <Show from={26.35} to={28.5}><Languages /></Show>
          <Later.Provider value={AFTER}>
          <Show from={22.4} to={23.85}><Around /></Show>
          <Show from={22.2} to={LENGTH}><Shape keys={SHAPE_C} /></Show>
          <Show from={22.6} to={23.8}><Title top={1290} size={124}><Words text="All in one app." from={22.65} to={23.4} green="one" /></Title></Show>
          <Show from={22.6} to={LENGTH}><Mark at={22.6} size={300} x={540} y={800 - 340 * swift(part(t - AFTER, 23.6, 0.65))} /></Show>
          <Show from={24.35} to={LENGTH}><End /></Show>
          </Later.Provider>
        </AbsoluteFill>
      ) : null}
      <Html5Audio src={staticFile('intro.wav')} />
    </AbsoluteFill>
  );
};
