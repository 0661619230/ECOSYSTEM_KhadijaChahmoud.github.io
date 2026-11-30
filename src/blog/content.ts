export interface BlogCategory {
  slug: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

export const SITE = {
  name: 'KhadijaChahmoud',
  eyebrow: 'MAKE SPACE FOR A GOOD IDEA',
  heroTitle: 'Make space for your next idea.',
  introduction: 'Thoughtful notes on creative work, sharing ideas, and building a steady content practice.',
  ecosystemUrl: 'https://github.com/simoouahbiGHALINOA/HYPERSCALE-ecosystem',
};

export const CATEGORIES: BlogCategory[] = [
  { slug: 'creative-publishing', title: 'Creative publishing', description: 'Practical ways to shape, make, and share work without losing the idea that made it worth creating.' },
];

export const ARTICLES: BlogArticle[] = [
  {
    slug: 'an-editorial-rhythm-that-leaves-room-to-think',
    title: 'An editorial rhythm that leaves room to think',
    summary: 'A flexible planning method for turning good ideas into a sustainable publishing routine.',
    category: 'creative-publishing',
    publishedAt: '2026-11-30',
    readMinutes: 4,
    tags: ['creative process', 'planning', 'writing'],
    sections: [
      {
        heading: 'Collect before you schedule',
        paragraphs: [
          'A content plan works better when it begins with observations rather than empty calendar boxes. Keep a running list of questions, examples, useful explanations, and moments when a process becomes clearer. Each note can be small; it only needs enough context to make sense later.',
          'Once a week, group the notes by the reader’s need. Some ideas explain a concept, some show a process, and others invite a response. These groups can become recurring categories without forcing every idea into the same format.',
        ],
      },
      {
        heading: 'Choose a pace you can keep',
        paragraphs: [
          'Consistency does not require publishing every day. Pick a pace that leaves time for research, revision, and rest. A lighter schedule with finished, useful work is more sustainable than an ambitious calendar that depends on constant urgency.',
          'For each planned piece, define the single thing a reader should understand or be able to do. That sentence helps decide what belongs in the draft and what can be saved for another post.',
        ],
      },
      {
        heading: 'Review the work as a collection',
        paragraphs: [
          'After several posts, look across the collection. Which topics connect naturally? Where are readers likely to need a follow-up? What has become repetitive? The answers can guide the next month without turning audience response into a demand to chase every trend.',
          'A good editorial rhythm makes room for both intention and surprise: a clear plan, plus enough flexibility to follow a genuinely worthwhile idea.',
        ],
      },
    ],
  },
];
