export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. "Personal Injury Client" or "CFO, Northwind Capital" */
  context: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Optional slug of a practice area for linking */
  practiceArea?: string;
  /** Show on the home page */
  featured?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'After my accident I was overwhelmed by medical bills and insurance calls. The Juris team took over everything, kept me informed every week, and secured a settlement far beyond what the insurer first offered.',
    name: 'Rebecca L.',
    context: 'Car Accident Client',
    rating: 5,
    practiceArea: 'car-accident',
    featured: true,
  },
  {
    quote:
      'Juris guided our company through a complex Series B and a cross-border acquisition in the same year. Commercially minded, responsive, and always two steps ahead of the other side.',
    name: 'Michael Torres',
    context: 'CEO, Brightline Robotics',
    rating: 5,
    practiceArea: 'corporate',
    featured: true,
  },
  {
    quote:
      'My divorce was the hardest season of my life. Sofia handled it with real compassion and a firm hand in negotiations. My children and I came out of it with stability and peace of mind.',
    name: 'Angela W.',
    context: 'Family Law Client',
    rating: 5,
    practiceArea: 'family-law',
    featured: true,
  },
  {
    quote:
      'When our lender dispute threatened to freeze our operations, Juris negotiated a restructuring in weeks, not months. Their banking team understands both the law and the numbers.',
    name: 'Priya Natarajan',
    context: 'CFO, Harbor & Vale Logistics',
    rating: 5,
    practiceArea: 'bank-and-financial',
  },
  {
    quote:
      'I was wrongfully terminated after reporting safety violations. Juris believed me from day one and fought until the company acknowledged what happened. I can’t thank them enough.',
    name: 'Daniel K.',
    context: 'Employment Law Client',
    rating: 5,
    practiceArea: 'employment-law',
  },
  {
    quote:
      'Their arbitration team was meticulous. Every exhibit, every witness, every argument was prepared to perfection. We obtained a full award, including costs.',
    name: 'Laura Chen',
    context: 'General Counsel, Meridian Energy',
    rating: 5,
    practiceArea: 'dispute-resolution',
  },
  {
    quote:
      'From the first consultation to the final verdict, I felt heard. The attorneys explained every step in plain language and never once made me feel like just another file.',
    name: 'James O.',
    context: 'Personal Injury Client',
    rating: 5,
    practiceArea: 'personal-injury',
  },
  {
    quote:
      'Juris prepared our IPO prospectus and handled SEC comments with remarkable speed. Their capital markets group is as good as any large firm we have worked with.',
    name: 'Henrik Larsson',
    context: 'Chairman, Nordlicht Biotech',
    rating: 5,
    practiceArea: 'capital-market',
  },
  {
    quote:
      'Clear fees, clear communication, and real results. I have referred three friends to Juris and every one of them has thanked me.',
    name: 'Maria G.',
    context: 'Private Client',
    rating: 5,
  },
];
