/**
 * Juris — global site settings.
 * Edit this file to rebrand the theme: firm name, contact details, navigation,
 * social links and the contact-form endpoint all live here.
 */

export const site = {
  name: 'Juris',
  legalName: 'Juris Law Group, LLP',
  tagline: 'A Modern Digital Presence for Legal Professionals.',
  description:
    'Juris Law Group is a full-service law firm providing trusted counsel in corporate, financial, family, employment and personal injury law.',
  foundedYear: 1998,
  locale: 'en_US',

  contact: {
    phone: '+1 (555) 014-2290',
    phoneHref: 'tel:+15550142290',
    email: 'counsel@juris.example.com',
    address: {
      street: '1200 Liberty Avenue, Suite 900',
      city: 'New York',
      region: 'NY',
      postalCode: '10005',
      country: 'US',
    },
    hours: 'Mon – Fri: 8:30 AM – 6:00 PM',
    emergency: '24/7 for urgent criminal & injury matters',
  },

  /**
   * Contact form endpoint. Works with any service that accepts a standard
   * HTML form POST — e.g. Formspree (https://formspree.io/f/your-id),
   * Web3Forms, Getform or Basin. Replace the placeholder ID below.
   */
  form: {
    action: 'https://formspree.io/f/mwlojbvk',
    method: 'POST',
  },

  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
    { label: 'X (Twitter)', href: 'https://x.com/', icon: 'x-brand' },
  ],
} as const;

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
}
export interface NavItem extends NavLink {
  /** Static dropdown links */
  children?: NavLink[];
  /** Fill the dropdown automatically from the Practice Areas collection */
  practiceAreas?: boolean;
  /** Label for the parent page inside the mobile dropdown, e.g. "About Us" */
  overviewLabel?: string;
}

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about/',
    overviewLabel: 'About Us',
    children: [
      { label: 'Honors & Awards', href: '/honors-awards/', icon: 'trophy' },
      { label: 'Testimonials', href: '/testimonials/', icon: 'quote' },
    ],
  },
  { label: 'Attorneys', href: '/attorneys/' },
  { label: 'Practice Areas', href: '/practice-areas/', practiceAreas: true, overviewLabel: 'All Practice Areas' },
  { label: 'Contact', href: '/contact/' },
];

export const formattedAddress = (() => {
  const a = site.contact.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
})();
