import {Glass} from 'glisse';
import {type Ref} from 'react';
import {hero, maker} from '../content';

export function HeroCopy({ref}: {ref?: Ref<HTMLDivElement>}) {
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10">
      <div data-out aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_20%,rgb(6_8_9/0.75),transparent_70%),radial-gradient(45%_35%_at_0%_100%,rgb(6_8_9/0.75),transparent_75%)]" />
      <div className="absolute inset-x-0 top-0 mx-auto max-w-[1680px] px-5 pt-[clamp(112px,17vh,190px)] md:px-10">
        <h1 className="display max-w-[12ch] text-paraiba max-md:text-[clamp(32px,8vw,48px)] md:text-[clamp(48px,5vw,88px)]">
          {hero.headline.map((line, li) => (
            <span key={li} data-out className="block">
              {line.map((part, pi) => ('i' in part && part.i) ? <em key={pi} className="pr-[0.04em">{part.t}</em> : <span key={pi} className="uppercase">{part.t}</span>)}
            </span>
          ))}
        </h1>
      </div>
      <div className="relative mx-auto flex h-full max-w-[1680px] items-end justify-between gap-10 px-5 pb-8 md:px-10 md:pb-12">
        <p data-out className="max-w-[30ch] text-[14px] leading-[1.5] text-white/90 md:text-[15px]">{hero.line}</p>
        <a data-out href={maker.site} target="_blank" rel="noopener noreferrer" className="label pointer-events-auto hidden text-right text-paraiba hover:text-white max-md:hidden sm:inline">
          {maker.name}<br /><span className="text-white/75">View portfolio ↗</span>
        </a>
      </div>
      <a data-out href="#set" aria-label="Explore Mohammad Hasseli’s work" className="glisse-link pointer-events-auto absolute right-6 bottom-[10vh] z-10 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paraiba md:right-10" data-theme="dark">
        <Glass variant="clear" interactive tint="#133b38" className="glisse-contact flex size-12 items-center justify-center rounded-full text-xl">
          <span aria-hidden>↓</span>
        </Glass>
      </a>
    </div>
  );
}
