export const LINKS = {
  bookPrimary: '#books', // TODO: confirm official Own or Be Owned purchase URL
  newsletter: 'https://contrarianthinking.co/',
  unconventionalAcquisitions: 'https://unconventionalacquisitions.com/',
  youtube: 'https://www.youtube.com/@CodieSanchezCT',
  ownerScoreOfficial: '#owner-score', // TODO: confirm official Owner Score URL
  retailers: {
    amazon: '#books', // TODO: confirm Amazon link
    barnesNoble: '#books', // TODO: confirm Barnes & Noble link
    bookshop: '#books', // TODO: confirm Bookshop.org link
    audible: '#books', // TODO: confirm Audible link
  },
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/codiesanchez/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@CodieSanchezCT' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@codiesanchez' },
    { label: 'X', href: 'https://x.com/Codie_Sanchez' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/codiesanchez/' },
  ],
};

export const DISCLAIMER_TEXT =
  'Educational content only. Not financial, legal or investment advice. Results vary. Examples are illustrative.';

export const NAV_ITEMS = [
  { id: 'books', label: 'Books' },
  { id: 'approach', label: 'Approach' },
  { id: 'tools', label: 'Tools' },
  { id: 'story', label: 'Story' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'speaking', label: 'Speaking' },
];

export const FEATURED_IN_LOGOS = [
  { name: 'Entrepreneur', style: 'serif italic tracking-tight text-lg' },
  { name: 'SUCCESS', style: 'font-semibold tracking-[0.22em] text-sm' },
  { name: 'Forbes', style: 'font-serif font-medium tracking-tight text-xl' },
  { name: 'HOLA! USA', style: 'font-semibold tracking-[0.12em] text-sm' },
  { name: 'Young and Profiting', style: 'font-medium tracking-tight text-base' },
];

export const BIG_IDEA_COLUMNS = [
  {
    index: '01',
    title: 'Ownership over income',
    body: 'Your salary will never set you free. A paycheck pays for this month; equity compounds when you stop trading hours for every dollar.',
  },
  {
    index: '02',
    title: 'Cash flow over clout',
    body: 'Forget flashy pitch decks and loud valuation headlines. Look for profitable, essential businesses that deposit cash on ordinary Tuesdays.',
  },
  {
    index: '03',
    title: 'Systems over heroics',
    body: 'Heroics don’t scale. Systems do. If a company breaks the week you take a vacation, you didn’t buy a business—you bought a job.',
  },
];

export const SOWS_PRINCIPLES = [
  {
    letter: 'S',
    word: 'Stale',
    summary: 'Boring industries stay off the front page—and off venture capital spreadsheets.',
    detail:
      'Think laundromats, car washes, plumbing, HVAC, roofing, and vending. While everyone competes in crowded, hyped categories, unsexy main-street services often change hands with far less noise and far steadier demand.',
    icon: 'stale' as const,
  },
  {
    letter: 'O',
    word: 'Old',
    summary: 'Built years ago, backed by existing customers, routes, and reputation.',
    detail:
      'Starting from zero means guessing whether anyone wants what you sell. Acquiring an established local operator means stepping into proven receipts, trained crews, phone lines that already ring, and history you can inspect.',
    icon: 'old' as const,
  },
  {
    letter: 'W',
    word: 'Weak',
    summary: 'Often run by tired owners who never updated pricing, websites, or follow-up.',
    detail:
      'You don’t need to invent a breakthrough product to improve a good business. Simple operational hygiene—answering calls fast, raising neglected prices, adding recurring maintenance plans—can unlock durability.',
    icon: 'weak' as const,
  },
  {
    letter: 'S',
    word: 'Simple',
    summary: 'Easy to understand on a single page, without a PhD or a 40-tab forecast.',
    detail:
      'You should be able to explain how the business makes money in two sentences. Revenue minus direct costs minus overhead leaves cash flow. When a model is simple, problems are harder to hide and easier to fix.',
    icon: 'simple' as const,
  },
];

export interface ScreenerQuestion {
  id: string;
  question: string;
  note: string;
  positiveWhenTrue: boolean;
  greenFlag: string;
  redFlag: string;
  weight: number;
}

export const SCREENER_QUESTIONS: ScreenerQuestion[] = [
  {
    id: 'recurring',
    question: 'Do customers pay on a regular, repeat basis?',
    note: 'Subscriptions, service contracts, routes, or habitual monthly demand.',
    positiveWhenTrue: true,
    greenFlag: 'Predictable repeat demand lowers monthly revenue volatility.',
    redFlag: 'Every month starts from zero—harder to forecast cash flow.',
    weight: 22,
  },
  {
    id: 'basic-need',
    question: 'Is demand tied to a basic, everyday need?',
    note: 'Something people still pay for in slow economies (repairs, cleaning, upkeep).',
    positiveWhenTrue: true,
    greenFlag: 'Resilient essential demand holds up better across market cycles.',
    redFlag: 'Discretionary demand can shrink quickly when budgets tighten.',
    weight: 22,
  },
  {
    id: 'owner-dependent',
    question: 'Is the current owner the only one who can run it?',
    note: 'Personal relationships, licensing, or daily hands-on execution locked in one person.',
    positiveWhenTrue: false,
    greenFlag: 'Operations aren’t trapped inside a single founder’s calendar.',
    redFlag: 'High key-person risk—customers or staff may leave after transition.',
    weight: 20,
  },
  {
    id: 'stale-industry',
    question: 'Has it operated in a slow-changing, “unsexy” category for 5+ years?',
    note: 'Less risk of being wiped out overnight by a software trend or algorithm shift.',
    positiveWhenTrue: true,
    greenFlag: 'Longevity and category stability align with the S.O.W.S. thesis.',
    redFlag: 'Young or fast-shifting markets require heavier ongoing reinvestment.',
    weight: 18,
  },
  {
    id: 'clean-upside',
    question: 'Are there obvious operational fixes (pricing, website, follow-up)?',
    note: 'Unforced errors you can fix without betting on risky expansion.',
    positiveWhenTrue: true,
    greenFlag: 'Clear, controllable levers exist before chasing new locations.',
    redFlag: 'Limited operational slack means growth must come from harder sales.',
    weight: 18,
  },
];

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  detail: string;
  verify?: string;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'journalism',
    date: 'Early Career',
    title: 'Award-Winning Journalist',
    subtitle: 'Robert F. Kennedy Journalism Award',
    detail:
      'Before spreadsheets and balance sheets, Codie cut her teeth asking hard questions on the ground—reporting stories that required listening carefully, verifying facts, and translating complex realities into plain English.',
    verify: 'verify dates',
  },
  {
    id: 'vanguard',
    date: 'Finance Start',
    title: 'Vanguard',
    subtitle: 'Institutional foundations',
    detail:
      'Began her corporate finance career at Vanguard, learning disciplined investing fundamentals and the mechanics of how capital actually moves.',
    verify: 'verify dates',
  },
  {
    id: 'wall-street',
    date: 'Wall Street Years',
    title: 'Goldman Sachs, State Street & First Trust',
    subtitle: 'Built a $1B+ AUM Latin America business',
    detail:
      'Climbed the institutional ladder across Goldman Sachs, State Street, and First Trust—building a Latin America asset management business reported at $1B+ AUM—and later served as partner at private equity firm EEC. Academically backed by an MBA from Georgetown, master’s degrees from ESADE and Fundação Getúlio Vargas, and a BA from Arizona State.',
    verify: 'verify dates & AUM',
  },
  {
    id: 'lost',
    date: 'Turning Point',
    title: '“Felt lost on the ladder”',
    subtitle: 'The realization that changed everything',
    detail:
      'Despite the titles and paychecks, she realized she wasn’t in control of her own days. Climbing someone else’s staircase wasn’t going to hand over ownership of her time.',
  },
  {
    id: 'first-deals',
    date: 'First Acquisitions',
    title: 'Buying the first “boring” businesses',
    subtitle: 'Small service & cash-flowing assets',
    detail:
      'She started acquiring overlooked, profitable Main Street companies—learning firsthand how unglamorous operations like laundromats, car washes, and home services turn steady work into lasting equity.',
    verify: 'verify dates',
  },
  {
    id: 'ct-launch',
    date: '2019',
    title: 'Contrarian Thinking',
    subtitle: 'Media, education & advisory',
    detail:
      'Launched Contrarian Thinking to translate private-equity instincts into plainspoken frameworks for everyday people—growing to a reported ~15M combined social following and 2.5M+ newsletter subscribers.',
    verify: 'update metrics',
  },
  {
    id: 'ua',
    date: 'Education',
    title: 'Unconventional Acquisitions',
    subtitle: 'Co-founded to teach Main Street buying',
    detail:
      'Created practical acquisition training to walk first-time buyers through sourcing, underwriting, financing, and operating small businesses without Wall Street jargon.',
    verify: 'verify date',
  },
  {
    id: 'holdco',
    date: 'Holdings & Venture',
    title: 'Main Street Hold Co & Contrarian Thinking Capital',
    subtitle: 'Described as a nine-figure portfolio',
    detail:
      'Expanded ownership into Main Street Hold Co—car washes, laundromats, roofing, painting, handyman, and local service companies—alongside Contrarian Thinking Capital, backing software and services that help small businesses grow.',
    verify: 'verify',
  },
  {
    id: 'book-1',
    date: 'Dec 2024',
    title: 'Main Street Millionaire',
    subtitle: 'Instant New York Times Bestseller',
    detail:
      'Published “Main Street Millionaire: How to Make Extraordinary Wealth Buying Ordinary Businesses”—the field manual for finding, financing, and buying your first cash-flowing company.',
  },
  {
    id: 'book-2',
    date: 'Sept 18, 2026',
    title: 'Own or Be Owned',
    subtitle: 'The operating playbook for freedom',
    detail:
      'Launched “Own or Be Owned: Build a Business So Good It Doesn’t Need You”—introducing the 12 P’s diagnostic, the Owner Score, pricing frameworks, an A-player hiring filter, and a one-page operating dashboard.',
    verify: 'release dates vary by region',
  },
];

export const OWN_OR_BE_OWNED_INSIDE = [
  {
    title: 'The 12 P’s Diagnostic',
    desc: 'A plain-English audit to pinpoint and fix the single most painful bottleneck holding your company back.',
  },
  {
    title: 'The Owner Score',
    desc: 'A 10-minute diagnostic across 12 dimensions that reveals whether you own your business—or it owns you.',
  },
  {
    title: 'Pricing That Protects Margin',
    desc: 'How to stop undercharging out of habit and align pricing with real delivered value.',
  },
  {
    title: 'A-Player Hiring Filter',
    desc: 'Practical screens to attract, test, and keep operators who solve problems without waking you up.',
  },
  {
    title: 'The One-Page Dashboard',
    desc: 'Run the entire business at a glance each week—no sprawling slide decks or vanity spreadsheets.',
  },
];

export const OWNER_SCORE_CLUSTERS = [
  {
    id: 'cluster-a',
    title: 'Cash & Clarity',
    subtitle: 'Visibility into pricing, margin, and metrics',
    dimensions: [
      { id: 1, name: 'Dimension 1', placeholderLabel: 'TODO: official name', defaultScore: 6, tip: 'Write down your top five weekly numbers on a single page and review them every Monday morning.' },
      { id: 2, name: 'Dimension 2', placeholderLabel: 'TODO: official name', defaultScore: 5, tip: 'Audit your lowest-margin customers or service tiers and model a modest, transparent price adjustment.' },
      { id: 3, name: 'Dimension 3', placeholderLabel: 'TODO: official name', defaultScore: 7, tip: 'Separate gross margin from overhead so you know exactly which jobs fund your fixed costs.' },
      { id: 4, name: 'Dimension 4', placeholderLabel: 'TODO: official name', defaultScore: 4, tip: 'Build a simple 13-week cash forecast to spot slow seasons before they surprise payroll.' },
    ],
  },
  {
    id: 'cluster-b',
    title: 'People & Process',
    subtitle: 'Documented playbooks and A-player leadership',
    dimensions: [
      { id: 5, name: 'Dimension 5', placeholderLabel: 'TODO: official name', defaultScore: 5, tip: 'Record a 5-minute walkthrough the next time you handle a recurring task—turn it into a one-page checklist.' },
      { id: 6, name: 'Dimension 6', placeholderLabel: 'TODO: official name', defaultScore: 6, tip: 'Define one clear outcome and scorecard metric for every key seat before posting your next job.' },
      { id: 7, name: 'Dimension 7', placeholderLabel: 'TODO: official name', defaultScore: 4, tip: 'Set clear decision limits (e.g., dollar thresholds) so your team stops escalating routine judgment calls.' },
      { id: 8, name: 'Dimension 8', placeholderLabel: 'TODO: official name', defaultScore: 7, tip: 'Run a structured 30-minute weekly meeting with owners reporting reds, greens, and one next action.' },
    ],
  },
  {
    id: 'cluster-c',
    title: 'Freedom & Durability',
    subtitle: 'Owner independence, demand, and exit readiness',
    dimensions: [
      { id: 9, name: 'Dimension 9', placeholderLabel: 'TODO: official name', defaultScore: 3, tip: 'Block two consecutive days offline with an appointed backup lead and log every question that arises.' },
      { id: 10, name: 'Dimension 10', placeholderLabel: 'TODO: official name', defaultScore: 6, tip: 'Convert one-off buyers to an annual maintenance plan or recurring check-in cadence.' },
      { id: 11, name: 'Dimension 11', placeholderLabel: 'TODO: official name', defaultScore: 5, tip: 'Reduce reliance on any single customer or vendor representing more than 15% of revenue.' },
      { id: 12, name: 'Dimension 12', placeholderLabel: 'TODO: official name', defaultScore: 4, tip: 'Keep contracts, licenses, SOPs, and clean P&Ls in a single shared folder as if a buyer were touring next month.' },
    ],
  },
];

export const NEWSLETTER_SAMPLE_ISSUES = [
  {
    tag: 'Issue Preview',
    title: 'The quiet math behind boring service businesses',
    excerpt: 'Why steady, repeatable demand often outlasts shiny growth stories—and three questions to ask on every listing.',
    readTime: '4 min read',
  },
  {
    tag: 'Operator Note',
    title: 'Stop being the bottleneck in your own company',
    excerpt: 'Heroics feel productive on Friday night, but they shrink what your business is worth. Here’s a simpler rhythm.',
    readTime: '5 min read',
  },
  {
    tag: 'Acquisition Brief',
    title: 'What first-time buyers miss in the first 90 days',
    excerpt: 'Listen before you change the logo. How to protect customer trust, keep your best crew, and steady cash flow.',
    readTime: '4 min read',
  },
];

export const VOICE_CARDS = [
  {
    quote: '[Replace with verified reader or operator quote about Own or Be Owned and permission to publish.]',
    name: 'Placeholder Name',
    role: 'Main Street Operator · Location',
  },
  {
    quote: '[Replace with verified podcast host or press excerpt highlighting Contrarian Thinking.]',
    name: 'Placeholder Publication',
    role: 'Media / Podcast Mention',
  },
  {
    quote: '[Replace with verified community member reflection on transitioning from employee to owner.]',
    name: 'Placeholder Name',
    role: 'Small-Business Buyer',
  },
  {
    quote: '[Replace with verified quote on Main Street Millionaire or the 12 P’s diagnostic.]',
    name: 'Placeholder Name',
    role: 'Business Owner',
  },
];

export const MEDIA_MARQUEE_ROW_1 = [
  'Entrepreneur',
  'Forbes',
  'SUCCESS',
  'Young and Profiting',
  'HOLA! USA',
  'The Contrarian Podcast',
  'Business Insider',
];

export const MEDIA_MARQUEE_ROW_2 = [
  'Bloomberg',
  'CNBC',
  'Modern Wisdom',
  'My First Million',
  'Founders',
  'The Tim Ferriss Show',
  'Morning Brew',
];

export const SPEAKING_TRACKS = [
  {
    id: 'keynotes',
    index: '01',
    title: 'Keynotes',
    summary: 'High-conviction talks for conferences, executive retreats, and founder summits.',
    detail:
      'Topics include Main Street wealth building, buying boring businesses, escaping founder heroics, and building durable operating teams. Available for live and select virtual keynotes.',
    bestFor: 'Industry conferences · Leadership teams',
  },
  {
    id: 'podcasts',
    index: '02',
    title: 'Podcasts & Media',
    summary: 'Candid conversations on small-business ownership, private equity, and building in public.',
    detail:
      'For journalists, documentary producers, and podcast hosts covering entrepreneurship, Main Street acquisitions, Main Street Millionaire, and Own or Be Owned.',
    bestFor: 'Press desks · Long-form shows',
  },
  {
    id: 'partnerships',
    index: '03',
    title: 'Brand Partnerships',
    summary: 'Selective collaborations with platforms built for serious small-business owners.',
    detail:
      'Long-term alignment with software, financial tools, and operational partners serving founders across the Contrarian Thinking newsletter, YouTube channel, and live events.',
    bestFor: 'SMB platforms · Strategic sponsors',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What is a “boring business”?',
    a: 'It’s an everyday, essential company people rely on regardless of trends—laundromats, car washes, plumbing, HVAC, roofing, painting, handyman services, and vending routes. They rarely win tech headlines, which is part of why disciplined buyers like them.',
  },
  {
    q: 'Do I need a lot of money to buy one?',
    a: 'Not always a massive pile of personal cash, though you do need capital, preparation, creditworthiness, or a strong operating plan. Many small-business acquisitions use structures such as SBA loans, seller financing, or partnerships. Every deal carries risk—do your own diligence and work with qualified advisors.',
  },
  {
    q: 'Is this for beginners?',
    a: 'Yes. The free newsletter, YouTube channel, and Main Street Millionaire are built to translate acquisition thinking into plain language for first-time buyers. If you already run a company, Own or Be Owned is geared directly to owners in the arena.',
  },
  {
    q: 'What’s the difference between Main Street Millionaire and Own or Be Owned?',
    a: 'Main Street Millionaire (Dec 2024) focuses on how to find, evaluate, finance, and buy an ordinary business. Own or Be Owned (Sept 2026) is the operating playbook for what comes after—fixing bottlenecks with the 12 P’s, measuring freedom with the Owner Score, pricing, hiring A-players, and building a one-page dashboard.',
  },
  {
    q: 'What is the Owner Score?',
    a: 'The Owner Score is a 10-minute diagnostic across 12 business dimensions introduced in Own or Be Owned. It shows where your company depends on you too heavily and which bottlenecks to fix first. The tool on this page is an illustrative concept demo—the official diagnostic lives with Codie’s team.',
  },
  {
    q: 'Is the newsletter free?',
    a: 'Yes. The Contrarian Thinking newsletter is free to read and you can unsubscribe at any time. Current subscriber counts are flagged to verify before launch.',
  },
  {
    q: 'How do I book Codie to speak?',
    a: 'Use the “Get in touch” form in the Speaking & Partnerships section and select Keynotes, Podcasts & Media, or Brand Partnerships. Share your event dates, audience profile, and location so the team can review fit.',
  },
];
