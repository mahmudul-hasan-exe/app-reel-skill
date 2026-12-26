import {score} from './sound.mjs';
// The same moments as in src/Starter.tsx, in plan seconds: end = 24 + ENDING rounded to an odd number, length = LENGTH.
score(process.argv[2], {length: 15.6, end: 11}, ({pluck, pop, whoosh}) => {
  [2.45, 4.7, 6.9, 7.7, 10.2].forEach((x) => whoosh(x, 0.032));
  pop(5.3, 440); [76, 79, 84].forEach((m, i) => pluck(6.1 + i * 0.08, m, 0.14)); pop(9.65, 520);
});
