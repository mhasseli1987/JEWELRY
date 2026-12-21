import {Glass} from 'glisse';
import {type Ref} from 'react';
import {brand, products, type Product} from '../content';

type Props = {product: Product; side: 'left' | 'right'; ref?: Ref<HTMLElement>};

/**
 * The add-to-cart card that slides in once the camera has landed on a piece.
 * Desktop: a full-height ivory panel from the left or right edge (the Stage
 * narrows the film so the jewel stays in view). Phones: a bottom sheet.
 * The Stage drives `transform` and the `[data-k]` stagger directly.
 */
export function ProductCard({product, side, ref}: Props) {
  return (
    <aside
      ref={ref}
      aria-label={product.name.join(' ')}
      style={{visibility: 'hidden'}}
      data-theme="dark"
      className={`glisse-product absolute z-30 flex flex-col overflow-y-auto text-bone will-change-transform
        max-md:inset-x-4 max-md:bottom-4 max-md:max-h-[66svh] max-md:rounded-3xl max-md:px-5 max-md:pt-5 max-md:pb-5
        md:inset-y-0 md:rounded-3xl md:w-[clamp(360px,34vw,520px)] md:px-8 md:pt-28 md:pb-8
        ${side === 'left' ? 'md:left-0' : 'md:right-0'}`}
    >
      <Glass variant="regular" tint="#112824" aria-hidden className="glisse-product-surface pointer-events-none absolute inset-0 rounded-[inherit]" />
      <div data-k className="label flex items-center justify-between text-bone/65">
        <span>
          {product.index} <span className="text-bone/45">/ 0{products.length}</span>
        </span>
        <span>{brand.collection}</span>
      </div>

      <div className="mt-[clamp(10px,2.4vh,26px)] max-md:flex max-md:items-end max-md:gap-4">
        <div className="min-w-0 flex-1">
          <p data-k className="label text-paraiba">
            {product.eyebrow}
          </p>
          <h3 data-k className="display mt-2 text-[clamp(40px,4.3vw,78px)] max-md:text-[40px]">
            {product.name[0]} <em>{product.name[1]}</em>
          </h3>
          <p data-k className="mt-2 text-[13px] font-medium text-bone/80">
            {product.material}
          </p>
        </div>
      </div>

      <p data-k className="mt-3 max-w-[46ch] text-[14px] leading-[1.65] text-bone/80 max-md:line-clamp-3">
        {product.description}
      </p>

      <figure
        data-k
        className="relative mt-5 min-h-24 flex-1 overflow-hidden rounded-xl border border-white/10 bg-white/5"
      >
        <img
          src={product.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 ease-out hover:scale-105"
        />
        <figcaption className="label absolute bottom-3 left-4 text-white/85">{product.material}</figcaption>
        <span className="label absolute top-3 right-4 text-white/85">{product.index}</span>
      </figure>

      <dl data-k className="mt-4 grid grid-cols-3 gap-3 border-t border-white/15 pt-3">
        {product.specs.map(([k, v]) => (
          <div key={k}>
            <dt className="label text-bone/55">{k}</dt>
            <dd className="mt-1 text-[12px] font-medium max-md:text-[11px]">{v}</dd>
          </div>
        ))}
      </dl>

      <a
        data-k
        href={product.href}
        target="_blank"
        rel="noopener noreferrer"
        className="label mt-5 inline-flex h-12 min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-bone transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paraiba"
      >
        {product.id === 'web-development' ? 'Visit portfolio' : product.id === 'design-approach' ? 'Explore GitHub' : 'Connect on LinkedIn'}
        <span aria-hidden className="ml-2">↗</span>
      </a>
    </aside>
  );
}
