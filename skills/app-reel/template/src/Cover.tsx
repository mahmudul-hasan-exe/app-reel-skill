import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND} from './brand';
import {C, Character} from './kit';
import {useFonts} from './Intro';
import {Paper} from './Menu';
import {Photo} from './Weight';

// Cover of the introduction reel: its last page, drawn closer together. The profile shows only the
// middle of a cover (3:4, from 240 to 1680; older places 1:1, from 420 to 1500), so all words stand there.
const line = (top: number, size: number, weight: number): React.CSSProperties => ({position: 'absolute', left: 0, width: 1080, top, textAlign: 'center', fontSize: size, lineHeight: 1.15, fontWeight: weight, whiteSpace: 'nowrap'});
export const Cover: React.FC = () => {
  if (!useFonts()) return null;
  return (
    <AbsoluteFill style={{fontFamily: 'Jakarta', background: '#fff', overflow: 'hidden', color: '#fff'}}>
      <div style={{position: 'absolute', left: 540 - 1700, top: 1040 - 3400, width: 3400, height: 3400, borderRadius: '50%', background: BRAND.main}} />
      <svg width={250} height={250} viewBox="0 0 512 512" style={{position: 'absolute', left: 415, top: 312}}>
        <path d="M349 357.1A136 136 0 1 1 349 154.9" stroke="#fff" strokeWidth="52" strokeLinecap="round" fill="none" />
        <path d="M250 200L310 256L250 312" stroke="#D6FF8A" strokeWidth="48" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div style={{...line(560, 184, 800), letterSpacing: -6.4}}>{BRAND.name.slice(0, BRAND.accentFrom)}<span style={{color: BRAND.accent}}>{BRAND.name.slice(BRAND.accentFrom)}</span></div>
      <div style={{...line(795, 62, 600), letterSpacing: -1.2}}>{BRAND.tagline}</div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1092, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, color: C.ink}}>
        <Img src={staticFile('intro/googleplay.svg')} style={{width: 112}} />
        <div><div style={{fontSize: 38, fontWeight: 600, lineHeight: 1.25, color: C.soft}}>Coming soon to</div><div style={{fontSize: 70, fontWeight: 800, letterSpacing: -2, lineHeight: 1.12}}>Google Play</div></div>
      </div>
      <Character name="02e_allset_jump" from={-6} width={660} height={495} style={{position: 'absolute', left: 210, top: 1140}} />
    </AbsoluteFill>
  );
};

// Cover of the film about weight and progress photos: the two photos of the app, larger. Same safe area.
export const WeightCover: React.FC = () => {
  if (!useFonts()) return null;
  const card = (left: number, tag: string, date: string, kg: string, after: boolean) => (
    <div style={{position: 'absolute', left, top: 740, width: 434, height: 640, borderRadius: 48, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 60px #0f172a38'}}>
      <Photo w={434} h={640} size={680} feet={455} wide={after ? 0.98 : 1.16} evening={!after} pose={after ? 1.4 : 3.4} />
      <span style={{position: 'absolute', left: 26, top: 26, padding: '10px 26px', borderRadius: 40, background: after ? C.green : '#0F172AB3', fontSize: 32, lineHeight: 1.25, fontWeight: 700}}>{tag}</span>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 146, boxSizing: 'border-box', padding: '20px 32px', background: '#fff', color: C.ink}}><div style={{fontSize: 30, lineHeight: 1.25, fontWeight: 600, color: C.soft}}>{date}</div><div style={{fontSize: 48, lineHeight: 1.25, fontWeight: 800, letterSpacing: -1}}>{kg} kg</div></div>
    </div>
  );
  return (
    <AbsoluteFill style={{fontFamily: 'Jakarta', background: '#fff', overflow: 'hidden', color: '#fff'}}>
      <div style={{position: 'absolute', left: 540 - 1700, top: 1140 - 3400, width: 3400, height: 3400, borderRadius: '50%', background: BRAND.main}} />
      <div style={{...line(330, 156, 800), letterSpacing: -5}}>See your</div>
      <div style={{...line(496, 156, 800), letterSpacing: -5, color: BRAND.accent}}>progress.</div>
      {card(86, 'Before', 'Nov 27', '74.2', false)}{card(560, 'After', 'Dec 26', '71.4', true)}
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1470, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, color: C.ink, fontSize: 76, fontWeight: 800, letterSpacing: -2.4}}>
        <Img src={staticFile('intro/icon.svg')} style={{width: 104, borderRadius: 26}} />{BRAND.name}
      </div>
    </AbsoluteFill>
  );
};

// Cover of the film about the menu of a restaurant. Same safe area.
export const MenuCover: React.FC = () => {
  if (!useFonts()) return null;
  return (
    <AbsoluteFill style={{fontFamily: 'Jakarta', background: '#fff', overflow: 'hidden', color: '#fff'}}>
      <div style={{position: 'absolute', left: 540 - 1700, top: 1240 - 3400, width: 3400, height: 3400, borderRadius: '50%', background: BRAND.main}} />
      <div style={{...line(290, 148, 800), letterSpacing: -5}}>What should</div>
      <div style={{...line(448, 148, 800), letterSpacing: -5, color: BRAND.accent}}>I order?</div>
      <div style={{position: 'absolute', left: 110, top: 690, transformOrigin: '0 0', transform: 'scale(1.04)'}}><Paper best /></div>
      <Character name="02_onboarding_ask" from={-1.2} width={760} height={570} style={{position: 'absolute', left: 470, top: 1090}} />
    </AbsoluteFill>
  );
};
