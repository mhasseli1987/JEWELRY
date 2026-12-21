import {Glass, Toolbar} from 'glisse';
import {brand, maker, nav} from '../content';

const navItems = nav.map((label) => ({
  label,
  href: label === 'About' ? '#film' : label === 'Approach' ? '#set' : '#contact',
}));

export function Nav() {
  return (
    <header className="glisse-nav fixed inset-x-0 top-0 z-40 text-white" data-theme="dark">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between gap-4 px-5 md:grid md:h-20 md:grid-cols-[1fr_auto_1fr] md:px-10">
        <div className="flex items-baseline gap-3">
          <a href="#top" aria-label={`${brand.name} home`} className="shrink-0">
            <span className="display text-[22px] tracking-[0.08em] md:text-[24px]">{brand.name}</span>
          </a>
          <a href={maker.site} target="_blank" rel="noopener noreferrer" dir="ltr" className="label hidden text-[10px] text-white/75 transition-colors hover:text-white lg:inline">
            by {maker.name}
          </a>
        </div>

        <nav className="max-md:hidden" aria-label="Primary">
          <Toolbar items={[navItems]} className="glisse-toolbar" />
        </nav>

        <a href="#contact" className="glisse-link justify-self-end rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paraiba">
          <Glass variant="clear" interactive tint="#133b38" className="glisse-contact label inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium">
            Let’s talk <span aria-hidden>↗</span>
          </Glass>
        </a>
      </div>
    </header>
  );
}
