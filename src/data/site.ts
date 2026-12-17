export const GITHUB_USERNAME = 'mmatinMobini';
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
export const CONTACT_EMAIL = 'mmatinmobini84@gmail.com';
export const OWNER_NAME = 'Matin Mobini';

/** The bio on Matin's GitHub profile, kept in the original Persian. */
export const ORIGINAL_BIO_FA =
  'من متین هستم دانشجوی رشته کامپیوتر و علاقه مند به طراحی وب سایت و یادگیری برای من پایانی ندارد و همواره در حال یادگیری هستم';

/** English translation of the original Persian bio. */
export const BIO_TRANSLATION =
  'I am Matin, a computer science student interested in web design and learning. For me there is no end — I am always learning.';

export const MARQUEE_ITEMS = [
  'React',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Zustand',
  'Local-first',
  'RTL interfaces',
  'Always learning',
];

export const TOOLKIT = [
  {
    label: 'Frontend',
    items: 'React · TypeScript · Vite · Tailwind CSS',
  },
  {
    label: 'State & routing',
    items: 'Zustand · React Router · React Context · LocalStorage',
  },
  {
    label: 'Interface',
    items: 'Radix UI primitives · Recharts · Framer Motion · RTL layouts',
  },
  {
    label: 'Data & services',
    items: 'REST APIs (Open-Meteo, json-server) · Supabase · Axios',
  },
];

export const FALLBACK_TINTS = ['#dfe9e1', '#e5e7fb', '#d8efe8', '#ebe1ff', '#f4e4d5', '#d9edfb'];

/** Resolve a bundled public asset against Vite's base URL. */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\/+/, '')}`;
}
