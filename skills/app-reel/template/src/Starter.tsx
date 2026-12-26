import React from 'react';
import {AbsoluteFill, Html5Audio, staticFile} from 'remotion';
import {BRAND} from './brand';
import {C, Character, part} from './kit';
import {FPS, Key, LEAD, Later, Phone, SLOW, Show, Title, Touch, Words, easeOut, keyed, spring, swift, useFonts, useTime} from './Intro';
import {Ending, Status, gray, right, rule, text} from './Weight';

// The smallest whole film: a question, one page of the app in the phone, the end page. Copy it to begin a new film.
// All times are seconds of the plan (one plan second = SLOW real seconds). `ENDING` moves the end page:
// it opens at 22.2 + ENDING, its last chord is at 24 + ENDING.
const ENDING = -13, LENGTH = 28.6 + ENDING;
const CAMERA: Key[] = [[0, 540, 960, 1], [4.4, 540, 960, 1], [5.2, 540, 1090, 1.25], [6.6, 540, 1090, 1.25], [7.2, 540, 960, 1], [LENGTH, 540, 960, 1]];

const Question: React.FC = () => (
  <>
    <Title top={300} size={132}><Words text="One short" from={-0.3} to={2.3} /></Title>
    <Title top={452} size={132}><Words text="question?" from={0} to={2.33} green="question?" /></Title>
    <Character name="02_onboarding_ask" width={960} height={720} style={{position: 'absolute', left: 60, top: 800}} />
  </>
);

/** A page of the app in points, 390 by 846. Copy sizes, words and colours from the real app. */
const Page: React.FC = () => {
  const t = useTime();
  const full = easeOut(part(t, 5.4, 0.8));
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff'}}>
      <span style={text(24, 72, 23, 800)}>Page</span>
      <span style={text(24, 130, 15, 700)}>A value</span><span style={right(24, 130, 15, 700, BRAND.main)}>{Math.round(100 * full)}%</span>
      <div style={{position: 'absolute', left: 24, right: 24, top: 150, height: 8, borderRadius: 4, background: '#F1F5F9'}}><div style={{width: `${100 * full}%`, height: 8, borderRadius: 4, background: BRAND.main}} /></div>
      <i style={rule(180)} /><span style={text(24, 204, 12.5, 600, gray)}>Everything here follows the app.</span>
      <Status />
    </div>
  );
};

const Device: React.FC = () => {
  const t = useTime(), up = spring(part(t, 2.5, 1.1)), off = swift(part(t, 7.5, 0.6));
  return (
    <>
      <Title top={330} size={116}><Words text="Show one thing." from={2.7} to={4.4} green="one" /></Title>
      <Phone width={700} style={{top: 640 + (1 - up) * 1300 + off * 1700}}>
        <div style={{position: 'absolute', width: 390, height: 846, overflow: 'hidden', color: C.ink, transform: `scale(${658 / 390})`, transformOrigin: '0 0'}}><Page /></div>
      </Phone>
      {/* A point (x, y) of the page stands at 211 + x * 1.687, 661 + y * 1.687 in the picture. */}
      <Touch x={211 + 195 * 1.687} y={661 + 154 * 1.687} at={5.3} scale={0.75} />
    </>
  );
};

export const STARTER_FRAMES = Math.floor(LENGTH * SLOW * FPS);
const Film: React.FC = () => {
  const [x, y, zoom] = keyed(useTime(), CAMERA);
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${540 - x * zoom}px, ${960 - y * zoom}px) scale(${zoom})`}}>
      <Show from={-1} to={2.8}><Question /></Show>
      <Show from={2.5} to={8.2}><Device /></Show>
      <Later.Provider value={ENDING - LEAD}><Ending text="One clear promise." green="promise." /></Later.Provider>
    </AbsoluteFill>
  );
};
export const Starter: React.FC = () => (
  <AbsoluteFill style={{fontFamily: 'Jakarta', background: '#fff', overflow: 'hidden'}}>
    {useFonts() ? <Later.Provider value={-LEAD}><Film /></Later.Provider> : null}
    <Html5Audio src={staticFile('starter.wav')} />
  </AbsoluteFill>
);
