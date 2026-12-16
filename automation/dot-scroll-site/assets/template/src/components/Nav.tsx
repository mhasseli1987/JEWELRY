import {brand, maker, nav} from '../content';

export function Nav() {
  return (
    <header className="glass-nav fixed inset-x-0 top-0 z-40 text-white">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-5 md:h-20 md:px-10">
        <div className="flex items-baseline gap-3">
          <a href="#top" aria-label={`${brand.name} home`}>
            <span className="display text-[22px] tracking-[0.08em] md:text-[24px]">{brand.name}</span>
          </a>
          <a href={maker.site} target={maker.site.startsWith('#') ? undefined : '_blank'} rel="noopener noreferrer" dir="ltr" className="label hidden text-[10px] text-white/65 transition-colors hover:text-white sm:inline">
            {maker.brand}
          </a>
        </div>

        <nav className="flex items-center gap-8 max-md:hidden" aria-label="Primary">
          {nav.map((n) => (
            <a key={n} href={n === 'About' ? '#film' : n === 'Approach' ? '#set' : '#contact'} className="group relative text-[13px] text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paraiba">
              {n}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <a href="#contact" className="label inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/10 px-4 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paraiba">
          Let’s talk <span aria-hidden className="ml-2">↗</span>
        </a>
      </div>
    </header>
  );
}
