export interface SdgGoal {
  number: number;
  shortTitle: string;
  title: string;
  color: string;
  textColor: string;
  description: string;
}

export const UN_SDGS: SdgGoal[] = [
  {
    number: 1,
    shortTitle: 'No Poverty',
    title: 'End poverty in all its forms everywhere',
    color: '#E5243B',
    textColor: '#FFFFFF',
    description: 'Access to basic resources, economic resilience, and social protection.',
  },
  {
    number: 2,
    shortTitle: 'Zero Hunger',
    title: 'End hunger, achieve food security and improved nutrition',
    color: '#DDA63A',
    textColor: '#FFFFFF',
    description: 'Sustainable agriculture, reducing food waste, and nutritious food access.',
  },
  {
    number: 3,
    shortTitle: 'Good Health',
    title: 'Ensure healthy lives and promote well-being for all',
    color: '#4C9F38',
    textColor: '#FFFFFF',
    description: 'Mental health, preventive care, sanitation, and community well-being.',
  },
  {
    number: 4,
    shortTitle: 'Quality Education',
    title: 'Ensure inclusive and equitable quality education',
    color: '#C5192D',
    textColor: '#FFFFFF',
    description: 'Lifelong learning, digital literacy, accessible STEM, and peer mentoring.',
  },
  {
    number: 5,
    shortTitle: 'Gender Equality',
    title: 'Achieve gender equality and empower all women and girls',
    color: '#FF3A21',
    textColor: '#FFFFFF',
    description: 'Equal opportunity, representation in STEM/leadership, and safety.',
  },
  {
    number: 6,
    shortTitle: 'Clean Water',
    title: 'Ensure availability and sustainable management of water and sanitation',
    color: '#26BDE2',
    textColor: '#FFFFFF',
    description: 'Water conservation, filtration, watershed health, and clean access.',
  },
  {
    number: 7,
    shortTitle: 'Clean Energy',
    title: 'Ensure access to affordable, reliable, sustainable and modern energy',
    color: '#FCC30B',
    textColor: '#1E293B',
    description: 'Solar/renewable adoption, energy efficiency, and clean microgrids.',
  },
  {
    number: 8,
    shortTitle: 'Decent Work',
    title: 'Promote sustained, inclusive economic growth and decent work',
    color: '#A21942',
    textColor: '#FFFFFF',
    description: 'Youth employment, fair local enterprise, and future-ready skills.',
  },
  {
    number: 9,
    shortTitle: 'Industry & Innovation',
    title: 'Build resilient infrastructure, promote inclusive industrialization',
    color: '#FD6925',
    textColor: '#FFFFFF',
    description: 'Accessible technology, sustainable design, and civic infrastructure.',
  },
  {
    number: 10,
    shortTitle: 'Reduced Inequalities',
    title: 'Reduce inequality within and among countries',
    color: '#DD1367',
    textColor: '#FFFFFF',
    description: 'Accessibility, inclusion for marginalized groups, and civic equity.',
  },
  {
    number: 11,
    shortTitle: 'Sustainable Cities',
    title: 'Make cities and human settlements inclusive, safe, resilient and sustainable',
    color: '#FD9D24',
    textColor: '#FFFFFF',
    description: 'Urban green spaces, sustainable transit, housing, and waste systems.',
  },
  {
    number: 12,
    shortTitle: 'Responsible Consumption',
    title: 'Ensure sustainable consumption and production patterns',
    color: '#BF8B2E',
    textColor: '#FFFFFF',
    description: 'Circular economy, repair culture, zero-waste campuses, and recycling.',
  },
  {
    number: 13,
    shortTitle: 'Climate Action',
    title: 'Take urgent action to combat climate change and its impacts',
    color: '#3F7E44',
    textColor: '#FFFFFF',
    description: 'Carbon footprint reduction, climate literacy, and local resilience.',
  },
  {
    number: 14,
    shortTitle: 'Life Below Water',
    title: 'Conserve and sustainably use the oceans, seas and marine resources',
    color: '#0A97D9',
    textColor: '#FFFFFF',
    description: 'Microplastic reduction, coastal cleanups, and runoff prevention.',
  },
  {
    number: 15,
    shortTitle: 'Life on Land',
    title: 'Protect, restore and promote sustainable use of terrestrial ecosystems',
    color: '#56C02B',
    textColor: '#FFFFFF',
    description: 'Biodiversity, pollinator habitats, reforestation, and soil health.',
  },
  {
    number: 16,
    shortTitle: 'Peace & Justice',
    title: 'Promote peaceful and inclusive societies and accountable institutions',
    color: '#00689D',
    textColor: '#FFFFFF',
    description: 'Media literacy, youth civic voice, anti-bullying, and transparency.',
  },
  {
    number: 17,
    shortTitle: 'Partnerships',
    title: 'Strengthen the means of implementation and revitalize global partnerships',
    color: '#19486A',
    textColor: '#FFFFFF',
    description: 'Cross-school collaboration, community-NGO-student alliances, and open data.',
  },
];

export function getSdgByNumber(num: number): SdgGoal | undefined {
  return UN_SDGS.find((g) => g.number === num);
}

export interface SampleIdea {
  title: string;
  sdgHint: number;
  idea: string;
}

export const SAMPLE_IDEAS: SampleIdea[] = [
  {
    title: 'Campus Smart Food Rescue',
    sdgHint: 2,
    idea: 'Our team wants to reduce cafeteria food waste at our high school by partnering with kitchen staff to weigh daily leftovers, build a simple web dashboard tracking surplus portions, and coordinate safe same-day redistribution of untouched packaged meals to a nearby community pantry while turning fruit/veg scraps into compost for the school garden.',
  },
  {
    title: 'Stormwater Micro-Plastic Filter',
    sdgHint: 14,
    idea: 'We noticed storm drains around our campus parking lots wash litter and tire particles directly into a local creek. We plan to design and test a low-cost, modular mesh-and-biochar drain insert with our engineering teacher, measure debris captured after rainstorms, and share a maintenance guide with the city public works office.',
  },
  {
    title: 'Peer Digital Literacy Lab',
    sdgHint: 4,
    idea: 'Many older residents in our neighborhood struggle with online healthcare portals and spotting AI/phishing scams. We want to run weekly student-led workshops at the public library with multilingual printed cheat sheets and one-on-one help sessions, measuring confidence before and after each 4-week cohort.',
  },
];
