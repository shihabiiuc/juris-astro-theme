export interface Award {
  year: number;
  title: string;
  organization: string;
  description: string;
  icon: 'trophy' | 'award' | 'star' | 'shield' | 'scale' | 'landmark';
}

export const awards: Award[] = [
  {
    year: 2026,
    title: 'Law Firm of the Year — Litigation',
    organization: 'National Legal Excellence Awards',
    description: 'Recognized for outstanding courtroom results and client service across complex commercial disputes.',
    icon: 'trophy',
  },
  {
    year: 2025,
    title: 'Tier 1 Ranking — Banking & Finance',
    organization: 'Global Legal Directory',
    description: 'Ranked in the top tier for regulatory, lending and restructuring work for the fifth consecutive year.',
    icon: 'award',
  },
  {
    year: 2025,
    title: 'Best Workplace for Legal Professionals',
    organization: 'Legal Careers Review',
    description: 'Honored for mentorship, diversity of leadership, and a culture that puts wellbeing first.',
    icon: 'star',
  },
  {
    year: 2024,
    title: 'Top 100 Trial Lawyers',
    organization: 'American Trial Advocates Forum',
    description: 'Four Juris attorneys were named among the nation’s leading trial advocates.',
    icon: 'scale',
  },
  {
    year: 2023,
    title: 'Pro Bono Champion Award',
    organization: 'City Bar Foundation',
    description: 'Celebrating more than 12,000 pro bono hours dedicated to housing, immigration and veterans’ matters.',
    icon: 'shield',
  },
  {
    year: 2022,
    title: 'Corporate Deal of the Year',
    organization: 'M&A Review Awards',
    description: 'Lead counsel on a $1.2B cross-border acquisition in the industrial technology sector.',
    icon: 'landmark',
  },
];

/** Peer-review / directory badges shown as a strip */
export const recognitions = [
  'Super Lawyers',
  'Best Lawyers®',
  'Chambers & Partners',
  'Martindale-Hubbell AV Preeminent',
  'Legal 500',
  'Avvo 10.0 Superb',
];
