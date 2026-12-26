import React from 'react';
import {AbsoluteFill, Html5Audio, Img, staticFile} from 'remotion';
import {C, Character, easeInOut, part} from './kit';
import {FPS, Key, LEAD, LOGO, Later, Phone, SLOW, Show, Title, Touch, Words, clamp, easeOut, keyed, spring, swift, useFonts, useTime} from './Intro';
import {Ending, Status, gray, right, rule, text} from './Weight';

// The third film for Instagram: the menu of a restaurant, read by the app.
// Same style and parts as the introduction (Intro.tsx). All times are seconds of the plan.
// The pages follow the app: AI Scanner (Menu), Menu, the dish, Today. The three best dishes are the ones
// that MenuDish.best (lib/models/menu_dish.dart) chooses with 720 of 2,000 kcal left.
const ENDING = -3, LENGTH = 28.6 + ENDING, seconds = (plan: number) => plan * SLOW;
const mix = (a: number, b: number, s: number) => a + (b - a) * s;
const faint = '#94A3B8', pale = '#EEF2F6';
type Dish = {name: string; kcal: number; protein: number; price: string};
const D = (name: string, kcal: number, protein: number, price: string): Dish => ({name, kcal, protein, price});
const LENTIL = D('Lentil soup', 310, 18, '6.50'), GREEK = D('Greek salad', 340, 11, '7.50'), BOWL = D('Chicken rice bowl', 620, 45, '11.00'), SALMON = D('Grilled salmon', 540, 42, '14.50'), CURRY = D('Chickpea curry', 610, 24, '10.50'), PASTA = D('Mushroom pasta', 780, 22, '11.50'), PIZZA = D('Margherita pizza', 890, 34, '10.00'), BURGER = D('Burger & fries', 1080, 41, '12.50');
const CARD: [string, Dish[]][] = [['Starters', [LENTIL, GREEK]], ['Mains', [BOWL, SALMON, CURRY]], ['Classics', [PASTA, PIZZA, BURGER]]];

/** The printed menu, 640 by 880. `ask`: how far the question marks have replaced the prices, for every row. */
export const Paper: React.FC<{ask?: (row: number) => number; best?: boolean}> = ({ask = () => 0, best}) => {
  let row = 0;
  return (
    <div style={{position: 'absolute', width: 640, height: 880, borderRadius: 30, background: '#FFFDF8', boxShadow: '0 30px 70px #0f172a2e, 0 4px 12px #0f172a14', color: C.ink}}>
      <div style={{position: 'absolute', inset: 20, borderRadius: 18, border: '2px solid #E9DFCB'}} />
      <div style={{position: 'absolute', left: 14, width: 640, top: 50, textAlign: 'center', fontSize: 62, lineHeight: 1.2, fontWeight: 800, letterSpacing: 14}}>MENU</div>
      <div style={{position: 'absolute', left: 280, top: 136, width: 80, height: 5, borderRadius: 3, background: '#D9A74A'}} />
      {CARD.map(([part, dishes], p) => <React.Fragment key={part}>
        <div style={{position: 'absolute', left: 60, top: [162, 368, 634][p] - (p === 2 ? 0 : 0), fontSize: 24, lineHeight: 1.3, fontWeight: 700, color: '#B07C1E', letterSpacing: 1}}>{part}</div>
        {dishes.map((dish, i) => {
          const a = ask(row++), on = best && dish === BOWL;
          return (
            <div key={dish.name} style={{position: 'absolute', left: 40, right: 40, top: [198, 404, 670][p] + i * 60, height: 58, borderRadius: 29, background: on ? C.green : undefined, color: on ? '#fff' : undefined, lineHeight: '56px', whiteSpace: 'nowrap'}}>
              <span style={{position: 'absolute', left: 20, fontSize: 32, fontWeight: 700, letterSpacing: -0.6}}>{dish.name}</span>
              {on ? <span style={{position: 'absolute', right: 20, fontSize: 26, fontWeight: 700}}>Best for you</span> : <span style={{position: 'absolute', right: 20, fontSize: 28, fontWeight: 600, color: gray, opacity: 1 - clamp(a * 3)}}>{dish.price}</span>}
              {a > 0 ? <span style={{position: 'absolute', right: 8, top: 5, height: 48, lineHeight: '46px', padding: '0 20px', borderRadius: 24, background: '#FFEBD1', color: '#C46F00', fontSize: 27, fontWeight: 700, transform: `scale(${spring(a)})`}}>? kcal</span> : null}
            </div>
          );
        })}
      </React.Fragment>)}
    </div>
  );
};

/* 0 to 5.8: the menu and its questions; then it goes into the picture of the camera. */
const RISE = 5.0, LAND = 5.95, PAPER = 236 * 658 / 390;
const Table: React.FC = () => {
  const t = useTime();
  const come = spring(part(t, -0.4, 1.1)), alone = swift(part(t, 2.6, 0.55)), go = easeInOut(part(t, RISE + 0.05, LAND - RISE - 0.07));
  const w = mix(mix(600, 700, alone), PAPER, go), x = 540, y = mix(mix(1070, 1130, alone), 1375, go);
  return (
    <>
      <Title top={225} size={146}><Words text="Eating out?" from={-0.4} to={2.5} green="out?" /></Title>
      <Title top={398} size={104}><Words text="So many choices." from={0.5} to={2.53} /></Title>
      <Title top={270} size={118}><Words text="But how many" from={2.75} to={4.9} /></Title>
      <Title top={408} size={118}><Words text="calories?" from={2.95} to={4.93} green="calories?" /></Title>
      <div style={{position: 'absolute', left: x - w / 2, top: y - w * 0.6875 + (1 - come) * 260, width: 640, height: 880, opacity: come, filter: `brightness(${1 - 0.19 * part(go, 0.45, 0.55)})`, transformOrigin: '0 0', transform: `scale(${w / 640})`}}><Paper ask={(row) => part(t, 3.15 + row * 0.1, 0.55) * (1 - part(t, 4.75, 0.25))} /></div>
      <Character name="02_onboarding_ask" width={760} height={570} style={{position: 'absolute', left: 430 + alone * 760, top: 1190, opacity: come}} />
    </>
  );
};

/* The pages in the phone, in points: 390 by 846. */
const MODE = 6.4, SHOOT = 7.75, READ = 7.95, DONE = 9.45;
const Glass: React.FC<{left: number; top: number; children: React.ReactNode}> = ({left, top, children}) => <div style={{position: 'absolute', left, top, width: 40, height: 40, borderRadius: 20, background: '#0F172A80', boxShadow: 'inset 0 0 0 1px #FFFFFF29', display: 'grid', placeItems: 'center'}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{children}</svg></div>;
const Scanner: React.FC = () => {
  const t = useTime();
  const chosen = easeInOut(part(t, MODE, 0.22)), flash = part(t, SHOOT + 0.03, 0.45), reading = part(t, READ, 0.25), done = 100 * easeOut(part(t, READ + 0.1, DONE - READ - 0.25)), round = 2 * Math.PI * 70;
  const hint = (words: string, shown: number) => <div style={{position: 'absolute', left: 0, right: 0, top: words.includes('page') ? 626 : 566, textAlign: 'center', opacity: shown}}><span style={{display: 'inline-block', padding: '7px 14px', borderRadius: 20, background: '#0F172AA6', color: '#fff', fontSize: 12, lineHeight: '16px', fontWeight: 600}}>{words}</span></div>;
  const corners = (w: number, h: number) => <svg width={390} height={846} style={{position: 'absolute', opacity: part(t, LAND, 0.18) * (1 - chosen)}}>{[[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => <path key={`${a}${b}`} d={`M${195 - a * w / 2} ${423 - b * (h / 2 - 38)}V${423 - b * (h / 2 - 22)}Q${195 - a * w / 2} ${423 - b * h / 2} ${195 - a * (w / 2 - 22)} ${423 - b * h / 2}H${195 - a * (w / 2 - 38)}`} stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />)}</svg>;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#C99C6B', overflow: 'hidden'}}>
      <svg width={390} height={846} style={{position: 'absolute'}}>
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={i * 70 - 10} width={69} height={846} fill={['#D6AC7C', '#CFA373', '#D9B082'][i % 3]} /><path d={`M${i * 70 + 14} 0C${i * 70 + 22} 300 ${i * 70 + 4} 520 ${i * 70 + 18} 846`} stroke="#B98A5A" strokeOpacity=".28" strokeWidth="2" fill="none" /></g>)}
        <circle cx="372" cy="150" r="66" fill="#0f172a14" /><circle cx="370" cy="144" r="64" fill="#fff" /><circle cx="370" cy="144" r="44" fill="none" stroke="#E8EDF3" strokeWidth="3" />
        <path d="M22 640V812M12 640V676Q12 688 22 688T32 676V640" stroke="#E8EDF3" strokeWidth="6" strokeLinecap="round" fill="none" />
      </svg>
      {t >= LAND - 0.03 ? <div style={{position: 'absolute', left: 195 - 118, top: 423 - 162.25, width: 640, height: 880, transformOrigin: '0 0', transform: `scale(${236 / 640})`}}><Paper /></div> : null}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - reading}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#0D1424A6 0%, #0D142426 30%, #0D142433 60%, #0D1424E6 100%)'}} />
        {chosen < 1 ? corners(250, 250) : null}
        {t >= MODE ? <Character name="scan_menu" from={seconds(MODE)} width={455} height={624} style={{position: 'absolute', left: 60, top: 238, transformOrigin: '0 0', transform: `scale(${270 / 455})`, opacity: chosen}} /> : null}
        {hint('Center your meal inside the frame', part(t, LAND, 0.18) * (1 - chosen))}{hint('Fit the menu page in the frame', chosen)}
        <Glass left={24} top={54}><path d="M6 6L18 18M18 6L6 18" /></Glass><Glass left={326} top={54}><path d="M13.500 2.750L5 13.500H11.500L10.500 21.250L19 10.500H12.500Z" /></Glass>
        <div style={{position: 'absolute', left: 0, right: 0, top: 63, textAlign: 'center', color: '#fff', fontSize: 17, lineHeight: '22px', fontWeight: 700}}>AI Scanner</div>
        <div style={{position: 'absolute', left: 24, top: 690, width: 342, height: 42, borderRadius: 21, background: '#0F172AA6', boxShadow: 'inset 0 0 0 1px #FFFFFF29'}}>
          {['Scan Food', 'Barcode', 'Label', 'Menu'].map((name, i) => <span key={name} style={{position: 'absolute', left: 7 + i * 83.5, top: 6, width: 77.5, height: 30, borderRadius: 15, lineHeight: '29px', textAlign: 'center', color: '#fff', fontSize: 11.5, fontWeight: 700, background: i === 0 ? `rgba(88,204,2,${1 - chosen})` : i === 3 ? `rgba(88,204,2,${chosen})` : undefined}}>{name}</span>)}
        </div>
        <Glass left={48} top={770}><rect x="2.750" y="2.750" width="18.500" height="18.500" rx="5" /><circle cx="8.400" cy="8.600" r="1.800" /><path d="M3.500 18.500L8.500 14L11.500 16.500L15.500 11.500L21 16.500" /></Glass><Glass left={302} top={770}><circle cx="11" cy="11" r="7.500" /><path d="M16.500 16.500L21 21" /></Glass>
        <div style={{position: 'absolute', left: 159, top: 754, width: 72, height: 72, borderRadius: 36, border: '4px solid #fff', boxSizing: 'border-box'}}><div style={{position: 'absolute', inset: 4, borderRadius: 30, background: '#fff', transform: `scale(${1 - 0.13 * Math.sin(part(t, SHOOT - 0.02, 0.24) * Math.PI)})`}} /></div>
      </div>
      {reading > 0 ? (
        <div style={{position: 'absolute', inset: 0, background: '#0F172A8C', opacity: reading, color: '#fff', textAlign: 'center'}}>
          <svg width={164} height={164} viewBox="-82 -82 164 164" style={{position: 'absolute', left: 113, top: 308}}><circle r="70" fill="none" stroke="#FFFFFF40" strokeWidth="9" /><circle r="70" fill="none" stroke={C.green} strokeWidth="9" strokeLinecap="round" transform="rotate(-90)" strokeDasharray={`${round * done / 100} ${round}`} /></svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 372, fontSize: 28, lineHeight: '36px', fontWeight: 800, fontVariantNumeric: 'tabular-nums'}}>{Math.round(done)}%</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 488, fontSize: 18, lineHeight: '23px', fontWeight: 700}}>Reading the menu...</div><div style={{position: 'absolute', left: 0, right: 0, top: 515, fontSize: 13, lineHeight: '17px', fontWeight: 600, opacity: 0.8}}>Finding what fits your day</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash > 0 && flash < 1 ? (1 - flash) ** 2 * 0.85 : 0}} />
      <Status color="#fff" time="7:30" />
    </div>
  );
};

const FORK = ['M5.750 3V7.250C5.750 9 7.100 10.350 8.850 10.350C10.600 10.350 11.950 9 11.950 7.250V3M8.850 3V21', 'M17.750 21V3C15.500 4.100 14.250 6.750 14.250 9.750V12.250C14.250 13.200 15.050 14 16 14H17.750'];
const Fork: React.FC<{size: number}> = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{FORK.map((d) => <path key={d} d={d} />)}</svg>;
const Back: React.FC<{top?: number}> = ({top = 52}) => <div style={{position: 'absolute', left: 24, top, width: 32, height: 32, borderRadius: 17, border: `1px solid ${C.line}`, background: '#F8FAFC', display: 'grid', placeItems: 'center'}}><svg width="16" height="16" viewBox="0 0 24 24"><path d="M15 5L8 12L15 19" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></div>;
/** Name and details on the left, calories on the right. */
const Head: React.FC<{top: number; dish: Dish; details: React.ReactNode}> = ({top, dish, details}) => <><span style={text(24, top + 13, 19, 700)}>{dish.name}</span><span style={text(24, top + 36, 12.5, 600, gray)}>{details}</span><span style={right(24, top + 13, 22, 800)}>{dish.kcal}</span><span style={right(24, top + 36, 11, 600, faint)}>kcal</span></>;
/** Every bar fills towards a third of the day: 120, 230 and 65 g. */
const Macros: React.FC<{top: number; fill?: number}> = ({top, fill = 1}) => <>{([['Protein', 45, 40, C.red], ['Carbs', 65, 76.7, C.orange], ['Fat', 20, 21.7, C.blue]] as const).map(([name, grams, third, color], i) => <div key={name} style={{position: 'absolute', left: 24 + i * 124, top, width: 94}}><div style={{fontSize: 12.5, lineHeight: '16px', fontWeight: 600, color: gray}}><i style={{display: 'inline-block', width: 6, height: 6, borderRadius: 3, background: color, marginRight: 6, verticalAlign: 1.5}} />{name}</div><div style={{fontSize: 18, lineHeight: '24px', fontWeight: 700, margin: '4px 0 5px'}}>{grams}g</div><div style={{height: 4, borderRadius: 2, background: '#F1F5F9'}}><div style={{height: 4, borderRadius: 2, width: `${Math.min(1, grams / third) * 100 * fill}%`, background: color}} /></div>{i ? <i style={{position: 'absolute', left: -15, top: 2, width: 1, height: 42, background: pale}} /> : null}</div>)}</>;

const LIT = [11.35, 11.95, 12.55], PICK = 14.35, LOG = 15.75;
const Result: React.FC = () => {
  const t = useTime();
  // The reason of each of the three lights up when the film speaks of it.
  const reason = (words: string, i: number) => { const on = easeOut(part(t, LIT[i], 0.3)) * (1 - part(t, 13.45, 0.35)); return <span style={{position: 'relative', color: on > 0.5 ? '#2F7D00' : undefined}}><i style={{position: 'absolute', left: -7, right: -7, top: -3, bottom: -3, borderRadius: 11, background: '#D9F6C6', opacity: on, transform: `scale(${0.8 + 0.2 * on})`}} /><span style={{position: 'relative'}}>{words}</span></span>; };
  const come = (i: number): React.CSSProperties => { const s = spring(part(t, DONE + 0.05 + i * 0.07, 0.7)); return {position: 'absolute', left: 0, right: 0, opacity: s, transform: `translateY(${(1 - s) * 26}px)`}; };
  const row = (dish: Dish, top: number, i: number, details: React.ReactNode) => <div key={dish.name} style={{...come(i), top, height: 74}}><div style={{position: 'absolute', left: 24, top: 12, width: 50, height: 50, borderRadius: 14, background: '#E8FBE0', display: 'grid', placeItems: 'center'}}><Fork size={22} /></div><span style={text(86, 27, 14.5, 700)}>{dish.name}</span><span style={text(86, 47, 12.5, 600, gray)}>{details}</span><span style={right(24, 27, 14.5, 700)}>{dish.kcal.toLocaleString('en-US')}</span><span style={right(24, 47, 11, 600, faint)}>kcal</span><i style={rule(74)} /></div>;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff'}}>
      <Back /><span style={text(70, 69, 20, 800)}>Menu</span>
      <div style={{...come(0), top: 0}}><span style={text(24, 116, 15, 700)}>Best for you</span><span style={right(24, 116, 12.5, 600, gray)}>720 kcal left today</span></div>
      <div style={{...come(1), top: 0, height: 262}}><div style={{position: 'absolute', left: 12, right: 12, top: 132, height: 126, borderRadius: 18, background: '#F1F5F9', opacity: Math.sin(part(t, PICK, 0.35) * Math.PI)}} /><Head top={138} dish={BOWL} details={reason('Most protein', 0)} /><Macros top={201} fill={easeOut(part(t, DONE + 0.3, 0.8))} /></div>
      <i style={rule(265)} />{row(SALMON, 265, 2, <>{reason('Lightest', 1)}<span style={{marginLeft: 9}}>• Protein 42g</span></>)}{row(CURRY, 339, 3, <>{reason('Fits your day', 2)}<span style={{marginLeft: 9}}>• Protein 24g</span></>)}
      <div style={{...come(4), top: 0}}><span style={text(24, 440, 15, 700)}>More on the menu</span></div>
      {[LENTIL, GREEK, PASTA, PIZZA, BURGER].map((dish, i) => row(dish, 454 + i * 74, 5 + i, `Protein ${dish.protein}g`))}
      <Status time="7:30" />
    </div>
  );
};

const Choice: React.FC = () => {
  const t = useTime();
  const button = (left: number, width: number, words: string, main: boolean) => <div style={{position: 'absolute', left, top: 766, width, height: 52, borderRadius: 16, textAlign: 'center', lineHeight: '50px', fontSize: 15, fontWeight: 700, boxSizing: 'border-box', background: main ? C.green : '#fff', color: main ? '#fff' : C.ink, border: main ? undefined : `1px solid ${C.line}`, transform: main ? `scale(${1 - 0.04 * Math.sin(part(t, LOG - 0.02, 0.22) * Math.PI)})` : undefined}}>{words}</div>;
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#F1FCE6, #D3F3B4 278px)'}}>
      <Back top={50} /><div style={{position: 'absolute', left: 147, top: 105, width: 96, height: 96, borderRadius: 48, background: '#fff', boxShadow: '0 10px 24px #46A30226', display: 'grid', placeItems: 'center'}}><Fork size={44} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, bottom: 0, borderRadius: '28px 28px 0 0', background: '#fff'}} /><i style={{position: 'absolute', left: 176, top: 262, width: 38, height: 4, borderRadius: 2, background: C.line}} />
      <Head top={282} dish={BOWL} details="1 bowl (420 g) • 8.4/10" />
      {([['Half', '210g'], ['One', '420g'], ['One & half', '630g'], ['Two', '840g']] as const).map(([name, grams], i) => <div key={name} style={{position: 'absolute', left: 24 + i * 85.5, top: 346, width: 85.5, height: 50, textAlign: 'center', borderBottom: i === 1 ? `2px solid ${C.green}` : undefined, color: i === 1 ? '#46A302' : C.ink, fontSize: 13, lineHeight: '18px', fontWeight: 700}}>{name}<div style={{fontSize: 12.5, fontWeight: 600, color: i === 1 ? '#46A302' : gray}}>{grams}</div></div>)}<i style={rule(397)} />
      <Macros top={416} /><i style={rule(486)} /><span style={right(24, 512, 12.5, 700, '#2F7D00')}>Edit</span>
      {button(24, 134, 'Menu', false)}{button(170, 196, 'Log to Dinner', true)}
      <Status time="7:30" />
    </div>
  );
};

const COUNT = 16.55, BEFORE: [string, string, number][] = [['salmon', 'Salmon & rice', 620], ['egg', 'Eggs & toast', 340], ['yogurt', 'Yogurt', 160], ['lentils', 'Lentils', 160]];
const Today: React.FC = () => {
  const t = useTime();
  const s = easeInOut(part(t, COUNT, 0.8)), kcal = mix(1280, 1900, s), round = 2 * Math.PI * 46, down = easeInOut(part(t, COUNT - 0.1, 0.45)), fresh = spring(part(t, COUNT, 0.7));
  const meal = (top: number, name: string, amount: number, picture: React.ReactNode, style?: React.CSSProperties) => <div key={name} style={{position: 'absolute', left: 0, right: 0, top, height: 66, ...style}}><div style={{position: 'absolute', left: 24, top: 8, width: 50, height: 50, borderRadius: 14, background: '#F1F8EC', display: 'grid', placeItems: 'center'}}>{picture}</div><span style={text(86, 33, 14.5, 700)}>{name}</span><span style={right(24, 24, 14.5, 700)}>{amount}</span><span style={right(24, 43, 11, 600, faint)}>kcal</span><i style={rule(66)} /></div>;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff'}}>
      <span style={text(24, 60, 13, 600, gray)}>Saturday, December 26</span><span style={text(24, 84, 23, 800)}>Today</span>
      {[...'MTWTFSS'].map((d, i) => <div key={i} style={{position: 'absolute', left: 24 + i * 51, top: 110, width: 36, textAlign: 'center', fontSize: 13, fontWeight: 700, color: i === 5 ? '#fff' : C.ink}}><div style={{fontSize: 11, height: 20, color: i === 5 ? C.green : gray}}>{d}</div><div style={{height: 36, lineHeight: '34px', borderRadius: 18, boxSizing: 'border-box', border: `1px solid ${i === 5 ? C.green : C.line}`, background: i === 5 ? C.green : '#F8FAFC'}}>{21 + i}</div></div>)}
      <svg style={{position: 'absolute', left: 24, top: 186}} width="104" height="104" viewBox="-52 -52 104 104"><circle r="46" fill="none" stroke="#F1F5F9" strokeWidth="9" /><circle r="46" fill="none" stroke={C.green} strokeWidth="9" strokeLinecap="round" transform="rotate(-90)" strokeDasharray={`${round * kcal / 2000} ${round}`} /></svg>
      <div style={{position: 'absolute', left: 24, top: 217, width: 104, textAlign: 'center'}}><div style={{fontSize: 24, lineHeight: '28px', fontWeight: 800, letterSpacing: -0.6, fontVariantNumeric: 'tabular-nums'}}>{Math.round(2000 - kcal)}</div><div style={{fontSize: 11.5, lineHeight: '15px', fontWeight: 600, color: gray}}>kcal left</div></div>
      <span style={text(148, 215, 17, 700)}>Calories</span><span style={{...text(222, 215, 11.5, 700, LOGO), top: 204, background: '#E8FBE0', borderRadius: 11, padding: '3px 9px'}}>On Track</span>
      <span style={text(148, 242, 11.5, 600, gray)}>Eaten</span><span style={text(148, 260, 14.5, 700)}>{Math.round(kcal).toLocaleString('en-US')} kcal</span><span style={text(238, 242, 11.5, 600, gray)}>Daily Goal</span><span style={text(238, 260, 14.5, 700)}>2,000 kcal</span>
      {([['Protein', 75, 120, 120, C.red], ['Carbs', 150, 215, 230, C.orange], ['Fat', 43, 63, 65, C.blue]] as const).map(([name, a, b, goal, color], i) => { const g = mix(a, b, s); return <div key={name} style={{position: 'absolute', left: 24 + i * 120, top: 312, width: 102}}><div style={{fontSize: 12.5, lineHeight: '16px', fontWeight: 600, color: gray}}><i style={{display: 'inline-block', width: 6, height: 6, borderRadius: 3, background: color, marginRight: 6, verticalAlign: 1.5}} />{name}</div><div style={{fontSize: 15, lineHeight: '24px', fontWeight: 700}}>{Math.round(g)}g <span style={{fontSize: 12, color: gray, fontWeight: 600}}>/ {goal}g</span></div><div style={{height: 5, borderRadius: 3, background: '#F1F5F9'}}><div style={{height: 5, borderRadius: 3, width: `${100 * g / goal}%`, background: color}} /></div></div>; })}
      <i style={rule(384)} /><span style={text(24, 413, 17, 700)}>Today’s Meals</span>
      {BEFORE.map(([key, name, amount], i) => meal(434 + (i + down) * 66, name, amount, <Img src={staticFile(`intro/${key}.svg`)} style={{width: 40}} />))}
      {t > COUNT ? meal(434, BOWL.name, BOWL.kcal, <Fork size={22} />, {opacity: fresh, transform: `translateY(${(1 - fresh) * -14}px)`, background: `rgba(232,251,224,${clamp(fresh * 2) * (1 - part(t, COUNT + 0.7, 0.8))})`}) : null}
      <Status time="7:30" />
    </div>
  );
};

/* 5 to 19.4: the phone stays, its pages change. */
const X = (x: number) => 211 + x * 658 / 390, Y = (y: number) => 661 + y * 658 / 390;
const OFF = 18.6;
const Device: React.FC = () => {
  const t = useTime();
  const up = spring(part(t, RISE, 1.1)), off = swift(part(t, OFF, 0.6)), a = easeInOut(part(t, DONE, 0.3)), b = swift(part(t, PICK + 0.08, 0.5)), c = swift(part(t, LOG + 0.12, 0.5));
  const page = (from: number, to: number, child: React.ReactNode) => <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - from) * 390 - to * 120}px)`}}>{child}</div>;
  return (
    <>
      <div style={{opacity: 1 - off}}>{([[560, '#F3FCEC'], [420, '#E4F8D6'], [290, '#D0F2B8']] as const).map(([r, color], i) => <div key={color} style={{position: 'absolute', left: 540 - r, top: 1290 - r, width: r * 2, height: r * 2, borderRadius: '50%', background: color, transform: `scale(${spring(part(t, RISE + i * 0.09, 1)) * (1 + 0.015 * Math.sin(t * 1.6 - i))})`}} />)}</div>
      <Title top={330} size={116}><Words text="Scan the menu." from={5.25} to={9.2} green="menu." /></Title>
      <Title top={330} size={116}><Words text="See what fits." from={9.5} to={10.75} green="fits." /></Title>
      <Title top={330} size={116}><Words text="Pick your dish." from={13.75} to={15.75} green="dish." /></Title>
      <Title top={330} size={104}><Words text="Your day adds up." from={16.1} to={18.45} green="day" /></Title>
      <Phone width={700} style={{top: 640 + (1 - up) * 1300 + off * 1700}}>
        <div style={{position: 'absolute', width: 390, height: 846, overflow: 'hidden', color: C.ink, transform: `scale(${658 / 390})`, transformOrigin: '0 0'}}>
          {a < 1 ? <Scanner /> : null}
          {a > 0 && b < 1 ? <div style={{position: 'absolute', inset: 0, opacity: a}}>{page(1, b, <Result />)}</div> : null}
          {b > 0 && c < 1 ? page(b, 0, <Choice />) : null}
          {c > 0 ? page(c, 0, <Today />) : null}
        </div>
      </Phone>
      <Touch x={X(320)} y={Y(711)} at={MODE - 0.04} scale={0.75} /><Touch x={X(195)} y={Y(790)} at={SHOOT - 0.03} scale={0.75} />
      <Touch x={X(230)} y={Y(163)} at={PICK - 0.05} scale={0.75} /><Touch x={X(268)} y={Y(792)} at={LOG - 0.05} scale={0.75} />
    </>
  );
};

const CAMERA: Key[] = [
  [0, 540, 960, 1], [2.5, 540, 950, 1.025], [2.95, 540, 960, 1], [5.05, 540, 960, 1], [5.95, 540, 1088, 1], [8.7, 540, 1088, 1], [9.5, 540, 960, 1], [10.6, 540, 960, 1], [11.35, 540, 1075, 1.34], [13.3, 540, 1075, 1.34], [13.95, 540, 960, 1],
  [14.6, 540, 960, 1], [15.2, 540, 1088, 1], [15.95, 540, 1088, 1], [16.5, 540, 960, 1], [LENGTH, 540, 960, 1],
];
export const MENU_FRAMES = Math.floor(LENGTH * SLOW * FPS);
const Film: React.FC = () => {
  const [x, y, zoom] = keyed(useTime(), CAMERA);
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${540 - x * zoom}px, ${960 - y * zoom}px) scale(${zoom})`}}>
      <Show from={RISE} to={OFF + 0.65}><Device /></Show>
      <Show from={-1} to={LAND}><Table /></Show>
      <Later.Provider value={ENDING - LEAD}><Ending text="Eat out. Stay on track." green="track." size={88} /></Later.Provider>
    </AbsoluteFill>
  );
};
export const Menu: React.FC = () => (
  <AbsoluteFill style={{fontFamily: 'Jakarta', background: '#fff', overflow: 'hidden'}}>
    {useFonts() ? <Later.Provider value={-LEAD}><Film /></Later.Provider> : null}
    <Html5Audio src={staticFile('menu.wav')} />
  </AbsoluteFill>
);
