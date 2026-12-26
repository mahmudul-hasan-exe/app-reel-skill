import React from 'react';
import {AbsoluteFill, Html5Audio, staticFile} from 'remotion';
import {C, Character, easeInOut, part, useTime as useSeconds} from './kit';
import {End, FPS, Icon, Key, LEAD, LOGO, Later, Mark, Phone, SHAPE_C, SLOW, Shape, Show, Title, Touch, Words, clamp, easeOut, keyed, spring, swift, useFonts, useTime} from './Intro';

// The second film for Instagram: losing, gaining or keeping weight, and the progress photos.
// Same style and parts as the introduction (Intro.tsx). All times are seconds of the plan.
// The pages follow the app: Analytics, Log Weight, Progress Photo, Progress Photos. In the photos stands our apple, no person.
const ENDING = 1, LENGTH = 28.6 + ENDING;
const CAMERA: Key[] = [
  [0, 540, 960, 1], [2.6, 540, 950, 1.03], [3, 540, 960, 1], [7.45, 540, 960, 1], [8.2, 540, 1500, 1.3], [11.15, 540, 1500, 1.3], [11.8, 540, 960, 1],
  [13.25, 540, 960, 1], [13.85, 540, 1062, 1], [14.85, 540, 1062, 1], [15.5, 540, 960, 1], [16.35, 540, 960, 1], [17.1, 540, 1075, 1.36], [18.1, 540, 1075, 1.36], [18.7, 540, 960, 1], [LENGTH, 540, 960, 1],
];
const seconds = (plan: number) => plan * SLOW;
const mix = (a: number, b: number, s: number) => a + (b - a) * s;

/* 0 to 3: the scale changes its mind all the time. */
const Scale: React.FC = () => {
  const t = useTime();
  const out = swift(part(t, 2.62, 0.45)), shown = [74.2, 74.0, 74.3, 74.1, 74.2, 74.0, 74.2][Math.floor(clamp(t / 2.8) * 6.99)];
  return (
    <>
      <Title top={270} size={122}><Words text="Small changes" from={-0.35} to={2.5} /></Title>
      <Title top={412} size={122}><Words text="are hard to see." from={-0.1} to={2.53} green="hard" /></Title>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${out * 1200}px)`}}>
        <div style={{position: 'absolute', left: 120, top: 660, width: 840, height: 840, borderRadius: '50%', background: '#F1F8FD'}} />
        <div style={{position: 'absolute', left: 232, top: 1372, width: 616, height: 60, borderRadius: 30, background: '#0f172a12'}} />
        <div style={{position: 'absolute', left: 250, top: 1240, width: 580, height: 158, borderRadius: '44px 44px 54px 54px', background: 'linear-gradient(#F8FAFC, #DCE4ED)', boxShadow: 'inset 0 3px 0 #fff, inset 0 -4px 6px #0f172a1a'}} />
        <div style={{position: 'absolute', left: 250, top: 1216, width: 580, height: 48, borderRadius: 24, background: 'linear-gradient(#FFFFFF, #E8EDF3)', boxShadow: '0 5px 10px #0f172a1c'}} />
        <div style={{position: 'absolute', left: 410, top: 1284, width: 260, height: 88, borderRadius: 22, background: C.ink, color: '#fff', textAlign: 'center', fontSize: 58, lineHeight: '86px', fontWeight: 800, letterSpacing: -1, fontVariantNumeric: 'tabular-nums'}}>{shown.toFixed(1)}<span style={{fontSize: 30, fontWeight: 700, color: C.muted, marginLeft: 8, letterSpacing: 0}}>kg</span></div>
        <Character name="02_onboarding_ask" width={960} height={720} style={{position: 'absolute', left: 60, top: 648}} />
      </div>
    </>
  );
};

/* 3 to 6.3: one line, three goals. */
const GOALS = [2.8, 4.05, 5.05];
const Goals: React.FC = () => {
  const t = useTime();
  const [a, b, wide] = keyed(t, [[3.0, 960, 960, 1], [3.6, 790, 1210, 0.9], [3.95, 790, 1210, 0.9], [4.55, 1240, 860, 1.1], [4.95, 1240, 860, 1.1], [5.5, 1040, 1040, 1], [9, 1040, 1040, 1]]);
  const draw = swift(part(t, 2.75, 0.6)), out = easeInOut(part(t, 5.95, 0.35)), line = `M150 ${a}C400 ${a} 560 ${b} 850 ${b}`;
  return (
    <>
      {[['Lose weight.', 'Lose'], ['Gain weight.', 'Gain'], ['Or keep it.', 'keep']].map(([text, green], i) => <Title key={text} top={330} size={140}><Words text={text} from={GOALS[i]} to={i < 2 ? GOALS[i + 1] - 0.16 : 5.95} green={green} /></Title>)}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 50}px)`}}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <defs><linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop stopColor={C.green} stopOpacity=".2" /><stop offset="1" stopColor={C.green} stopOpacity="0" /></linearGradient></defs>
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M110 ${800 + i * 220}H970`} stroke="#EEF2F6" strokeWidth={4} strokeLinecap="round" opacity={part(t, 2.7 + i * 0.05, 0.4)} />)}
          <path d={`${line}V1500H150Z`} fill="url(#under)" opacity={part(t, 3.1, 0.4)} />
          <path d={line} pathLength={1} strokeDasharray={`${draw} 2`} stroke={LOGO} strokeWidth={22} strokeLinecap="round" fill="none" />
          <circle cx={150} cy={a} r={24} fill="#fff" stroke={LOGO} strokeWidth={14} />
        </svg>
        <Character name="01_splash_wave" from={seconds(2.9)} width={600} height={450} style={{position: 'absolute', left: 850 - 300, top: b - 372, opacity: part(t, 2.95, 0.3), transform: `scale(${wide * 1.0}, 1)`, transformOrigin: '50% 82%'}} />
      </div>
    </>
  );
};

/** A photo of our apple in its room. All sizes in points of the page. */
type Shot = {w: number; h: number; size: number; feet: number; wide?: number; name?: string; pose?: number; from?: number; evening?: boolean};
export const Photo: React.FC<Shot> = ({w, h, size, feet, wide = 1, name = '01_splash_wave', pose = 1.4, from, evening}) => {
  const now = useSeconds(), fine = 2.4, k = size / 600;
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: evening ? '#EFE4D6' : '#E4F1F8'}}>
      <svg width={w} height={h} viewBox="0 0 300 390" preserveAspectRatio="xMidYMid slice" style={{position: 'absolute'}}>
        <rect width="300" height="390" fill={evening ? '#F1E7DB' : '#EAF5FB'} />
        <rect x="24" y="34" width="92" height="124" rx="8" fill="#fff" /><rect x="31" y="41" width="78" height="110" rx="4" fill={evening ? '#F9CF98' : '#BFE5FA'} />
        <circle cx={evening ? 88 : 52} cy={evening ? 128 : 66} r="11" fill={evening ? '#F6A94E' : '#FFE08A'} /><path d="M70 41V151M31 96H109" stroke="#fff" strokeWidth="5" />
        <rect x="212" y="54" width="58" height="70" rx="5" fill="#fff" /><rect x="219" y="61" width="44" height="56" rx="3" fill={evening ? '#D9C7AE' : '#CDEBBB'} /><path d="M219 105L234 86L246 98L254 90L263 100V117H219Z" fill={evening ? '#BFA988' : '#9AD87A'} />
        <rect y="262" width="300" height="128" fill={evening ? '#D9BD9A' : '#E9D8BF'} /><rect y="258" width="300" height="7" fill="#fff" opacity=".8" />
        <path d="M252 262C240 232 236 214 240 196C250 208 254 226 255 246C258 220 266 206 280 198C282 220 272 244 260 262Z" fill="#5DB53A" /><path d="M238 260H274L269 298H243Z" fill="#fff" /><path d="M238 260H274L273 268H239Z" fill="#E2E8F0" />
      </svg>
      <Character name={name} from={from ?? now - pose} width={Math.round(size * fine)} height={Math.round(size * 0.75 * fine)} style={{position: 'absolute', left: w / 2 - size / 2, top: feet - 370 * k, transformOrigin: '0 0', transform: `translateX(${size / 2 * (1 - wide)}px) scale(${wide / fine}, ${1 / fine})`}} />
    </div>
  );
};

export const gray = '#64748B', faint = '#94A3B8', pale = '#EEF2F6';
export const text = (left: number, middle: number, size: number, weight: number, color: string = C.ink): React.CSSProperties => ({position: 'absolute', left, top: middle - size * 0.65, fontSize: size, lineHeight: 1.3, fontWeight: weight, color, whiteSpace: 'nowrap', letterSpacing: size > 17 ? -size * 0.02 : 0, fontVariantNumeric: 'tabular-nums'});
export const right = (edge: number, middle: number, size: number, weight: number, color: string = C.ink): React.CSSProperties => ({...text(0, middle, size, weight, color), left: undefined, right: edge});
export const rule = (top: number): React.CSSProperties => ({position: 'absolute', left: 24, right: 24, top, height: 1, background: pale});
const mint: React.CSSProperties = {background: '#E8FBE0', color: '#2F7D00', borderRadius: 20};
export const Status: React.FC<{color?: string; time?: string}> = ({color = C.ink, time = '9:41'}) => (
  <><span style={{...text(26, 23, 15, 700, color)}}>{time}</span><svg style={{position: 'absolute', right: 22, top: 16}} width="58" height="13" viewBox="0 0 64 14" fill={color}><rect y="9" width="3" height="4" rx="1" /><rect x="5" y="6" width="3" height="7" rx="1" /><rect x="10" y="3" width="3" height="10" rx="1" /><rect x="15" width="3" height="13" rx="1" /><rect x="36" y="1" width="24" height="12" rx="4" fill="none" stroke={color} strokeWidth="1.4" /><rect x="38.5" y="3.5" width="16" height="7" rx="2" /></svg></>
);
const Strip: React.FC<{top: number; items: [string, string, string?][]}> = ({top, items}) => <>{items.map(([name, value, color = C.ink], i) => <div key={name} style={{position: 'absolute', left: 24 + i * 114, width: 114, top, textAlign: 'center', borderLeft: i ? `1px solid ${pale}` : undefined}}><div style={{fontSize: 11.5, lineHeight: '15px', fontWeight: 600, color: gray}}>{name}</div><div style={{fontSize: 15, lineHeight: '22px', fontWeight: 700, color, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{value}</div></div>)}</>;

/* The page Analytics, by month, with the sheet Log Weight. */
const WEIGHTS: [day: number, kg: number][] = [[0, 74.2], [7, 73.4], [15, 72.6], [22, 71.9], [29, 71.4]];
const LOG = 8.35, SAVE = 9.95, GROW = 10.2;
const minus = (kg: number) => `${kg < 0 ? '−' : '+'}${Math.abs(kg).toFixed(1)}`;
const Analytics: React.FC = () => {
  const t = useTime();
  const sheet = easeOut(part(t, LOG + 0.05, 0.55)) - swift(part(t, SAVE + 0.05, 0.42)), typed = 71.9 - 0.5 * easeInOut(part(t, 9.05, 0.6)), grow = easeInOut(part(t, GROW, 0.75)), kg = mix(71.9, 71.4, grow);
  const X = (day: number) => 36 + 318 * day / 29, Y = (v: number) => 536 - (v - 71) / 3.4 * 50;
  const old = WEIGHTS.slice(0, 4).map(([d, v]) => [X(d), Y(v)]), tip = [X(mix(22, 29, grow)), Y(kg)], points = [...old, tip];
  const curve = points.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = points[i - 1], c = (x - px) / 2.4; return `C${px + c} ${py + (y - py) * 0.35} ${x - c} ${y - (y - py) * 0.35} ${x} ${y}`; }).join('');
  const waves = 'M36 340C60 330 72 316 92 318S128 344 150 340 190 296 214 300 250 326 270 318 310 302 330 308 348 316 354 318', drawn = easeInOut(part(t, 6.7, 0.9));
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff'}}>
      <span style={text(24, 67, 23, 800)}>Analytics</span>
      <svg style={{position: 'absolute', left: 254, top: 59}} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" /><circle cx="8.4" cy="8.6" r="1.8" /><path d="M3.500 18.500L8.500 14L11.500 16.500L15.500 11.500L21 16.500" /></svg>
      <span style={text(273, 66.500, 12, 700)}>Photos</span><svg style={{position: 'absolute', left: 325, top: 56}} width="18" height="20" viewBox="0 0 24 24"><path d="M12 2.750C12.600 5.900 14.300 7.450 15.750 9.200C17.150 10.900 18.750 12.550 18.750 15C18.750 18.600 15.750 21.250 12 21.250S5.250 18.600 5.250 15C5.250 12.700 6.350 10.750 7.750 9.500C8 10.900 8.700 11.750 9.600 12.100C9.300 8.600 10.100 5.100 12 2.750Z" fill={C.orange} /></svg><span style={right(24, 67, 16, 700)}>12</span>
      <div style={{position: 'absolute', left: 24, right: 24, top: 95, height: 40, border: `1px solid ${C.line}`, borderRadius: 21, background: '#F8FAFC'}}>{['Weekly', 'Monthly', 'Yearly'].map((n, i) => <span key={n} style={{position: 'absolute', left: 5 + i * 110, top: 5, width: 110, height: 30, borderRadius: 15, textAlign: 'center', lineHeight: '30px', fontSize: 12.5, fontWeight: 700, background: i === 1 ? C.green : undefined, color: i === 1 ? '#fff' : gray}}>{n}</span>)}</div>
      {([['Avg Daily', '1,890', 'kcal', C.ink], ['Weight', `${minus(kg - 74.2)} kg`, 'this month', '#15803D'], ['Consistency', '90%', '27/30 days', C.ink]] as const).map(([a, b, c, color], i) => <div key={a} style={{position: 'absolute', left: 24 + i * 124, top: 150, lineHeight: '20px', borderLeft: i ? `1px solid ${pale}` : undefined, paddingLeft: i ? 14 : 0, marginLeft: i ? -14 : 0}}><div style={{fontSize: 11, fontWeight: 600, color: gray, lineHeight: '15px'}}>{a}</div><div style={{fontSize: 18, fontWeight: 700, lineHeight: '24px', color, letterSpacing: -0.4, fontVariantNumeric: 'tabular-nums'}}>{b}</div><div style={{fontSize: 11, fontWeight: 600, color: gray, lineHeight: '15px'}}>{c}</div></div>)}
      <i style={rule(219)} /><span style={text(24, 245, 14.5, 700)}>Calorie Trend</span><span style={right(24, 245, 11, 700, '#15803D')}>Goal 2,000 kcal</span>
      <svg width={390} height={846} style={{position: 'absolute'}}>
        <defs><linearGradient id="kcal" x1="0" y1="0" x2="0" y2="1"><stop stopColor={C.green} stopOpacity=".2" /><stop offset="1" stopColor={C.green} stopOpacity="0" /></linearGradient><linearGradient id="kilo" x1="0" y1="0" x2="0" y2="1"><stop stopColor={C.blue} stopOpacity=".2" /><stop offset="1" stopColor={C.blue} stopOpacity="0" /></linearGradient></defs>
        {[288, 346, 374].map((y) => <path key={y} d={`M24 ${y}H366`} stroke={pale} />)}<path d="M24 306H366" stroke="#A8DE86" strokeDasharray="4 4" />
        <path d={`${waves}V374H36Z`} fill="url(#kcal)" opacity={drawn} /><path d={waves} pathLength={1} strokeDasharray={`${drawn} 2`} stroke={C.green} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M24 542H366" stroke={pale} /><path d={`${curve}V542H36Z`} fill="url(#kilo)" /><path d={curve} stroke={C.blue} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        {old.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" fill={C.blue} />)}
        {[0, 0.25].map((d) => { const w = part(t, GROW + 0.7 + d, 0.7); return w > 0 && w < 1 ? <circle key={d} cx={tip[0]} cy={tip[1]} r={5 + 20 * easeOut(w)} fill={C.blue} opacity={0.3 * (1 - w)} /> : null; })}<circle cx={tip[0]} cy={tip[1]} r="5" fill="#fff" stroke={C.blue} strokeWidth="2.6" />
      </svg>
      {['Nov 29', 'Dec 7', 'Dec 15', 'Dec 23'].map((d, i) => <span key={d} style={{...text(0, 391, 10.5, 600, faint), left: X([2, 10, 18, 26][i]) - 25, width: 50, textAlign: 'center'}}>{d}</span>)}
      <i style={rule(417)} /><span style={text(24, 447, 14.5, 700)}>Weight Progress</span><span style={text(147, 447, 12.5, 700, C.blue)}>{kg.toFixed(1)} kg</span><span style={{...right(82, 447, 11, 700), ...mint, padding: '3px 8px', top: 437}}>-0.7 kg / wk</span><span style={{...right(24, 447, 11, 700), ...mint, padding: '3px 10px', top: 436, border: '1px solid #C9EFB3', transform: `scale(${1 - 0.07 * Math.sin(part(t, LOG - 0.02, 0.25) * Math.PI)})`}}>+ Log</span>
      <span style={text(24, 560, 10.5, 600, faint)}>Start: 74.2 kg</span><span style={right(24, 560, 11, 700, gray)}>Target: 70.0 kg ({(kg - 70).toFixed(1)} kg to go)</span>
      <i style={rule(580)} /><span style={text(24, 604, 14.5, 700)}>Macro Average</span>
      {([['Protein 32%', C.red, 24, 106], ['Carbs 46%', C.orange, 134, 154], ['Fat 22%', C.blue, 292, 74]] as const).map(([n, color, x, w]) => <React.Fragment key={n}><i style={{position: 'absolute', left: x, top: 621, width: w, height: 6, borderRadius: 3, background: color}} /><span style={text(x === 24 ? 24 : x === 134 ? 168 : 306, 643, 11.5, 600, gray)}><i style={{display: 'inline-block', width: 6, height: 6, borderRadius: 3, background: color, marginRight: 6, verticalAlign: 1}} />{n}</span></React.Fragment>)}
      <div style={{position: 'absolute', left: 24, right: 24, top: 666, height: 54, borderRadius: 14, background: '#F4FDE8', color: '#2F7D00', fontSize: 12, lineHeight: '17px', fontWeight: 600, padding: '10px 20px 0 40px', boxSizing: 'border-box'}}><span style={{position: 'absolute', left: 17, top: 17, color: C.green, fontWeight: 800, fontSize: 16}}>+</span>Avg 110 kcal under goal — on pace to hit 70.0 kg in {grow > 0.5 ? 2 : 3} weeks!</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 82, borderTop: `1px solid ${C.line}`, background: '#fff'}}>
        {([['Home', 'M3.500 10.200L12 3.200L20.500 10.200V18.200C20.500 19.800 19.300 21 17.700 21H6.300C4.700 21 3.500 19.800 3.500 18.200Z'], ['Stats', 'M20.500 14.500A9 9 0 1 1 9.500 3.500V14.500ZM14 2.750A7.500 7.500 0 0 1 21.250 10H14Z'], ['', ''], ['Coach', 'M12 3C17 3 21 6.900 21 11.800S17 20.600 12 20.600C10.500 20.600 9.100 20.300 7.900 19.600L3.700 20.600L4.900 16.900C3.700 15.500 3 13.700 3 11.800C3 6.900 7 3 12 3Z'], ['Profile', 'M12 11.500A4.200 4.200 0 1 0 12 3.100A4.200 4.200 0 0 0 12 11.500ZM4.500 20.500C4.500 16.800 7.500 14.800 12 14.800S19.500 16.800 19.500 20.500Z']] as const).map(([n, d], i) => n ? <div key={n} style={{position: 'absolute', left: 4 + i * 76.500, width: 76, top: 12, textAlign: 'center', fontSize: 11, fontWeight: 600, color: i === 1 ? C.ink : faint}}><svg width="22" height="22" viewBox="0 0 24 24"><path d={d} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill={i === 1 ? 'currentColor' : 'none'} /></svg><div>{n}</div></div> : <div key="scan" style={{position: 'absolute', left: 169, top: 9, width: 52, height: 52, borderRadius: 26, background: C.green, display: 'grid', placeItems: 'center'}}><svg width="28" height="28" viewBox="0 0 24 24"><path d="M2.900 8.200V7.400C2.900 4.900 4.900 2.900 7.400 2.900H8.200M15.800 2.900H16.600C19.100 2.900 21.100 4.900 21.100 7.400V8.200M21.100 15.800V16.600C21.100 19.100 19.100 21.100 16.600 21.100H15.800M8.200 21.100H7.400C4.900 21.100 2.900 19.100 2.900 16.600V15.800M8 12H16" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" fill="none" /></svg></div>)}
      </div>
      <div style={{position: 'absolute', inset: 0, background: C.ink, opacity: 0.45 * sheet}} /><Status />
      {sheet > 0.001 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 846 - 400 * sheet, height: 420, borderRadius: '28px 28px 0 0', background: '#fff', boxShadow: '0 -8px 28px #0f172a29'}}>
          <i style={{position: 'absolute', left: 177, top: 12, width: 36, height: 4, borderRadius: 2, background: C.line}} />
          <span style={text(24, 49, 18, 800)}>Log Weight</span><div style={{position: 'absolute', right: 24, top: 34, width: 28, height: 28, borderRadius: 15, border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center'}}><svg width="13" height="13" viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19" stroke={C.ink} strokeWidth="2.600" strokeLinecap="round" /></svg></div>
          <span style={text(24, 90, 12, 600, gray)}>Current Weight</span><span style={text(24, 125, 38, 800)}>{typed.toFixed(1)}<span style={{fontSize: 14, fontWeight: 600, color: faint, marginLeft: 7, letterSpacing: 0}}>kg</span></span>
          {typed < 71.86 ? <span style={{...right(24, 125, 11.500, 700), ...mint, padding: '4px 10px', top: 113}}>{minus(typed - 71.9)} kg this week</span> : null}
          <i style={{position: 'absolute', left: 24, right: 24, top: 150, height: 2, background: C.green}} />
          <span style={text(24, 188, 13.500, 700)}>Date</span><span style={right(24, 188, 12.500, 700, gray)}>Today, Dec 26</span><i style={rule(208)} /><span style={text(24, 228, 13.500, 700)}>Progress Photo</span><span style={right(24, 228, 12.500, 700, LOGO)}>Add photo</span>
          <div style={{position: 'absolute', left: 24, right: 24, top: 262, height: 50, borderRadius: 15, background: C.green, color: '#fff', textAlign: 'center', lineHeight: '50px', fontSize: 15, fontWeight: 700, transform: `scale(${1 - 0.035 * Math.sin(part(t, SAVE - 0.02, 0.22) * Math.PI)})`}}>Save Weight</div>
        </div>
      ) : null}
    </div>
  );
};

/* The page Progress Photos: any two side by side. */
type Taken = [date: string, kg: number, wide: number];
const LOST: Taken[] = [['Dec 26', 71.4, 0.98], ['Dec 19', 71.9, 1.03], ['Dec 12', 72.6, 1.09], ['Dec 4', 73.4, 1.15], ['Nov 27', 74.2, 1.22]];
const GAINED: Taken[] = [['Dec 26', 60.4, 1.06], ['Dec 12', 59.6, 0.99], ['Nov 28', 58.7, 0.92], ['Nov 14', 58.0, 0.85]];
const CARD = {left: 201, top: 102, width: 165, height: 215};
const Photos: React.FC<{taken: Taken[]; days: number; landed?: number}> = ({taken, days, landed = 1}) => {
  const all = landed > 0 ? taken : taken.slice(1), first = taken[taken.length - 1], kg = landed > 0 ? mix(taken[1][1], taken[0][1], landed) : taken[1][1];
  const card = (left: number, [date, weight, wide]: Taken, after: boolean) => (
    <div style={{...CARD, position: 'absolute', left, borderRadius: 18, overflow: 'hidden'}}>
      <Photo w={165} h={215} size={262} feet={156} wide={wide} evening={!after} pose={after ? 1.4 : 3.4} />
      <span style={{position: 'absolute', left: 10, top: 10, padding: '4px 10px', borderRadius: 12, background: after ? C.green : '#0F172AB3', color: '#fff', fontSize: 10.5, lineHeight: '13px', fontWeight: 700}}>{after ? 'After' : 'Before'}</span>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 50, background: '#FFFFFFEB'}}><span style={text(12, 14, 11, 600, gray)}>{date}</span><span style={text(12, 32, 14.5, 700)}>{weight.toFixed(1)} kg</span></div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, boxShadow: `inset 0 0 0 1px ${C.line}`}} />
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff'}}>
      <div style={{position: 'absolute', left: 24, top: 52, width: 32, height: 32, borderRadius: 17, border: `1px solid ${C.line}`, background: '#F8FAFC', display: 'grid', placeItems: 'center'}}><svg width="16" height="16" viewBox="0 0 24 24"><path d="M15 5L8 12L15 19" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></div>
      <span style={text(70, 69, 20, 800)}>Progress Photos</span><span style={{...right(24, 69, 12, 700), ...mint, padding: '6px 13px', top: 54, border: '1px solid #C9EFB3'}}>+ Add</span>
      {card(24, first, false)}{card(201, landed > 0 ? taken[0] : taken[1], true)}
      <i style={rule(333)} /><Strip top={343} items={[['Change', `${minus(kg - first[1])} kg`, LOGO], ['Duration', `${landed > 0 ? days : days - 7} days`], ['Saved', `${all.length} photos`]]} /><i style={rule(390)} />
      <span style={text(24, 413, 11, 700, faint)}>ALL PHOTOS</span><span style={right(24, 413, 11, 600, faint)}>Tap any two to compare</span>
      {all.map(([date, weight, wide], i) => { const picked = i === 0 || i === all.length - 1; return (
        <div key={date} style={{position: 'absolute', left: 24 + (i % 3) * 117.300, top: 430 + Math.floor(i / 3) * 102, width: 107.300, height: 92, borderRadius: 14, overflow: 'hidden'}}>
          <Photo w={107.3} h={92} size={138} feet={62} wide={wide} evening={i > 1} pose={1.4 + i * 0.5} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: '#FFFFFFEB', textAlign: 'center', fontWeight: 600, fontSize: 9.500, lineHeight: '12px', color: gray, paddingTop: 4, boxSizing: 'border-box'}}>{date}<div style={{fontSize: 11, lineHeight: '14px', fontWeight: 700, color: C.ink}}>{weight.toFixed(1)} kg</div></div>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, boxShadow: `inset 0 0 0 ${picked ? 2 : 1}px ${picked ? C.green : C.line}`}} />
        </div>
      ); })}
      <Status />
    </div>
  );
};

/* The camera of the page Progress Photo, and the picture that flies to its place. */
const OPEN = 13.2, SNAP = 14.65, FLY = 14.95, GAIN = 18.55;
const Camera: React.FC = () => {
  const t = useTime();
  const up = swift(part(t, OPEN, 0.55)), fly = easeInOut(part(t, FLY, 0.6)), flash = part(t, SNAP + 0.02, 0.45), ui = 1 - part(t, SNAP + 0.1, 0.2);
  const w = mix(390, CARD.width, fly), h = mix(846, CARD.height, fly), glass: React.CSSProperties = {position: 'absolute', width: 36, height: 36, top: 56, borderRadius: 18, background: '#0F172A80', display: 'grid', placeItems: 'center'};
  return (
    <div style={{position: 'absolute', left: mix(0, CARD.left, fly), top: mix(0, CARD.top, fly) + (1 - up) * 860, width: w, height: h, borderRadius: mix(0, 18, fly), overflow: 'hidden', boxShadow: fly > 0 && fly < 1 ? '0 16px 40px #0f172a33' : undefined}}>
      <Photo w={w} h={h} size={mix(640, 262, fly)} feet={mix(600, 156, fly)} wide={0.98} {...(t < SNAP ? {from: seconds(OPEN)} : {pose: seconds(SNAP - OPEN)})} />
      <div style={{position: 'absolute', inset: 0, opacity: ui, background: 'linear-gradient(#0F172A8C 0%, #0F172A00 15.5%, #0F172A00 71%, #0F172AD9 100%)'}}>
        <Status color="#fff" />
        <div style={{...glass, left: 20}}><svg width="15" height="15" viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg></div>
        <span style={{position: 'absolute', left: 135, width: 120, top: 60, height: 29, lineHeight: '29px', borderRadius: 15, background: '#FFFFFF42', color: '#fff', textAlign: 'center', fontSize: 12, fontWeight: 700}}>Progress Photo</span>
        <div style={{...glass, right: 20}}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20.250 4.500V8.750H16M3.750 19.500V15.250H8M19.600 8.750C18.300 5.900 15.400 3.900 12 3.900C8.750 3.900 5.950 5.750 4.600 8.450M4.400 15.250C5.700 18.100 8.600 20.100 12 20.100C15.250 20.100 18.050 18.250 19.400 15.550" /></svg></div>
        <div style={{position: 'absolute', left: 60, top: 734, width: 44, height: 44, borderRadius: 12, background: '#FFFFFF2E', boxShadow: 'inset 0 0 0 1px #FFFFFF59', display: 'grid', placeItems: 'center'}}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2.750" y="2.750" width="18.500" height="18.500" rx="5" /><circle cx="8.400" cy="8.600" r="1.800" /><path d="M3.500 18.500L8.500 14L11.500 16.500L15.500 11.500L21 16.500" /></svg></div>
        <div style={{position: 'absolute', left: 159, top: 720, width: 72, height: 72, borderRadius: 36, border: '3px solid #fff', boxSizing: 'border-box'}}><div style={{position: 'absolute', inset: 4, borderRadius: 30, background: '#fff', transform: `scale(${1 - 0.13 * Math.sin(part(t, SNAP - 0.02, 0.24) * Math.PI)})`}} /></div>
      </div>
      <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash > 0 && flash < 1 ? (1 - flash) ** 2 * 0.85 : 0}} />
    </div>
  );
};

/* 6.2 to 21: the phone stays, its pages change. */
const TO_PHOTOS = 12.05;
const Device: React.FC = () => {
  const t = useTime();
  const up = spring(part(t, 6.25, 1.2)), off = swift(part(t, 20.6, 0.6)), page = swift(part(t, TO_PHOTOS, 0.5)), other = swift(part(t, GAIN, 0.6)), landed = part(t, FLY + 0.58, 0.01);
  return (
    <>
      <div style={{opacity: 1 - off}}>{([[560, '#EFF9FF'], [420, '#DDF3FF'], [290, '#C6EBFF']] as const).map(([r, c], i) => <div key={c} style={{position: 'absolute', left: 540 - r, top: 1290 - r, width: r * 2, height: r * 2, borderRadius: '50%', background: c, transform: `scale(${spring(part(t, 6.2 + i * 0.09, 1)) * (1 + 0.015 * Math.sin(t * 1.6 - i))})`}} />)}</div>
      <Title top={330} size={116}><Words text="Log your weight." from={6.3} to={7.45} green="weight." /></Title>
      <Title top={330} size={140}><Words text="Take a photo." from={11.85} to={15.0} green="photo." /></Title>
      <Title top={330} size={104}><Words text="See the difference." from={15.3} to={16.4} green="difference." /></Title>
      <Title top={250} size={124}><Words text="It works for" from={18.6} to={20.4} /></Title><Title top={394} size={124}><Words text="gaining, too." from={18.75} to={20.44} green="gaining," /></Title>
      <Phone width={700} style={{top: 640 + (1 - up) * 1300 + off * 1700}}>
        <div style={{position: 'absolute', width: 390, height: 846, overflow: 'hidden', color: C.ink, transform: `scale(${658 / 390})`, transformOrigin: '0 0'}}>
          {page < 1 ? <div style={{position: 'absolute', inset: 0, transform: `translateX(${-page * 120}px)`}}><Analytics /></div> : null}
          {page > 0 && other < 1 ? <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - page) * 390 - other * 120}px)`}}><Photos taken={LOST} days={29} landed={landed && Math.max(0.01, easeInOut(part(t, FLY + 0.6, 0.5)))} /></div> : null}
          {t >= OPEN && landed < 1 ? <Camera /> : null}
          {other > 0 ? <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - other) * 390}px)`}}><Photos taken={GAINED} days={42} /></div> : null}
        </div>
      </Phone>
      <Touch x={784} y={1416} at={LOG - 0.05} scale={0.7} /><Touch x={540} y={1897} at={SAVE - 0.05} scale={0.7} />
      <Touch x={690} y={772} at={TO_PHOTOS - 0.07} scale={0.75} /><Touch x={782} y={777} at={OPEN - 0.07} scale={0.75} /><Touch x={540} y={1936} at={SNAP - 0.03} scale={0.75} />
    </>
  );
};

/* 21 to 23.3: where the photos are kept. */
const LOCK = ['M7.5 10.500H16.500C18.400 10.500 19.750 11.850 19.750 13.750V18C19.750 19.900 18.400 21.250 16.500 21.250H7.500C5.600 21.250 4.250 19.900 4.250 18V13.750C4.250 11.850 5.600 10.500 7.500 10.500Z', 'M7.750 10.500V7C7.750 4.650 9.650 2.750 12 2.750C14.350 2.750 16.250 4.650 16.250 7V10.500', 'M12 14.750V17'];
const Private: React.FC = () => {
  const t = useTime();
  const s = spring(part(t, 20.95, 0.9)), out = swift(part(t, 22.95, 0.45));
  return (
    <>
      <div style={{position: 'absolute', left: 280, top: 540, width: 520, height: 520, borderRadius: '50%', background: '#DFF7CE', display: 'grid', placeItems: 'center', transform: `scale(${s * (1 - out)})`}}><Icon lines={LOCK} color={LOGO} size={270} at={21.15} /></div>
      <Title top={1150} size={104}><Words text="Your photos stay" from={21.1} to={22.85} /></Title><Title top={1275} size={104}><Words text="on your phone." from={21.3} to={22.88} green="phone." /></Title>
    </>
  );
};

export const WEIGHT_FRAMES = Math.floor(LENGTH * SLOW * FPS);
const Film: React.FC = () => {
  const t = useTime();
  const [x, y, zoom] = keyed(t, CAMERA);
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${540 - x * zoom}px, ${960 - y * zoom}px) scale(${zoom})`}}>
      <Show from={-1} to={3.1}><Scale /></Show>
      <Show from={2.7} to={6.35}><Goals /></Show>
      <Show from={6.2} to={21.25}><Device /></Show>
      <Show from={20.9} to={23.45}><Private /></Show>
      <Later.Provider value={ENDING - LEAD}><Ending text="See your progress." green="progress." /></Later.Provider>
    </AbsoluteFill>
  );
};
export const Ending: React.FC<{text: string; green: string; size?: number}> = ({text, green, size = 104}) => {
  const t = useTime();
  return (
    <>
      <Show from={22.2} to={40}><Shape keys={SHAPE_C} /></Show>
      <Show from={22.6} to={23.8}><Title top={1290} size={size}><Words text={text} from={22.6} to={23.4} green={green} /></Title></Show>
      <Show from={22.6} to={40}><Mark at={22.6} size={300} x={540} y={800 - 340 * swift(part(t, 23.6, 0.65))} /></Show>
      <Show from={24.35} to={40}><End soon={false} /></Show>
    </>
  );
};
export const Weight: React.FC = () => (
  <AbsoluteFill style={{fontFamily: 'Jakarta', background: '#fff', overflow: 'hidden'}}>
    {useFonts() ? <Later.Provider value={-LEAD}><Film /></Later.Provider> : null}
    <Html5Audio src={staticFile('weight.wav')} />
  </AbsoluteFill>
);
