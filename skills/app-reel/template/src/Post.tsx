import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from './kit';
import {useFonts} from './Intro';

// Post: an old computer on a desk in the evening tells about the app. Flat drawing, no brand but ours.
const CRT = '#8CF06A';
const T: React.FC<{y: number; size: number; children: React.ReactNode; weight?: number; font?: string; spacing?: number; fill?: string}> = ({y, size, children, weight = 800, font = 'Jakarta', spacing = 0, fill = CRT}) => <text x={0} y={y} textAnchor="middle" fontSize={size} fontWeight={weight} fontFamily={font} letterSpacing={spacing} fill={fill}>{children}</text>;
export const Post: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: '#17241b'}}>
      <svg width={1080} height={1350} viewBox="0 0 1080 1350" style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F2B24A" /><stop offset=".34" stopColor="#8A7A3C" /><stop offset=".7" stopColor="#24382B" /><stop offset="1" stopColor="#16231C" /></linearGradient>
          <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#A5683A" /><stop offset="1" stopColor="#5E3519" /></linearGradient>
          <linearGradient id="case" x1="0" y1="0" x2="1" y2=".7"><stop stopColor="#FBEBCB" /><stop offset=".55" stopColor="#E4D2AE" /><stop offset="1" stopColor="#BFAA84" /></linearGradient>
          <linearGradient id="side" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#F0C47C" /><stop offset="1" stopColor="#CDB083" /></linearGradient>
          <radialGradient id="crt" cx=".5" cy=".45" r=".75"><stop stopColor="#123A1C" /><stop offset="1" stopColor="#05130A" /></radialGradient>
          <radialGradient id="sun" cx="0" cy="0" r="1"><stop stopColor="#FFD98A" stopOpacity=".75" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient>
          <radialGradient id="glow"><stop stopColor="#7BE05A" stopOpacity=".34" /><stop offset="1" stopColor="#7BE05A" stopOpacity="0" /></radialGradient>
          <filter id="blur"><feGaussianBlur stdDeviation="16" /></filter>
          <filter id="light" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 -.32" /></filter>
          <pattern id="scan" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="3" fill="#000" opacity=".22" /></pattern>
        </defs>
        <rect width="1080" height="1350" fill="url(#wall)" />
        <rect width="900" height="900" fill="url(#sun)" />
        {/* notes on the wall */}
        <g transform="translate(66 250) rotate(-3)"><rect width="150" height="196" rx="4" fill="#FFF3D6" />{[40, 68, 96, 124, 152].map((y, i) => <path key={y} d={`M24 ${y}h${[92, 70, 100, 60, 84][i]}`} stroke="#C2A56C" strokeWidth="5" strokeLinecap="round" />)}</g>
        <g transform="translate(886 196) rotate(4)"><rect width="126" height="126" fill="#D9F28C" /><path d="M24 42h72M24 66h54M24 90h64" stroke="#7E9A3A" strokeWidth="5" strokeLinecap="round" /></g>
        <g transform="translate(906 356) rotate(-4)"><rect width="118" height="118" fill="#FFD27A" /><circle cx="59" cy="59" r="30" fill="none" stroke="#B9812A" strokeWidth="7" /><path d="M59 29a30 30 0 0 1 30 30" stroke={'#3DA300'} strokeWidth="7" strokeLinecap="round" fill="none" /></g>
        {/* desk */}
        <rect y="1060" width="1080" height="290" fill="url(#desk)" /><rect y="1060" width="1080" height="6" fill="#D08E55" opacity=".7" />
        {[1112, 1176, 1262].map((y, i) => <path key={y} d={`M${i * 90} ${y}q270 ${14 - i * 9} 540 0t700 6`} stroke="#4A2811" strokeWidth="3" opacity=".25" fill="none" />)}
        <ellipse cx="560" cy="1106" rx="400" ry="34" fill="#2A1507" opacity=".6" filter="url(#blur)" />
        {/* computer */}
        <path d="M262 170L196 226V1010L262 1074Z" fill="url(#side)" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M212 ${800 + i * 26}L246 ${810 + i * 28}`} stroke="#8F7448" strokeWidth="6" strokeLinecap="round" />)}
        <rect x="256" y="166" width="620" height="912" rx="34" fill="url(#case)" /><path d="M290 169H842" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
        <rect x="302" y="216" width="528" height="600" rx="44" fill="#A9946D" /><rect x="312" y="228" width="508" height="582" rx="40" fill="#6E5D3F" /><rect x="328" y="244" width="476" height="550" rx="46" fill="url(#crt)" />
        <path d="M256 866H876" stroke="#A48E66" strokeWidth="4" /><rect x="566" y="920" width="240" height="22" rx="11" fill="#5D4E35" /><rect x="640" y="946" width="92" height="10" rx="5" fill="#A48E66" />
        <circle cx="834" cy="1020" r="9" fill={CRT} filter="url(#light)" />
        <g transform="translate(300 906)"><g transform="scale(.115)"><rect width="512" height="512" rx="116" fill="#3DA300" /><path d="M349 357.1A136 136 0 1 1 349 154.9" stroke="#fff" strokeWidth="52" strokeLinecap="round" fill="none" /><path d="M250 200L310 256L250 312" stroke="#D6FF8A" strokeWidth="48" strokeLinecap="round" strokeLinejoin="round" fill="none" /></g><text x="76" y="41" fontSize="34" fontWeight="800" fontFamily="Jakarta" letterSpacing="-1" fill="#5D4E35">CalGo AI</text></g>
        {/* what the screen says */}
        <g transform="translate(566 0)" filter="url(#light)">
          <T y={312} size={23} font="Menlo" weight={400}>COMING SOON TO GOOGLE PLAY</T>
          <g transform="translate(0 446)" fill="none" strokeLinecap="round"><circle r="80" stroke="#2A5A2C" strokeWidth="17" /><circle r="80" stroke={CRT} strokeWidth="17" strokeDasharray="322 503" transform="rotate(-90)" /></g>
          <T y={452} size={43} spacing={-1}>1,280</T><T y={482} size={19} weight={600}>kcal left</T>
          <T y={606} size={51} spacing={-1.7}>Know what’s</T><T y={664} size={51} spacing={-1.7}>on your plate.</T>
          <text x={-206} y={752} fontSize={22} fontFamily="Menlo" fill={CRT}>calgoai.softsync.agency<tspan>█</tspan></text>
        </g>
        <rect x="328" y="244" width="476" height="550" rx="46" fill="url(#scan)" /><path d="M356 330Q360 268 424 264H560Q400 300 372 470Z" fill="#fff" opacity=".07" />
        <ellipse cx="566" cy="520" rx="520" ry="440" fill="url(#glow)" />
        {/* keyboard */}
        <path d="M300 1150H900L960 1262Q964 1276 948 1276H252Q236 1276 240 1262Z" fill="#2A1507" opacity=".45" transform="translate(6 18)" filter="url(#blur)" />
        <path d="M306 1140H894L950 1246V1262Q950 1272 938 1272H262Q250 1272 250 1262V1246Z" fill="#C9B48C" /><path d="M306 1140H894L950 1246H250Z" fill="#EBDAB7" />
        {[0, 1, 2, 3].map((r) => { const y = 1150 + r * 23, half = 284 + r * 12.2, n = 14; return r < 3 ? Array.from({length: n}, (_, i) => <rect key={`${r}${i}`} x={600 - half + i * (half * 2 / n) + 3} y={y} width={half * 2 / n - 6} height={17} rx={4} fill="#FFF6E0" stroke="#BFA97F" strokeWidth="1.5" />) : <rect key={r} x={430} y={y} width={340} height={17} rx={4} fill="#FFF6E0" stroke="#BFA97F" strokeWidth="1.5" />; })}
      </svg>
      <Character name="01_splash_wave" from={-1.2} width={520} height={390} style={{position: 'absolute', left: -62, top: 868}} />
      <svg width={1080} height={1350} style={{position: 'absolute'}}><rect width="1080" height="1350" filter="url(#grain)" opacity=".13" /></svg>
    </AbsoluteFill>
  );
};
