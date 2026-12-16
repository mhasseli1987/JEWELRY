import {createRemap, type Beat} from './timeRemap';
import {DURATION} from './frames';
import {clamp, easeOutCubic, range} from './math';

const END = DURATION;

/** The vertical portrait edit plays once across the pinned scroll stage. */
export const BEATS: Beat[] = [
  [0, 0],
  [0.1, 0],
  [0.28, END * .22],
  [0.43, END * .41],
  [0.56, END * .61],
  [0.69, END * .81],
  [0.84, END],
  [0.96, END],
  [1, END],
];

export const REMAP = createRemap(BEATS, DURATION);

export type CardWindow = {inA: number; inB: number; outA: number; outB: number; side: 'left' | 'right'};

export const CARDS: CardWindow[] = [
  {inA: 0.22, inB: 0.25, outA: 0.34, outB: 0.37, side: 'left'},
  {inA: 0.46, inB: 0.49, outA: 0.59, outB: 0.62, side: 'right'},
  {inA: 0.71, inB: 0.74, outA: 0.84, outB: 0.87, side: 'left'},
];

export function cardAmount(u: number, w: CardWindow): number {
  if (u <= w.inA || u >= w.outB) return 0;
  if (u < w.inB) return easeOutCubic(range(u, w.inA, w.inB));
  if (u <= w.outA) return 1;
  const t = range(u, w.outA, w.outB);
  return 1 - t * t * t;
}

export const holdAmount = (u: number, w: CardWindow) => clamp((u - w.inA) / (w.outB - w.inA));
export const HERO_OUT: [number, number] = [0.1, 0.17];
export const OUTRO_IN: [number, number] = [0.9, 0.97];

/** Focal positions in the source portrait film at key moments. */
export const FOCAL: [t: number, x: number, y: number][] = [
  [0, 0.5, 0.5],
  [END * .22, 0.5, 0.48],
  [END * .41, 0.5, 0.5],
  [END * .61, 0.5, 0.49],
  [END, 0.5, 0.5],
];

export function focalAt(t: number): [number, number] {
  let i = 0;
  while (i < FOCAL.length - 2 && t > FOCAL[i + 1][0]) i++;
  const [t0, x0, y0] = FOCAL[i];
  const [t1, x1, y1] = FOCAL[i + 1];
  const k = clamp((t - t0) / (t1 - t0));
  return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
}
