// Central site configuration. Everything a non-developer might want to change lives here.

export const site = {
  name: 'Dima Publishing',
  shortName: 'Dima',
  url: 'https://dimapub.com',
  tagline: 'Publishing for the way we learn today.',
  description:
    'Dima Publishing creates books, interactive textbooks, and digital learning experiences that connect what students learn to what they will actually do.',
  email: 'info@dimapub.com',
  readerUrl: 'https://database-textbook.dimapublishing.com/',
  supabase: {
    url: 'https://gohailemaywvobzumoej.supabase.co',
    // Publishable (browser-safe) key. Row-level security protects every table.
    key: 'sb_publishable_2BU1O35wrzNAOd0Jg8PN5A_nnKaJSE0',
  },
};

export const nav: { label: string; href: string; match?: string[] }[] = [
  { label: 'Products', href: '/products/', match: ['/products/', '/books/', '/courseware/', '/jeffreydb/'] },
  { label: 'Learn', href: '/learn/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const book = {
  slug: 'using-data-to-drive-business-performance',
  title: 'Using Data to Drive Business Performance',
  subtitle: 'Databases and Management Information Systems',
  author: 'Dr. Nimrod Dvir',
  format: 'Interactive digital textbook',
  chapters: 16,
  // Set a price (for example '$59') to show it on the book page; leave null to show "request pricing".
  price: null as string | null,
  readerUrl: site.readerUrl,
};

// The second edition of the textbook, in its own reader.
const COVER2 = 'https://res.cloudinary.com/dkndq6lyz/image/upload';
const COVER2_ID = 'v1797019878/database-book-v2/General/edition-2-animated-cover_sr1xxi';
export const edition2 = {
  label: '2nd Edition',
  readerUrl: 'https://dbook.dimapub.com/',
  // Animated SVG cover (1536 × 2048) and a still JPEG for reduced motion and social previews.
  cover: `${COVER2}/${COVER2_ID}.svg`,
  coverStill: (width: number) => `${COVER2}/c_scale,w_${width}/f_auto/q_auto/${COVER2_ID}.png`,
  coverAlt: `Cover of ${book.title}, 2nd Edition, by ${book.author}`,
};

// JeffreyDB (JDB): the textbook's companion database, a product of its own.
export const jeffreydb = {
  name: 'JeffreyDB',
  short: 'JDB',
  url: 'https://jdb.dimapub.com/',
  tagline: 'The virtual database that shows its work.',
  summary:
    'Learn databases by building them. Create tables, connect relationships, and design queries visually while seeing the PostgreSQL behind your actions. Work with sample data or bring your own files, right in your browser.',
  logo: '/jeffreydb/logo.svg',
  screens: [
    { file: 'table-designer.png', title: 'Design tables', description: 'Define fields and keys, and see the SQL that creates them.' },
    { file: 'relationships.png', title: 'Connect your data', description: 'Explore how related tables fit together in a database.' },
    { file: 'query-designer.png', title: 'Build queries visually', description: 'Select fields and criteria, and examine the generated SQL.' },
  ],
};

// Jeffrey the chameleon animations (animated SVGs on Cloudinary, with still PNG frames for reduced motion).
const anim = (id: string) => ({
  src: `${COVER2}/${id}.svg`,
  still: (width: number) => `${COVER2}/c_scale,w_${width}/f_auto/q_auto/${id}.png`,
});
export const jeffreyArt = {
  reading: {
    ...anim('v1797027492/database-book-v2/General/jeffrey-reading-loader-v2_hhcsj9'),
    width: 480,
    height: 524,
    alt: 'Jeffrey the chameleon reading the 2nd Edition textbook and turning pages with his tongue',
  },
  loading: {
    ...anim('v1797032453/database-book-v2/General/jeffrey-loading-bar-loader_of14zv'),
    width: 480,
    height: 470,
    alt: 'Jeffrey the chameleon pulling a progress bar to 100 percent',
  },
};

// The interactive reader as a product: a courseware platform other courses can adopt.
export const courseware = {
  name: 'Interactive Courseware Platform',
  short: 'Courseware platform',
  tagline: 'The reader behind our textbook, ready for your course.',
  summary:
    'The platform that runs our interactive textbook: readings, live SQL, labs, reading checks and auto-gradable assessments in one place. Instructors can have these elements adapted to other subjects and courses.',
  demoUrl: edition2.readerUrl,
};
