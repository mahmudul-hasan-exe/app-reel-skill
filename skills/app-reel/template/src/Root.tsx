import React from 'react';
import {Composition, Still} from 'remotion';
import {Cover, MenuCover, WeightCover} from './Cover';
import {INTRO_FRAMES, Intro} from './Intro';
import {MENU_FRAMES, Menu} from './Menu';
import {Post} from './Post';
import {STARTER_FRAMES, Starter} from './Starter';
import {WEIGHT_FRAMES, Weight} from './Weight';

const reel = {fps: 60, width: 1080, height: 1920}, still = {width: 1080, height: 1920};
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Starter" component={Starter} durationInFrames={STARTER_FRAMES} {...reel} />
    <Composition id="Intro" component={Intro} durationInFrames={INTRO_FRAMES} {...reel} />
    <Composition id="Weight" component={Weight} durationInFrames={WEIGHT_FRAMES} {...reel} />
    <Composition id="Menu" component={Menu} durationInFrames={MENU_FRAMES} {...reel} />
    <Still id="Cover" component={Cover} {...still} />
    <Still id="WeightCover" component={WeightCover} {...still} />
    <Still id="MenuCover" component={MenuCover} {...still} />
    <Still id="Post" component={Post} width={1080} height={1350} />
  </>
);
