import {sequence} from './sequence';
export const FRAME_COUNT = sequence.count;
export const FPS = sequence.fps;
export const DURATION = sequence.duration;
export type FrameSet = 'portfolio' | 'portfolio-mobile';
export const frameUrl = (set: FrameSet, i: number) =>
  `${import.meta.env.BASE_URL}frames/${set === 'portfolio-mobile' ? 'mobile' : 'desktop'}/frame_${String(i+1).padStart(5,'0')}.webp?v=${sequence.version}`;

/** Deduplicated downloads and a bounded decoded-frame working set. */
export function loadFrames(set: FrameSet, priority: number[], onFrame: (i: number, image: HTMLImageElement) => void, onEvict: (i: number) => void) {
  const [w,h] = sequence.dimensions[set === 'portfolio-mobile' ? 'mobile' : 'desktop'];
  const capacity = Math.min(FRAME_COUNT, Math.max(8, Math.floor(128 * 1024 * 1024 / (w*h*4))));
  const cache = new Map<number, HTMLImageElement>();
  const inFlight = new Set<number>();
  const failed = new Set<number>();
  let center = 0, stopped = false;
  const valid = (i: number) => i >= 0 && i < FRAME_COUNT;
  let queue = [...new Set([0, ...priority, ...Array.from({length:28},(_,i)=>Math.round(i*(FRAME_COUNT-1)/27))])].filter(valid);
  function pump() {
    while (!stopped && queue.length && inFlight.size < 4) {
      const i = queue.shift()!;
      if (cache.has(i) || inFlight.has(i) || failed.has(i)) continue;
      inFlight.add(i);
      const image = new Image();
      image.decoding = 'async';
      image.src = frameUrl(set,i);
      void image.decode().then(() => {
        if (stopped) return;
        cache.set(i,image);
        onFrame(i,image);
        while (cache.size > capacity) {
          const victim = [...cache.keys()].sort((a,b)=>Math.abs(b-center)-Math.abs(a-center))[0];
          cache.delete(victim);
          onEvict(victim);
        }
      }).catch(() => {failed.add(i);}).finally(() => {inFlight.delete(i); pump();});
    }
  }
  const cancel = () => {stopped = true; queue = []; cache.clear();};
  cancel.limit = () => capacity;
  cancel.prioritize = (index: number) => {
    center = Math.max(0,Math.min(FRAME_COUNT-1,index));
    failed.clear();
    queue = Array.from({length:capacity},(_,j)=>center+(j%2 ? -Math.ceil(j/2) : j/2)).filter(valid);
    pump();
  };
  pump();
  return cancel;
}
