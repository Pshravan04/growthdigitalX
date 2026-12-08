export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  seoImpact: string;
  iconKey: 'ads' | 'seo' | 'social' | 'graphic' | 'web' | 'cro' | 'analytics';
}

export interface SeoPillar {
  id: string;
  code: string;
  title: string;
  headline: string;
  summary: string;
  checklist: string[];
  telemetryLabel: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  industry: string;
  servicesUsed: string;
  challenge: string;
  solution: string;
  metricsStatus: string;
  visualType: 'ads' | 'seo' | 'web' | 'social';
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
}

export interface InsightItem {
  number: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'digital-ads',
    number: '01',
    title: 'Performance Marketing & Digital Ads',
    tagline: 'Precision media buying built around unit economics.',
    description:
      'Full-funnel paid acquisition across Google Search, Shopping, Meta, LinkedIn, and TikTok. We structure campaigns around qualified pipeline and profitable customer acquisition—never vanity impressions.',
    deliverables: [
      'Google Search & Performance Max',
      'Meta & TikTok Direct-Response Ads',
      'LinkedIn B2B Demand Generation',
      'Creative Testing & Bid Architecture',
    ],
    seoImpact: 'Captures high-intent commercial demand while feeding keyword conversion data back into organic SEO.',
    iconKey: 'ads',
  },
  {
    id: 'seo-growth',
    number: '02',
    title: 'Technical SEO & Organic Growth',
    tagline: 'Compounding search authority that lowers blended CAC.',
    description:
      'We engineer websites and content ecosystems to dominate high-intent search queries. From Core Web Vitals and structured schema to topical authority clusters, every page is built to rank and convert.',
    deliverables: [
      'Technical SEO & Crawl Architecture',
      'Search Intent & Keyword Mapping',
      'Schema Markup & Rich Snippets',
      'High-Authority Content Clusters',
    ],
    seoImpact: 'Drives sustainable, non-paid organic traffic across transactional and informational search journeys.',
    iconKey: 'seo',
  },
  {
    id: 'social-media',
    number: '03',
    title: 'Social Media Marketing',
    tagline: 'Platform-native storytelling that builds brand demand.',
    description:
      'Strategic social ecosystems across Instagram, LinkedIn, TikTok, and YouTube Shorts. We turn brand positioning into scroll-stopping content calendars that fuel organic reach and retargeting pools.',
    deliverables: [
      'Channel Strategy & Positioning',
      'Short-Form Video & Reel Systems',
      'Community & Creator Partnerships',
      'Social-to-Funnel Retargeting',
    ],
    seoImpact: 'Amplifies branded search volume, social signals, and off-page authority.',
    iconKey: 'social',
  },
  {
    id: 'graphic-design',
    number: '04',
    title: 'Graphic Design & Brand Creative',
    tagline: 'High-contrast visual systems engineered to convert.',
    description:
      'Ad creative, campaign art direction, brand identity systems, pitch decks, and conversion-focused visual assets. Every frame is designed to earn attention in crowded feeds and reinforce brand trust.',
    deliverables: [
      'Paid Social Ad Creative Suites',
      'Brand Identity & Visual Guidelines',
      'Campaign Art Direction & Motion',
      'Sales & Pitch Collateral',
    ],
    seoImpact: 'Improves click-through rates, dwell time, and visual search discoverability.',
    iconKey: 'graphic',
  },
  {
    id: 'web-design-dev',
    number: '05',
    title: 'Website Design & Development',
    tagline: 'Fast, SEO-architected, conversion-first web experiences.',
    description:
      'Custom websites, interactive 3D brand experiences, and dedicated paid-traffic landing pages built with semantic HTML, sub-second speed, and clean technical SEO baked into every route.',
    deliverables: [
      'Custom High-Converting Websites',
      'Interactive 3D & Motion Experiences',
      'Dedicated Paid Landing Pages',
      'Core Web Vitals & Accessibility',
    ],
    seoImpact: 'Maximises crawlability, mobile usability, page speed scores, and organic-to-lead conversion.',
    iconKey: 'web',
  },
  {
    id: 'cro',
    number: '06',
    title: 'Conversion Rate Optimisation (CRO)',
    tagline: 'Turn existing traffic into higher revenue without extra ad spend.',
    description:
      'Data-backed UX audits, heatmapping, message-match alignment, and structured A/B experimentation across landing pages and checkout flows to eliminate friction.',
    deliverables: [
      'Funnel Friction & UX Audits',
      'A/B & Multivariate Testing',
      'Checkout & Lead Form Optimisation',
      'Message-Match Landing Systems',
    ],
    seoImpact: 'Reduces bounce rates and boosts engagement signals that reinforce search rankings.',
    iconKey: 'cro',
  },
  {
    id: 'analytics',
    number: '07',
    title: 'Analytics & Attribution',
    tagline: 'Decision-ready data connecting spend to business outcomes.',
    description:
      'Clean GA4 implementation, server-side conversion tracking, CRM attribution, and live executive dashboards so you always know which channels, creatives, and keywords drive real growth.',
    deliverables: [
      'GA4 & Server-Side Tracking',
      'Multi-Touch Attribution Setup',
      'Custom Looker Studio Dashboards',
      'Weekly Growth Telemetry Reviews',
    ],
    seoImpact: 'Tracks organic keyword ROI, assisted conversions, and page-level revenue contribution.',
    iconKey: 'analytics',
  },
];

export const SEO_PILLARS: SeoPillar[] = [
  {
    id: 'technical',
    code: 'SEO // 01',
    title: 'Technical Architecture',
    headline: 'Built for search engines and instant human speed.',
    summary:
      'Rankings fail when crawl budgets are wasted or Core Web Vitals lag. We audit and engineer clean semantic DOMs, XML sitemaps, canonical hygiene, and sub-second page loads.',
    checklist: [
      'Core Web Vitals (LCP, INP, CLS) optimisation',
      'JSON-LD Schema & structured data markup',
      'Clean URL taxonomy & internal link equity',
      'Zero-bloat rendering & mobile-first indexing',
    ],
    telemetryLabel: 'Crawlability · Speed · Indexation',
  },
  {
    id: 'intent',
    code: 'SEO // 02',
    title: 'Search Intent & Content',
    headline: 'Capture buyers at every stage of research.',
    summary:
      'We map high-intent commercial keywords alongside bottom-of-funnel comparison pages and topical authority hubs—aligning organic SEO directly with paid search data.',
    checklist: [
      'Commercial & transactional keyword clustering',
      'Topical authority pillar & spoke architecture',
      'Conversion-focused editorial copywriting',
      'Paid-to-organic search term intelligence',
    ],
    telemetryLabel: 'Authority · Intent · Relevance',
  },
  {
    id: 'conversion',
    code: 'SEO // 03',
    title: 'On-Page Conversion UX',
    headline: 'Traffic means nothing if pages do not convert.',
    summary:
      'Every organic landing page is designed with clear visual hierarchy, persuasive proof, fast interactive flows, and frictionless lead capture.',
    checklist: [
      'Above-the-fold value clarity & CTA placement',
      'Internal funnel routing to high-value services',
      'Trust signals, FAQs, and structured answers',
      'Continuous engagement & scroll-depth tracking',
    ],
    telemetryLabel: 'Dwell Time · CTR · Lead Rate',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-1',
    title: 'Full-Funnel E-Commerce Acquisition & CRO',
    industry: 'E-Commerce · Apparel',
    servicesUsed: 'Digital Ads · Graphic Creative · CRO',
    challenge: 'Rising paid social CPAs and disconnected landing pages hurting checkout completion.',
    solution:
      'Rebuilt ad creative testing matrices, aligned category landing pages, and streamlined mobile checkout UX.',
    metricsStatus: '[Sample Case Study — Verified Metrics Pending]',
    visualType: 'ads',
  },
  {
    id: 'cs-2',
    title: 'Technical SEO & Organic Demand Engine',
    industry: 'B2B SaaS · Technology',
    servicesUsed: 'Technical SEO · Web Development · Analytics',
    challenge: 'Over-reliance on paid search with low organic visibility for high-intent category keywords.',
    solution:
      'Engineered a high-speed semantic web architecture, schema markup, and intent-mapped solution hubs.',
    metricsStatus: '[Sample Case Study — Verified Metrics Pending]',
    visualType: 'seo',
  },
  {
    id: 'cs-3',
    title: 'Brand Identity, Website & Paid Launch',
    industry: 'Real Estate & Architecture',
    servicesUsed: 'Graphic Design · Website Dev · Google Ads',
    challenge: 'Outdated digital presence failing to capture high-value buyer inquiries.',
    solution:
      'Crafted a bold modern visual identity, interactive property web experience, and segmented search campaigns.',
    metricsStatus: '[Sample Case Study — Verified Metrics Pending]',
    visualType: 'web',
  },
  {
    id: 'cs-4',
    title: 'Omnichannel Social & Paid Growth System',
    industry: 'Consumer Lifestyle',
    servicesUsed: 'Social Media · Creative Direction · Paid Social',
    challenge: 'Low brand recall and inconsistent content cadence across short-form video channels.',
    solution:
      'Built a modular short-form creative pipeline paired with full-funnel retargeting and creator hooks.',
    metricsStatus: '[Sample Case Study — Verified Metrics Pending]',
    visualType: 'social',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'AUDIT',
    title: 'Deep-Dive Diagnostic',
    description:
      'We audit your ad accounts, technical SEO health, website conversion flow, creative assets, and analytics tracking.',
  },
  {
    number: '02',
    phase: 'ARCHITECT',
    title: 'Full-Funnel Blueprint',
    description:
      'We map high-intent keywords, paid channel mix, creative angles, and landing page wireframes into one unified roadmap.',
  },
  {
    number: '03',
    phase: 'CREATE & BUILD',
    title: 'Creative & Web Execution',
    description:
      'Our designers and developers ship high-converting ad creatives, social assets, and fast SEO-ready web pages.',
  },
  {
    number: '04',
    phase: 'LAUNCH & OPTIMISE',
    title: 'Structured Experimentation',
    description:
      'Campaigns go live with clean attribution. We run disciplined A/B tests on hooks, audiences, and landing UX.',
  },
  {
    number: '05',
    phase: 'COMPOUND',
    title: 'Scale What Wins',
    description:
      'Budget shifts toward highest-converting channels while organic SEO and brand authority compound month over month.',
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    number: '01',
    category: 'Technical SEO',
    title: 'Why Core Web Vitals & Clean Semantic HTML Still Win Search.',
    excerpt:
      'How site speed, structured schema, and crawl architecture directly influence both organic rankings and paid ad quality scores.',
    readTime: '5 min read',
  },
  {
    number: '02',
    category: 'Performance Ads',
    title: 'Creative Is the New Targeting in Paid Social.',
    excerpt:
      'Why graphic design, strong opening hooks, and message-matched landing pages outperform hyper-segmented ad sets.',
    readTime: '4 min read',
  },
  {
    number: '03',
    category: 'SEO × Paid Search',
    title: 'Uniting SEO & Google Ads for Lower Blended Acquisition Costs.',
    excerpt:
      'Using real-time paid search conversion data to prioritise high-ROI organic content clusters and landing pages.',
    readTime: '6 min read',
  },
  {
    number: '04',
    category: 'Web & CRO',
    title: 'Designing Websites That Convert Cold Traffic Into Pipeline.',
    excerpt:
      'The architectural principles behind high-converting landing pages: visual clarity, speed, proof, and frictionless CTAs.',
    readTime: '5 min read',
  },
];

export const FAQS: FaqItem[] = [
  {
    number: '01',
    question: 'What services does GrowthDigitalX offer?',
    answer:
      'We are an end-to-end performance marketing agency covering Performance Marketing & Digital Ads, Technical SEO & Organic Growth, Social Media Marketing, Graphic Design & Brand Creative, Website Design & Development, Conversion Rate Optimisation (CRO), and Analytics.',
  },
  {
    number: '02',
    question: 'How does GrowthDigitalX approach SEO alongside Paid Ads?',
    answer:
      'We treat SEO and Paid Advertising as one connected search ecosystem. Paid search reveals which keywords convert fastest, while technical SEO and content authority build compounding organic traffic that lowers your blended customer acquisition cost over time.',
  },
  {
    number: '03',
    question: 'Do you design and build websites and ad creatives in-house?',
    answer:
      'Yes. Performance depends on creative and landing page quality. Our team designs custom ad creatives, brand graphics, social assets, and fast, SEO-architected websites and landing pages so strategy and execution never disconnect.',
  },
  {
    number: '04',
    question: 'Which businesses do you work with?',
    answer:
      'We partner with ambitious e-commerce brands, B2B/SaaS companies, and growing service businesses ready to replace fragmented marketing with a measurable, data-driven growth engine.',
  },
  {
    number: '05',
    question: 'How do you measure and report performance?',
    answer:
      'We configure clean GA4, server-side conversion tracking, and transparent reporting dashboards focused on qualified leads, acquisition cost, conversion rates, organic visibility, and revenue contribution.',
  },
  {
    number: '06',
    question: 'How do we start a project with GrowthDigitalX?',
    answer:
      'Click "Start a Project" or "Let’s Talk Growth" to share your goals. We’ll conduct an initial audit of your current channels, website, and SEO posture and walk you through a tailored roadmap.',
  },
];
