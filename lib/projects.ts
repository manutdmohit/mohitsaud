// Case study content. Text in [square brackets] is a placeholder that
// Mohit still needs to fill in; the pages show it highlighted.

export type CaseStudy = {
  slug: string;
  name: string;
  kind: string;
  client: string;
  summary: string;
  liveUrl: string;
  image: { src: string; alt: string };
  role: string;
  year: string;
  stack: string[];
  problem: string;
  built: string[];
  hardPart: string;
  result: string;
  extraShots: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'topup-ghar',
    name: 'TopUp Ghar',
    kind: 'Online store',
    client: 'Game top-up and digital services shop in Nepal',
    summary:
      'An online store for game credits and digital services, with an admin panel and a Telegram alert for every order.',
    liveUrl: 'https://www.topupghar.com',
    image: {
      src: '/work/topup-ghar.jpg',
      alt: 'TopUp Ghar home page with a search bar for games and gaming services',
    },
    role: 'Full-stack developer',
    year: '[YEAR]',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'REST APIs', 'Telegram Bot API'],
    problem:
      '[Two sentences on what the shop needed before you built it, for example how orders were handled before.]',
    built: [
      'A product catalogue with search and categories',
      'REST APIs on Node.js with a MongoDB data layer',
      'An admin panel for products and orders',
      'A Telegram alert for every transaction',
    ],
    hardPart: '[One tricky problem you solved, and how.]',
    result: '[A real number, for example orders handled each month.]',
    extraShots: ['Admin panel', 'Checkout or order screen'],
  },
  {
    slug: 'proficient-legal',
    name: 'Proficient Legal',
    kind: 'Law firm website',
    client: 'Law firm in Hurstville, Sydney',
    summary:
      'A fast, search-friendly website for a Sydney law firm, built with Next.js and TypeScript.',
    liveUrl: 'https://www.proficientlegal.com.au',
    image: {
      src: '/work/proficient-legal.jpg',
      alt: 'Proficient Legal home page over a photo of Sydney Harbour at dusk',
    },
    role: 'Full-stack developer',
    year: '[YEAR]',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SEO'],
    problem: '[Two sentences on what the firm needed from its website.]',
    built: [
      'The whole site in Next.js and TypeScript',
      'Search-friendly pages and metadata',
      '[What else you built, for example the enquiry form or the Nepali page]',
    ],
    hardPart: '[One tricky problem you solved, and how.]',
    result: '[A real number, for example a Lighthouse score or monthly enquiries.]',
    extraShots: ['A service page', 'Another page you built'],
  },
  {
    slug: 'secure-pal',
    name: 'Secure Pal',
    kind: 'Company website',
    client: 'IT services company for Australian small businesses',
    summary:
      'A fast, search-friendly website for an Australian IT services company, built with Next.js and Tailwind CSS.',
    liveUrl: 'https://www.securepal.com.au',
    image: {
      src: '/work/secure-pal.jpg',
      alt: 'SecurePal home page with the headline IT that works. Security that matters.',
    },
    role: 'Full-stack developer',
    year: '[YEAR]',
    stack: ['Next.js', 'Tailwind CSS', 'SEO'],
    problem: '[Two sentences on what the company needed from its website.]',
    built: [
      'The whole site in Next.js and Tailwind CSS',
      'Performance and SEO work',
      '[What else you built, for example the service or pricing pages]',
    ],
    hardPart: '[One tricky problem you solved, and how.]',
    result: '[A real number, for example page speed or leads each month.]',
    extraShots: ['A service page', 'Another page you built'],
  },
];

export const moreWork = [
  { name: 'Lens Aura', url: 'https://www.lensaura.com.au' },
  { name: 'Eco Finance and Home Loans', url: 'https://www.ecofinanceandhomeloans.com.au' },
  { name: 'Zest Life Disability', url: 'https://www.zestlifeability.com.au' },
  { name: 'Bhagirathi Abroad Study', url: 'https://bhagirathiabroadstudy.com.np' },
  { name: 'Support Education Consultancy', url: 'https://www.supporteduconsultancy.edu.np' },
  { name: 'Khadga Smriti Pratisthan', url: 'https://www.khadgasmritipratisthan.com' },
  { name: 'Karna Shahi', url: 'https://www.karnashahi.com' },
  { name: 'Volunteers Without Frontiers', url: 'https://www.vwf.vercel.app' },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

// Shows [placeholder] text with a highlight so it is easy to spot.
export function isPlaceholder(text: string) {
  return text.startsWith('[') && text.endsWith(']');
}
