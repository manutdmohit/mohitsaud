// Featured client projects shown as cards on the home page.

export type CaseStudy = {
  slug: string;
  name: string;
  kind: string;
  client: string;
  summary: string;
  liveUrl?: string;
  image?: { src: string; alt: string };
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'gundri',
    name: 'Gundri',
    kind: 'Booking platform',
    client: 'Hotel booking system, my first project',
    summary:
      'A hotel booking system with booking and order flows, Stripe, eSewa and Khalti payments, Google, Facebook and Apple sign-in, and an admin dashboard.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'eSewa', 'Khalti', 'Social sign-in'],
  },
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
    stack: ['Next.js', 'Node.js', 'MongoDB', 'REST APIs', 'Telegram Bot API'],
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
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SEO'],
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
    stack: ['Next.js', 'Tailwind CSS', 'SEO'],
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
