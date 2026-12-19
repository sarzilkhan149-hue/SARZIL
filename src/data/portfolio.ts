export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface ProjectItem {
  id: string;
  thumbClass: string;
  label: string;
  title: string;
  category: string;
}

export interface ProcessStep {
  id: string;
  number: number;
  title: string;
  description: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export const OWNER = {
  brandLeft: 'SARZIL',
  brandRight: 'KHAN',
  firstName: 'Sarzil',
  lastName: 'Khan',
  role: 'Graphic Designer & Content Creator',
  heroSummary:
    'I design visuals and create content that help brands get noticed. Based in Bangladesh, working remotely with clients worldwide.',
  email: 'sarzilkhan149@gmail.com',
  phoneDisplay: '01521774086',
  phoneHref: 'tel:+8801521774086',
  location: 'Bangladesh, working worldwide',
  educationTitle: 'BBA in Management',
  educationStatus: 'Currently studying',
  copyright: '© 2026 Sarzil Khan',
  footerTagline: 'Graphic designer & content creator',
} as const;

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
] as const;

export const SKILLS = [
  'Graphic design',
  'Video editing',
  'Content writing',
  'UGC content',
  'Digital marketing',
] as const;

export const STATS: StatItem[] = [
  { id: 'skills', value: '5', label: 'Creative skills' },
  { id: 'remote', value: '100%', label: 'Remote ready' },
  { id: 'reply', value: '24h', label: 'Reply time' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    icon: '◐',
    title: 'Graphic design',
    description: 'Logos, social media posts, banners, thumbnails and brand visuals.',
  },
  {
    id: 'video-editing',
    icon: '▶',
    title: 'Video editing',
    description: 'Reels, YouTube videos and ads, edited with clear pacing and sound.',
  },
  {
    id: 'content-writing',
    icon: '✎',
    title: 'Content writing',
    description: 'Captions, blog posts and scripts written to be read and remembered.',
  },
  {
    id: 'ugc-content',
    icon: '☺',
    title: 'UGC content',
    description: 'Natural, creator-style videos and photos that build trust with buyers.',
  },
  {
    id: 'digital-marketing',
    icon: '↗',
    title: 'Digital marketing',
    description: 'Social media planning and campaigns that bring your audience in.',
  },
  {
    id: 'custom',
    icon: '✉',
    title: 'Something else?',
    description: 'Tell me what you need and I’ll tell you if I can help.',
    highlighted: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'brand-identity',
    thumbClass: 'project-thumb-1',
    label: 'Brand identity',
    title: 'Logo & brand kit',
    category: 'Graphic design',
  },
  {
    id: 'social-media',
    thumbClass: 'project-thumb-2',
    label: 'Social media',
    title: 'Post & reel series',
    category: 'Design, video, writing',
  },
  {
    id: 'ugc-campaign',
    thumbClass: 'project-thumb-3',
    label: 'UGC campaign',
    title: 'Product videos',
    category: 'UGC, marketing',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'brief',
    number: 1,
    title: 'Brief',
    description: 'You share your goals, audience and deadline.',
  },
  {
    id: 'plan',
    number: 2,
    title: 'Plan',
    description: 'I send ideas and a clear scope before I start.',
  },
  {
    id: 'create',
    number: 3,
    title: 'Create',
    description: 'I design, edit and write, sharing progress along the way.',
  },
  {
    id: 'deliver',
    number: 4,
    title: 'Deliver',
    description: 'You get final files, with revisions included.',
  },
];
