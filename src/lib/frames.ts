/** Full-resolution frames supplied in 1-png-frames.zip. */
export const SOURCE_FRAME_COUNT = 251;
export const OUTPUT_FPS = 25;
export const FRAME_COUNT = SOURCE_FRAME_COUNT;
export const FPS = OUTPUT_FPS;
export const DURATION = (FRAME_COUNT - 1) / FPS;

export type FrameSet = 'portfolio' | 'portfolio-mobile';

// The fast earring push-in moves too far for a dissolve between neighbours.
export const CLOSEUP_START = 24;
export const CLOSEUP_END = 34;
const CLOSEUP_HALF = [24.5, 27.5, 28.5, 29.5, 30.5, 31.5, 32.5, 33.5];
const CLOSEUP_EXTRA = new Set(CLOSEUP_HALF);
export const CLOSEUP_PRIORITY = Array.from({length: CLOSEUP_END - CLOSEUP_START + 1},
  (_, i) => CLOSEUP_START + i);

const frameName = (index: number) => String(Math.floor(index) + 1).padStart(4, '0');

export const frameUrl = (_set: FrameSet, i: number) => {
  const root = `${import.meta.env.BASE_URL}frames/`;
  if (i >= CLOSEUP_START && i <= CLOSEUP_END) {
    return `${root}earring-closeup-v1/${frameName(i)}${Number.isInteger(i) ? '' : '-half'}.webp`;
  }
  return `${root}portfolio_${frameName(i)}.webp?v=png251`;
};

/** Draw one motion-compensated sample, never a dissolve, during the zoom. */
export function closeupSample(position: number, has: (i: number) => boolean) {
  const floor = Math.floor(position);
  const local = [floor, floor + 1];
  if (CLOSEUP_EXTRA.has(floor + 0.5)) local.push(floor + 0.5);
  let nearest: number | undefined;
  for (const i of local) {
    if (has(i) && (nearest === undefined || Math.abs(i - position) < Math.abs(nearest - position))) nearest = i;
  }
  return nearest;
}

function loadOrder(count: number, priority: number[]): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const push = (i: number) => {
    if (i < 0 || i >= count || seen.has(i)) return;
    seen.add(i);
    order.push(i);
  };
  priority.forEach(push);
  for (let stride = 32; stride >= 1; stride /= 2) {
    for (let i = 0; i < count; i += stride) push(i);
  }
  push(count - 1);
  CLOSEUP_HALF.forEach(push);
  return order;
}

function loadOne(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
    img.decode().then(() => resolve(img), reject);
  });
}

/** Load the opening frame, then stream the rest coarse-to-fine. */
export function loadFrames(
  set: FrameSet,
  priority: number[],
  onFrame: (index: number, img: HTMLImageElement) => void,
) {
  const queue = loadOrder(FRAME_COUNT, priority);
  let cancelled = false;

  const worker = async () => {
    while (!cancelled && queue.length) {
      // Removing before awaiting means each index can only be decoded once.
      const i = queue.shift()!;
      try {
        const img = await loadOne(frameUrl(set, i));
        if (!cancelled) onFrame(i, img);
      } catch {
        // A missing frame is skipped; the renderer draws its nearest neighbour.
      }
    }
  };

  const first = queue.shift()!;
  loadOne(frameUrl(set, first))
    .then((img) => {
      if (!cancelled) onFrame(first, img);
    })
    .catch(() => {})
    .finally(() => {
      for (let k = 0; k < 4; k++) void worker();
    });

  return {
    prioritize(indices: number[]) {
      // Promote only queued work; completed and in-flight frames stay deduplicated.
      const promoted: number[] = [];
      const targets = indices.flatMap(i => CLOSEUP_EXTRA.has(i + 0.5) ? [i, i + 0.5] : [i]);
      for (const index of targets) {
        const position = queue.indexOf(index);
        if (position >= 0) promoted.push(...queue.splice(position, 1));
      }
      queue.unshift(...promoted);
    },
    cancel() {
      cancelled = true;
    },
  };
}
