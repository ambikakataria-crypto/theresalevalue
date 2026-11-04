// Author registry.
// Only real, verified authors ship. Dummy / placeholder profiles are not
// created here. Add new authors below as their profiles are supplied.

export interface Author {
  slug: string;
  name: string;
  role: string;              // job title / editorial role
  credentials?: string;      // e.g. "IRDAI licence #12345" or "CA, ex-HDFC ERGO"
  bio: string;               // 2–4 line bio for byline hover / footer
  longBio?: string;          // full profile-page bio
  expertise: string[];       // topic tags
  yearsExperience?: number;
  linkedin?: string;
  twitter?: string;
  email?: string;
  photo?: string;            // /authors/{slug}.jpg
  isPlaceholder?: boolean;   // kept for backwards-compat; always false for real authors
}

export const authors: Record<string, Author> = {
  'vaishnav-mishra': {
    slug: 'vaishnav-mishra',
    name: 'Vaishnav Mishra',
    role: 'Head of Data Science',
    credentials: '15+ years across data science, AI and advanced analytics; leads the Pricing Science function at The Resale Value.',
    bio: "Vaishnav Mishra is Head of Data Science at The Resale Value, where he leads the Pricing Science function behind the site's vehicle valuation platform. He brings 15+ years across data science, AI and advanced analytics, and writes about used-car pricing, depreciation, and the data-driven factors that influence resale value.",
    longBio: "Vaishnav Mishra is the Head of Data Science at The Resale Value, where he leads the company's Pricing Science function and is responsible for the intelligence behind its vehicle valuation platform. He oversees the development of pricing models, depreciation frameworks, market-signal integration, and AI-driven methodologies that keep resale estimates accurate, transparent, and responsive to changing market conditions. With more than 15 years of experience across data science, artificial intelligence, and advanced analytics, Vaishnav has built and scaled decision intelligence solutions across fintech, telecom, finance, pharmaceuticals, energy, and high-growth technology businesses.\n\nAt The Resale Value, Vaishnav focuses on making vehicle pricing both scientifically rigorous and easy to understand. He writes about used-car pricing, depreciation, valuation methodologies, and the data-driven factors that influence resale value, helping buyers and sellers understand not just what a vehicle is worth, but why. He is also the author of <a href=\"https://www.linkedin.com/newsletters/the-shift-data-ai-strategy-7375123933840265217/\" target=\"_blank\" rel=\"noopener\" class=\"text-signal-600 hover:underline\">The Shift: Data, AI &amp; Strategy</a>, a LinkedIn newsletter exploring the intersection of data science, AI, and business strategy, where he advocates for transparent, explainable, and evidence-based decision-making.\n\nBeyond automotive, Vaishnav writes passionately on <a href=\"https://vaishnavspeaks.wordpress.com/\" target=\"_blank\" rel=\"noopener\" class=\"text-signal-600 hover:underline\">topics related to Data Science</a> on his personal blog.",
    expertise: ['used-car pricing', 'depreciation frameworks', 'vehicle valuation models', 'pricing methodology', 'AI & advanced analytics'],
    linkedin: 'https://www.linkedin.com/in/vaishnavmishra/',
    photo: '/authors/vaishnav-mishra.jpg',
    isPlaceholder: false,
  },
  'ambika-jangir-kataria': {
    slug: 'ambika-jangir-kataria',
    name: 'Ambika Jangir Kataria',
    role: 'Editorial Lead',
    credentials: '15+ years across consumer research, SEO, GEO and content; 12 years at Kantar before leading organic growth at Cars24.',
    bio: "Ambika Jangir Kataria is the Editorial Lead at The Resale Value, where she is responsible for what the site publishes and the editorial standards that keep every page independent of any single marketplace, dealer, or buyer. She writes about how buyers and sellers actually make a used-car decision in India, the frameworks that turn a valuation number into a usable answer, and the behavioural side of the market the data alone does not cover.",
    longBio: "Ambika Jangir Kataria is the Editorial Lead at The Resale Value. She is responsible for what the site publishes, from pillar guides and how-to content to city and fuel analyses, and for the editorial standards that keep every page independent of any single marketplace, dealer, or buyer.\n\nShe brings 15+ years across consumer research, SEO, GEO, and content strategy. She spent 12 years at Kantar, India's largest market research firm, where she rose from Assistant Research Manager to Group Account Director leading research programmes for consumer brands. Since 2022 she has led the organic growth charter at Cars24, The Resale Value's data partner, covering SEO, GEO, content and ORM across Cars24, CarInfo, and Vehicleinfo. She holds an MBA in Marketing and Finance from the Symbiosis Institute of Management Studies and a Bachelor of Pharmacy from KM Kundnani College of Pharmacy.\n\nAt The Resale Value she writes about how buyers and sellers actually make a used-car decision in India: the triangulation across valuation tools, the levers that compress or widen a negotiation, and the frameworks that turn a number into a usable answer. Her work focuses on the behavioural and institutional side of the market, where the data alone does not finish the question.",
    expertise: ['used-car buyer behaviour', 'resale value frameworks', 'consumer research', 'SEO + GEO content strategy', 'negotiation playbooks', 'editorial standards'],
    linkedin: 'https://www.linkedin.com/in/ambika-jangir-kataria-601547a/',
    photo: '/authors/ambika-jangir-kataria.png',
    isPlaceholder: false,
  },
};

// Reviewer registry, kept empty until a real IRDAI-licensed advisor or CA
// is engaged. Byline components must handle an unknown slug gracefully.
export const reviewers: Record<string, Author> = {};

export function getAuthor(slug: string): Author | null {
  return authors[slug] ?? null;
}

export function getReviewer(slug: string): Author | null {
  return reviewers[slug] ?? null;
}
