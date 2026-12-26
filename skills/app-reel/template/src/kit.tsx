import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
// @ts-ignore: the runtime ships without a matching type entry
import RiveCanvas from '@rive-app/canvas-advanced';

export const C = {green: '#58CC02', mint: '#E8FBE0', ink: '#0F172A', soft: '#64748B', muted: '#94A3B8', line: '#E2E8F0', red: '#FF4B4B', orange: '#FF9600', blue: '#1CB0F6', yellow: '#FFC800'};

const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const part = (t: number, from: number, length: number) => clamp((t - from) / length);
export const easeOut = (x: number) => 1 - (1 - x) ** 3;
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const springy = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-6.5 * x) * Math.cos(9 * x) * (1 - x * 0.2));

export const useTime = () => useCurrentFrame() / useVideoConfig().fps;
export const pop = (t: number, at: number, length = 0.6): React.CSSProperties => ({transform: `scale(${springy(part(t, at, length))})`, opacity: clamp((t - at) * 12)});
export const rise = (t: number, at: number, y = 60): React.CSSProperties => {
  const s = easeOut(part(t, at, 0.45));
  return {transform: `translateY(${(1 - s) * y}px)`, opacity: s};
};
export const randoms = (seed: number, count: number) => {
  let s = seed;
  return Array.from({length: count}, () => (s = (s * 16807) % 2147483647) / 2147483647);
};

let runtime: Promise<any> | null = null;
const loadRuntime = () => (runtime ??= (RiveCanvas as any)({locateFile: () => staticFile('rive.wasm')}));

/** A character, drawn for the exact moment of the frame. */
export const Character: React.FC<{name: string; width: number; height: number; zoom?: number; from?: number; style?: React.CSSProperties; bind?: {color?: number; mood?: number}}> = ({name, width, height, zoom = 1, from = 0, style, bind}) => {
  const t = Math.max(0, useTime() - from);
  // Drawn with as many points as the picture has: 1 normally, 2 for a film in 4K.
  const fine = window.devicePixelRatio || 1;
  const canvas = useRef<HTMLCanvasElement>(null);
  const play = useRef<any>(null);
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender(`character ${name}`));
  useEffect(() => {
    (async () => {
      const rive = await loadRuntime();
      const bytes = new Uint8Array(await (await fetch(staticFile(`rive/${name}.riv`))).arrayBuffer());
      const file = await rive.load(bytes);
      play.current = {rive, file, renderer: rive.makeRenderer(canvas.current!), t: -1};
      setReady(true);
    })();
  }, [name]);
  useLayoutEffect(() => {
    if (!ready) return;
    const p = play.current;
    if (p.t < 0 || t < p.t) {
      p.board = p.file.defaultArtboard();
      p.machine = new p.rive.StateMachineInstance(p.board.stateMachineByIndex(0), p.board);
      if (bind) {
        // The values that the app gives to the file.
        const values = p.file.defaultArtboardViewModel(p.board).defaultInstance();
        if (bind.color !== undefined) values.color('color').value = bind.color;
        if (bind.mood !== undefined) values.number('mood').value = bind.mood;
        p.machine.bindViewModelInstance(values);
        p.board.bindViewModelInstance(values);
      }
      p.machine.advance(0);
      p.board.advance(0);
      p.t = 0;
    }
    while (p.t < t - 1e-6) {
      const step = Math.min(1 / 60, t - p.t);
      p.machine.advance(step);
      p.board.advance(step);
      p.t += step;
    }
    const k = (zoom - 1) / 2;
    const r = p.renderer;
    r.clear();
    r.save();
    r.align(p.rive.Fit.contain, p.rive.Alignment.center, {minX: -width * k * fine, minY: -height * k * fine, maxX: width * (1 + k) * fine, maxY: height * (1 + k) * fine}, p.board.bounds);
    p.board.draw(r);
    r.restore();
    r.flush?.();
    p.rive.resolveAnimationFrame();
    continueRender(handle);
  }, [ready, t, handle, width, height, zoom, bind]);
  return <canvas ref={canvas} width={Math.round(width * fine)} height={Math.round(height * fine)} style={{width, height, flex: 'none', ...style}} />;
};
