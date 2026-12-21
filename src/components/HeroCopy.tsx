import {Glass} from 'glisse';
import {type Ref} from 'react';
import {hero} from '../content';

export function HeroCopy({ref}: {ref?: Ref<HTMLDivElement>}) {
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10">
      <div data-out aria-hidden className="luxe-hero-shade absolute inset-0" />
      <div data-out aria-hidden className="luxe-frame absolute" />
      <div className="luxe-hero-copy absolute">
        <p data-out className="label luxe-kicker"><span aria-hidden>✦</span> A fine jewelry concept</p>
        <h1 className="display luxe-title">
          {hero.headline.map((line, li) => (
            <span key={li} data-out className="block">
              {line.map((part, pi) => ('i' in part && part.i) ? <em key={pi}>{part.t}</em> : <span key={pi}>{part.t}</span>)}
            </span>
          ))}
        </h1>
        <p data-out className="luxe-intro">{hero.line}</p>
      </div>
      <div className="luxe-hero-foot absolute flex items-end justify-between gap-4">
        <div data-out className="label luxe-chapter"><span aria-hidden>01</span> <span>THE ATELIER<br />ENZO.DEV</span></div>
        <a data-out href="#set" className="glisse-link pointer-events-auto rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paraiba" data-theme="dark">
          <Glass variant="clear" interactive tint="#41362b" className="glisse-contact luxe-button label">
            Explore the collection <span aria-hidden>↘</span>
          </Glass>
        </a>
      </div>
    </div>
  );
}
