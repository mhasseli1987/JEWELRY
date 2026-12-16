import type {CSSProperties} from 'react';
import {closing, contactLinks, maker, products} from '../content';
import {useReveals} from '../hooks/useReveals';
import {useReducedMotion} from '../hooks/useReducedMotion';

/** Portfolio introduction and direct contact links after the scroll film. */
export function Closing() {
  const ref = useReveals<HTMLElement>();
  const reduced = useReducedMotion();

  return (
    <section ref={ref} id="set" className="relative z-10 -mt-[10svh] rounded-t-2xl bg-[#080b0f]/90 px-5 pt-20 pb-20 text-bone backdrop-blur-xl md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1280px]" data-persist="true">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p data-reveal className="label text-paraiba">{closing.eyebrow}</p>
            <h2 data-reveal style={{'--d': '80ms'} as CSSProperties} className="display mt-4 text-[clamp(52px,8vw,132px)]">
              <span className="uppercase">{closing.title[0]}</span><br /><em>{closing.title[1]}</em>
            </h2>
          </div>
          <p data-reveal style={{'--d': '160ms'} as CSSProperties} className="max-w-[40ch] text-[15px] leading-[1.65] text-white/85 md:col-span-4 md:justify-self-end">{closing.body}</p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {products.map((p, i) => (
            <li key={p.id} data-reveal style={{'--d': `${i * 100}ms`} as CSSProperties} className={`glass-card group rounded-xl p-5 transition-transform duration-500 hover:-translate-y-1 motion-reduce:transform-none md:p-6 ${reduced ? 'is-in' : ''}`}>
              <p className="label text-paraiba">{p.index} / {p.eyebrow}</p>
              <h3 className="display mt-6 text-[clamp(30px,3vw,44px)]">{p.name[0]} <em>{p.name[1]}</em></h3>
              <p className="mt-4 min-h-16 text-[14px] leading-[1.6] text-white/80">{p.description}</p>
              <a href={p.href} target={p.href.startsWith('#') ? undefined : '_blank'} rel="noopener noreferrer" className="label mt-6 inline-flex min-h-11 items-center text-paraiba transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paraiba">
                {p.cta} <span aria-hidden className="ml-2">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-10 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between" id="contact">
          <div>
            <p className="label text-white/60">{closing.setNote}</p>
            <p className="display mt-2 text-[28px]">{maker.name}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {Object.keys(contactLinks).map((label) => (
              <a key={label} href={contactLinks[label]} target={contactLinks[label].startsWith('#') ? undefined : '_blank'} rel="noopener noreferrer" className="label inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-4 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paraiba">{label}<span aria-hidden className="ml-2">↗</span></a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
