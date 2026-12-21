import type {CSSProperties} from 'react';
import {closing, contactLinks, maker, products} from '../content';
import {useReveals} from '../hooks/useReveals';
import {useReducedMotion} from '../hooks/useReducedMotion';

/** Portfolio introduction and direct contact links after the scroll film. */
export function Closing() {
  const ref = useReveals<HTMLElement>();
  const reduced = useReducedMotion();

  return (
    <section ref={ref} id="set" className="relative z-10 -mt-[10svh] luxe-closing rounded-t-2xl px-5 pt-20 pb-20 text-bone md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1280px]" data-persist="true">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p data-reveal className="label text-paraiba">{closing.eyebrow}</p>
            <h2 data-reveal style={{'--d': '80ms'} as CSSProperties} className="display mt-4 text-[clamp(58px,9vw,132px)]">
              <span>{closing.title[0]}</span> <em className="text-paraiba">{closing.title[1]}</em>
            </h2>
          </div>
          <p data-reveal style={{'--d': '160ms'} as CSSProperties} className="max-w-[40ch] text-[15px] leading-[1.65] text-white/85 md:col-span-4 md:justify-self-end">{closing.body}</p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {products.map((p, i) => (
            <li key={p.id} data-reveal style={{'--d': `${i * 100}ms`} as CSSProperties} className={`luxe-tile overflow-hidden ${reduced ? 'is-in' : ''}`}>
              <div className="luxe-tile-photo">
                <img src={p.image} alt="" loading="lazy" decoding="async" />
                <span aria-hidden className="label">{p.index}</span>
              </div>
              <div className="p-5 md:p-6">
                <p className="label text-paraiba">{p.material}</p>
                <h3 className="display mt-3 text-[clamp(34px,4vw,48px)]">{p.name[0]} <em>{p.name[1]}</em></h3>
                <p className="mt-4 text-[14px] leading-[1.65] text-white/75">{p.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-10 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between" id="contact">
          <div>
            <p className="label text-white/60">{closing.setNote}</p>
            <p className="display mt-2 text-[28px]">{maker.name}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {['Email', 'ENZO.DEV', 'GitHub', 'LinkedIn'].map((label) => (
              <a key={label} href={contactLinks[label]} target="_blank" rel="noopener noreferrer" className="luxe-button label focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paraiba">{label}<span aria-hidden className="ml-2">↗</span></a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
