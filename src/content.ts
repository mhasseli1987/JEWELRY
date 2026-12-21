/** Portfolio content for Mohammad Hasseli / ENZO.DEV. */

export const brand = {
  name: 'ENZO.DEV',
  collection: 'The collection',
  tagline: 'Independent web developer',
};

export const nav = ['Film', 'Collection', 'Connect'];

export const hero = {
  headline: [[{t: 'Jewelry,'}], [{t: 'in motion.', i: true}]],
  line: 'Three pieces, revealed in light and movement.',
};

export type Product = {
  id: string;
  index: string;
  eyebrow: string;
  name: [string, string];
  material: string;
  description: string;
  image: string;
  specs: [label: string, value: string][];
  href?: string;
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;
export const products: Product[] = [
  {
    id: 'web-development',
    index: '01',
    eyebrow: 'The first study',
    name: ['The', 'Earrings'],
    material: 'A study in light',
    description: 'A cascade of light frames the face, coming into focus as the silhouette turns.',
    image: media('earrings.webp'),
    href: 'https://mhasseli1987.github.io/enzo-dev/',
    specs: [
      ['Piece', 'Earrings'],
      ['Study', 'Light'],
      ['Chapter', 'I'],
    ],
  },
  {
    id: 'design-approach',
    index: '02',
    eyebrow: 'The second study',
    name: ['The', 'Pendant'],
    material: 'A study in form',
    description: 'A single point of color draws the eye. A closer look reveals the detail around it.',
    image: media('pendant.webp'),
    href: 'https://github.com/mhasseli1987',
    specs: [
      ['Piece', 'Pendant'],
      ['Study', 'Form'],
      ['Chapter', 'II'],
    ],
  },
  {
    id: 'portfolio-links',
    index: '03',
    eyebrow: 'The third study',
    name: ['The', 'Ring'],
    material: 'A study in color',
    description: 'An electric blue-green center stone catches the last of the light.',
    image: media('ring.webp'),
    href: 'https://www.linkedin.com/in/mohammad-hasseli-59a624362/',
    specs: [
      ['Piece', 'Ring'],
      ['Study', 'Color'],
      ['Chapter', 'III'],
    ],
  },
];

export const outro = {
  line1: 'The art of',
  line2: ['adornment.', ''],
};

export const closing = {
  eyebrow: 'The atelier · ENZO.DEV',
  title: ['The', 'Collection'],
  body: 'Three studies in light, form and color. A fine jewelry storefront concept designed and built by Mohammad Hasseli.',
  setNote: 'Design inquiries',
};

export const footer = {
  columns: [
    ['Portfolio', ['ENZO.DEV']],
    ['Profiles', ['GitHub', 'LinkedIn']],
  ] as [string, string[]][],
  concept: 'Independent web development by Mohammad Hasseli.',
};

/** Maker credit — the person behind this build (ENZO.DEV). */
export const maker = {
  name: 'Mohammad Hasseli',
  brand: 'ENZO.DEV',
  site: 'https://mhasseli1987.github.io/enzo-dev/',
  github: 'https://github.com/mhasseli1987',
  linkedin: 'https://www.linkedin.com/in/mohammad-hasseli-59a624362/',
  email: 'mailto:mhasseli1987@gmail.com',
};

export const contactLinks: Record<string, string> = {
  GitHub: 'https://github.com/mhasseli1987',
  LinkedIn: 'https://www.linkedin.com/in/mohammad-hasseli-59a624362/',
  'ENZO.DEV': 'https://mhasseli1987.github.io/enzo-dev/',
  Email: maker.email,
};
