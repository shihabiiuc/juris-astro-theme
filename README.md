# Juris – Law Firm & Attorney Astro Theme

**A Modern Digital Presence for Legal Professionals.**

A modern, responsive Astro theme for law firms, attorneys, lawyers, and legal professionals. Built for performance, accessibility, and SEO.

![Juris theme: light mode (left) and dark mode (right)](docs/screenshots/hero-split.webp)

**[Live demo →](https://juris-astro-theme.netlify.app/)** · **[Source on GitHub →](https://github.com/shihabiiuc/juris-astro-theme)**

---

## Table of contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Requirements](#requirements)
- [Quick start](#quick-start)
- [Commands](#commands)
- [Project structure](#project-structure)
- [Step 1: Basic configuration](#step-1-basic-configuration)
- [Step 2: Branding (logo, colors, fonts, favicon)](#step-2-branding-logo-colors-fonts-favicon)
- [Step 3: Content](#step-3-content)
  - [Practice areas](#practice-areas)
  - [Attorneys](#attorneys)
  - [Testimonials, awards, FAQs and stats](#testimonials-awards-faqs-and-stats)
  - [Images](#images)
- [Navigation menu](#navigation-menu)
- [Contact form (Formspree)](#contact-form-formspree)
- [Dark mode](#dark-mode)
- [View transitions & client-side scripts](#view-transitions--client-side-scripts)
- [SEO](#seo)
- [Accessibility](#accessibility)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Pre-launch checklist](#pre-launch-checklist)
- [Credits](#credits)
- [License](#license)
- [Custom work & support](#custom-work--support)

---

## Features

**Pages**

- Home, About, Attorneys (archive + individual profiles), Practice Areas (archive + individual pages), Honors & Awards, Testimonials, Contact, and a custom 404
- 8 practice areas included: Bank And Financial, Car Accident, Personal Injury, Family Law, Capital Market, Employment Law, Corporate, Dispute Resolution
- 8 attorney profiles, each linked to the practice areas they handle

**Design**

- **Light & dark mode.** Light by default. A moon/sun toggle in the header remembers the visitor's choice, with no flash of the wrong theme on load.
- **Astro View Transitions** (`<ClientRouter />`) for smooth, app-like page changes, plus shared-element morphs on practice-area and attorney images.
- **Tailwind CSS v4** with the *Amber Minimal* color palette. All colors are CSS variables, so rebranding takes one file.
- **Typography:** Source Serif 4 headings with Inter body text, self-hosted through the Astro Fonts API.
- Fully responsive, with dropdown menus on desktop and an accessible slide-down menu on mobile.

**Content**

- **Content collections** with typed, validated frontmatter. A typo in your content fails the build with a clear message instead of breaking the live site.
- **Practice areas are MDX files.** The archive automatically shows each one's featured image, service name, excerpt (max 40 words, enforced at build time) and a "More Detail" link.
- Ready-made MDX components: `<Callout>` and `<Steps>`.
- Testimonials, awards, FAQs and stats live in simple TypeScript data files.

**Performance & SEO**

- Static HTML output and almost no JavaScript
- Responsive WebP images in several sizes, with lazy loading below the fold
- Canonical URLs, Open Graph and Twitter cards with a per-page 1200×630 image
- XML sitemap with per-page `lastmod` dates, plus `robots.txt`
- JSON-LD structured data: `LegalService`, `Service`, `Person`, `BreadcrumbList`, `FAQPage`, `ItemList`
- Accessible: skip link, semantic landmarks, keyboard-friendly menus, visible focus rings, and support for `prefers-reduced-motion`

**Contact**

- A static contact form that works with **Formspree** or any service that accepts a standard HTML form POST
- Sends without a page reload when JavaScript is available, and falls back to a normal form submission when it isn't
- Includes a spam honeypot and a consent checkbox

---

## Screenshots

| Home (light) | Home (dark) |
| --- | --- |
| ![Home page, light mode](docs/screenshots/home-light.webp) | ![Home page, dark mode](docs/screenshots/home-dark.webp) |

| Practice areas on the home page | Practice area archive |
| --- | --- |
| ![Practice area cards on the home page](docs/screenshots/home-practice.webp) | ![Practice area archive page](docs/screenshots/practice-archive.webp) |

| Single practice area (dark) | Attorneys (dark) |
| --- | --- |
| ![Family Law practice area page in dark mode](docs/screenshots/practice-single.webp) | ![Attorneys archive in dark mode](docs/screenshots/attorneys.webp) |

| Attorney profile | Contact form |
| --- | --- |
| ![Attorney profile page](docs/screenshots/attorney-profile.webp) | ![Contact page with consultation form](docs/screenshots/contact.webp) |

| Honors & Awards (dark) | Custom 404 |
| --- | --- |
| ![Honors and Awards page in dark mode](docs/screenshots/honors.webp) | ![Custom 404 page](docs/screenshots/not-found.webp) |

**Mobile:** home page in light mode, and the open menu in dark mode

![Mobile home page and mobile menu](docs/screenshots/mobile.webp)

---

## Requirements

| Tool | Version |
| --- | --- |
| [Node.js](https://nodejs.org/) | **22.x or newer** (see `engines` in `package.json`) |
| npm | 10+ (bundled with Node). pnpm and yarn also work. |
| Git | Any recent version |

Check your versions:

```sh
node -v
npm -v
```

> **Internet access during the build.** Fonts are downloaded from Google Fonts at build time and then served from your own site. Builds on Netlify, Vercel and similar hosts work out of the box.

---

## Quick start

### Option A: Astro CLI (recommended)

```sh
npm create astro@latest -- --template shihabiiuc/juris-astro-theme
```

Follow the prompts, then:

```sh
cd your-project-name
npm run dev
```

### Option B: GitHub template

1. Click **Use this template → Create a new repository** on the [GitHub repo](https://github.com/shihabiiuc/juris-astro-theme).
2. Clone your new repository and install:

```sh
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
npm install
npm run dev
```

### Option C: Clone directly

```sh
git clone https://github.com/shihabiiuc/juris-astro-theme.git my-law-firm
cd my-law-firm
rm -rf .git && git init   # start your own history
npm install
npm run dev
```

Open **http://localhost:4321**. The site reloads as you edit files.

---

## Commands

Run these from the project root:

| Command | What it does |
| --- | --- |
| `npm install` | Installs dependencies |
| `npm run dev` | Starts the dev server at `localhost:4321` |
| `npm run build` | Builds the production site to `./dist/` |
| `npm run preview` | Serves the production build locally |
| `npx astro check` | Type-checks `.astro`, `.ts` and content files |
| `npm run astro -- --help` | Shows Astro CLI help |

---

## Project structure

```text
├── docs/screenshots/          # README images (not part of the website)
├── public/                    # Copied as-is: favicons, web manifest
│   ├── favicon.svg / favicon.ico / apple-touch-icon.png / icon-192.png / icon-512.png
│   └── site.webmanifest
├── src/
│   ├── assets/
│   │   ├── brand/             # logo.png (light), logo-dark.png (dark)
│   │   └── images/            # attorneys/, practice/, pages/ (optimized at build)
│   ├── components/
│   │   ├── layout/            # Header, Footer, Logo, SEO, ThemeToggle
│   │   ├── mdx/               # Callout, Steps (use inside MDX)
│   │   ├── sections/          # CTABanner, FAQ, Stats
│   │   └── ui/                # Icon, PageHero, SectionHeading, cards
│   ├── config/site.ts         # ⭐ Firm name, contact info, social, menu, form
│   ├── content/
│   │   ├── attorneys/         # One .md/.mdx file per attorney
│   │   └── practice-areas/    # One .mdx file per practice area
│   ├── content.config.ts      # Frontmatter schemas (validation)
│   ├── data/                  # testimonials.ts, awards.ts, faqs.ts, stats.ts
│   ├── layouts/BaseLayout.astro
│   ├── lib/text.ts            # Helpers (word truncation, initials)
│   ├── pages/                 # Routes (one file = one URL)
│   └── styles/global.css      # ⭐ Colors, radius, shadows, utilities
├── astro.config.mjs           # ⭐ Site URL, fonts, integrations
└── package.json
```

The ⭐ files are the ones you'll edit most often.

---

## Step 1: Basic configuration

### 1.1 Set your domain

Open `astro.config.mjs` and change `site` to your production URL. Canonical links, Open Graph images, the sitemap and `robots.txt` are all built from it.

```js
// astro.config.mjs
export default defineConfig({
  site: 'https://www.yourlawfirm.com',
  trailingSlash: 'always', // every URL ends in "/", e.g. /about/
  // ...
});
```

### 1.2 Firm details

Everything about the firm is in **`src/config/site.ts`**:

```ts
export const site = {
  name: 'Juris',                       // Short name (titles: "About Us | Juris")
  legalName: 'Juris Law Group, LLP',   // Used in the footer and structured data
  tagline: 'A Modern Digital Presence for Legal Professionals.',
  description: 'Juris Law Group is a full-service law firm…', // Default meta description
  foundedYear: 1998,                   // Drives "28+ years" badges automatically
  locale: 'en_US',

  contact: {
    phone: '+1 (555) 014-2290',
    phoneHref: 'tel:+15550142290',      // Digits only, with country code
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

  form: {
    action: 'https://formspree.io/f/your-form-id',
    method: 'POST',
  },

  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/your-firm', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://www.facebook.com/your-firm', icon: 'facebook' },
    { label: 'X (Twitter)', href: 'https://x.com/your-firm', icon: 'x-brand' },
  ],
};
```

> ⚠️ **Use real details.** The address, phone number and social links are published as structured data. Search engines compare them with your Google Business Profile, so keep them identical.

To remove a social network, delete its line. To add one, add an entry with an icon from the [icon list](#available-icons) (or add a new icon).

### 1.3 Home page text

The hero headline, intro, "About Juris" text and section headings are written directly in `src/pages/index.astro`. Every other page works the same way: its text is in the matching file in `src/pages/`.

---

## Step 2: Branding (logo, colors, fonts, favicon)

### Logo

Two files are used so the logo stays readable in both modes:

| File | Shown when | Tip |
| --- | --- | --- |
| `src/assets/brand/logo.png` | Light mode | Dark text on a transparent background |
| `src/assets/brand/logo-dark.png` | Dark mode and the footer | Light text on a transparent background |

Replace both files and keep the same names. A transparent PNG or SVG about 200px tall works best. Astro resizes it automatically.

**Only have one logo?** Use it for both files.

**Different size?** Change the height classes in `src/components/layout/Header.astro`:

```astro
<Logo eager class="h-10 w-auto sm:h-11" />
```

### Colors

All colors are CSS variables at the top of **`src/styles/global.css`**: `:root` holds light mode and `.dark` holds dark mode. The values use the [OKLCH](https://oklch.com/) color format.

```css
:root {
  --primary: oklch(0.7686 0.1647 70.0804);        /* Amber: buttons, accents */
  --primary-foreground: oklch(0 0 0);              /* Text on primary buttons */
  --primary-strong: oklch(0.5553 0.1455 48.9975);  /* Readable amber for links/labels */
  --background: oklch(1 0 0);
  --foreground: oklch(0.2686 0 0);
  --ink: oklch(0.2046 0 0);                        /* Footer / dark bands */
  /* … */
}
```

**Example: switch to a navy & gold brand**

```css
:root {
  --primary: oklch(0.78 0.14 85);          /* gold */
  --primary-strong: oklch(0.55 0.12 75);
  --ink: oklch(0.25 0.06 260);             /* navy footer */
}
.dark {
  --background: oklch(0.2 0.04 260);
  --card: oklch(0.25 0.05 260);
}
```

> Want a ready-made palette? Open [tweakcn.com](https://tweakcn.com/), pick a theme, copy the `:root` and `.dark` variables, and paste them over the existing ones. Keep the extra `--ink`, `--ink-foreground` and `--primary-strong` variables.

Tailwind classes such as `bg-primary`, `text-primary-strong`, `bg-ink` and `border-border` read these variables, so a change here updates the whole site.

### Fonts

Fonts are configured in `astro.config.mjs` and downloaded and self-hosted at build time. To change a font, change only `name` and keep the `cssVariable`:

```js
fonts: [
  {
    provider: fontProviders.google(),
    name: 'Inter',                    // ← body font, e.g. 'Manrope'
    cssVariable: '--font-inter',      // keep as-is
    weights: ['300 800'],
    styles: ['normal'],
    subsets: ['latin'],
    fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
  },
  {
    provider: fontProviders.google(),
    name: 'Source Serif 4',           // ← heading font, e.g. 'Playfair Display'
    cssVariable: '--font-source-serif',
    weights: ['400 700'],
    styles: ['normal', 'italic'],
    subsets: ['latin'],
    fallbacks: ['Georgia', 'serif'],
  },
],
```

Variable fonts accept a weight range like `'400 700'`. For static fonts, list the weights: `[400, 600, 700]`.

### Favicon

Replace the files in `public/`:

| File | Size | Used by |
| --- | --- | --- |
| `favicon.svg` | Vector | Modern browsers |
| `favicon.ico` | 16/32/48 px | Older browsers |
| `apple-touch-icon.png` | 180×180 | iOS home screen |
| `icon-192.png`, `icon-512.png` | 192 / 512 | Android, web manifest, structured-data logo |

[RealFaviconGenerator](https://realfavicongenerator.net/) can create the whole set from one image. Also update the name and colors in `public/site.webmanifest`.

---

## Step 3: Content

### Practice areas

Each practice area is one **MDX file** in `src/content/practice-areas/`. **The file name becomes the URL:**

```text
src/content/practice-areas/car-accident.mdx  →  /practice-areas/car-accident/
```

A new file shows up automatically in:

- the **Practice Areas archive** page (featured image, name, excerpt and "More Detail" link)
- the home page grid
- the **Practice Areas** dropdown in the header
- the footer
- the contact form's "Practice area" dropdown

#### Add a practice area

1. Add a featured image, e.g. `src/assets/images/practice/real-estate.jpg` (landscape, at least 1600px wide).
2. Create `src/content/practice-areas/real-estate.mdx`:

```mdx
---
serviceName: Real Estate
featuredImage: ../../assets/images/practice/real-estate.jpg
featuredImageAlt: Attorney reviewing a property contract with clients
excerpt: Guidance on residential and commercial transactions, leasing, zoning and title disputes — protecting your investment from offer to closing.
seoDescription: Real estate lawyers for purchases, sales, leasing, zoning and title disputes.
icon: home
order: 9
highlights:
  - Residential & commercial closings
  - Leasing & landlord–tenant disputes
  - Zoning & land use
  - Title & boundary disputes
---
import Callout from '../../components/mdx/Callout.astro';
import Steps from '../../components/mdx/Steps.astro';

## Protecting your property and investment

Write normal **Markdown** here: headings, lists, links, quotes…

<Callout title="Closing soon?" icon="calendar">
  Have your contract reviewed before the inspection period ends.
</Callout>

<Steps
  items={[
    { title: 'Consultation', text: 'We review your goals and documents.' },
    { title: 'Due diligence', text: 'Title, survey and zoning checks.' },
    { title: 'Negotiation', text: 'Clear, enforceable contract terms.' },
    { title: 'Closing', text: 'We coordinate signing and recording.' },
  ]}
/>
```

3. Save. The page is live at `/practice-areas/real-estate/`.

#### Practice area frontmatter reference

| Field | Required | Type | Description |
| --- | --- | --- | --- |
| `serviceName` | ✅ | string | Name shown everywhere (title, cards, menus) |
| `featuredImage` | ✅ | image path | Relative path to an image in `src/assets/` |
| `featuredImageAlt` | ✅ | string | Describes the image for screen readers and SEO |
| `excerpt` | ✅ | string | Archive card text. **40 words max**, or the build fails. |
| `seoDescription` | | string | Meta description. Falls back to `excerpt`. |
| `icon` | | string | Icon name ([list](#available-icons)). Default: `scale` |
| `order` | | number | Sort order, lowest first. Default: `100` |
| `highlights` | | string[] | Checklist shown at the top of the page |
| `draft` | | boolean | `true` hides the page everywhere |

> **Why a 40-word limit?** It keeps the archive cards the same height. If an excerpt is too long, the build stops with `Excerpt must be 40 words or fewer.` and names the file.

#### Remove or hide a practice area

- **Hide it temporarily:** add `draft: true` to its frontmatter.
- **Remove it for good:** delete the `.mdx` file. Then remove its slug from any attorney's `practiceAreas` list, or the build will report a broken reference.

#### MDX components

| Component | Usage |
| --- | --- |
| `Callout` | `<Callout title="Heading" icon="shield">Body text</Callout>` |
| `Steps` | `<Steps items={[{ title: '…', text: '…' }]} />` |

Import them at the top of the MDX file, below the frontmatter. You can build your own components in `src/components/mdx/` the same way.

### Attorneys

Each attorney is one Markdown file in `src/content/attorneys/`. The file name becomes the URL (`/attorneys/jane-doe/`).

```md
---
name: Jane Doe
role: Partner, Real Estate
photo: ../../assets/images/attorneys/jane-doe.jpg
photoAlt: Jane Doe standing in the firm's library
shortBio: Real estate partner advising buyers, sellers and developers for over 15 years.
order: 9
email: j.doe@yourfirm.com
phone: "+1 (555) 000-0000"
linkedin: https://www.linkedin.com/in/janedoe
yearsOfExperience: 15
practiceAreas: [real-estate, corporate]
education:
  - J.D., Example Law School
  - B.A. Economics, Example University
barAdmissions:
  - New York
languages: [English, Spanish]
---

Full biography in Markdown. Use **bold**, lists, links and paragraphs as needed.
```

| Field | Required | Description |
| --- | --- | --- |
| `name`, `role` | ✅ | Shown on cards and the profile page |
| `photo`, `photoAlt` | ✅ | Portrait photo. **4:5 portrait orientation** looks best. |
| `shortBio` | ✅ | One or two sentences, also used as the meta description |
| `order` | | Sort order (lowest first). The first 4 appear on the home page. |
| `email`, `phone`, `linkedin` | | Optional contact links |
| `yearsOfExperience` | | Shows a "15+ years of experience" badge |
| `practiceAreas` | | Practice-area **file names without the extension**. They're checked at build time, and the attorney appears on those pages under "Your Team". |
| `education`, `barAdmissions`, `languages` | | Lists shown as fact cards. Empty lists are hidden. |
| `draft` | | `true` hides the attorney |

> Quote phone numbers in frontmatter (`"+1 (555) …"`) so YAML doesn't misread them.

### Testimonials, awards, FAQs and stats

These short items live in TypeScript files in `src/data/`. Edit the arrays, and TypeScript will warn you about missing fields.

**Testimonials:** `src/data/testimonials.ts`

```ts
{
  quote: 'Juris guided our company through a complex Series B…',
  name: 'Michael Torres',
  context: 'CEO, Brightline Robotics',
  rating: 5,
  practiceArea: 'corporate', // optional
  featured: true,            // show on the home page (first 3 featured)
},
```

The first testimonial in the array is the large "spotlight" quote on the Testimonials page.

**Awards:** `src/data/awards.ts`

```ts
export const awards: Award[] = [
  {
    year: 2026,
    title: 'Law Firm of the Year — Litigation',
    organization: 'National Legal Excellence Awards',
    description: 'Recognized for outstanding courtroom results…',
    icon: 'trophy', // 'trophy' | 'award' | 'star' | 'shield' | 'scale' | 'landmark'
  },
];

// Directory names shown on the Honors & Awards page
export const recognitions = ['Super Lawyers', 'Best Lawyers®', /* … */];
```

The "Recognized by" strip on the home page uses the same `recognitions` list but hides some entries. That filter is in `src/pages/index.astro`:

```ts
const homeRecognitions = recognitions.filter((r) => !['Legal 500', 'Avvo 10.0 Superb'].includes(r));
```

**FAQs:** `src/data/faqs.ts` (the home page shows all of them, the contact page the first 4)

```ts
{ question: 'Is the initial consultation really free?', answer: 'Yes. Your first consultation…' },
```

**Stats & core values:** `src/data/stats.ts`

```ts
export const stats = [
  { value: '28+', label: 'Years of practice' },
  { value: '$750M', label: 'Recovered for clients' },
  // …
];
```

> ⚖️ **Bar advertising rules.** Many jurisdictions regulate testimonials, results claims ("$750M recovered") and award mentions in attorney advertising. The theme includes disclaimers in the footer and on the Testimonials and Honors pages. Check your own bar's rules and replace the demo figures with real, verifiable ones.

### Images

Images in `src/assets/` are optimized automatically: resized, converted to WebP and lazy-loaded.

| Folder | Used for | Recommended |
| --- | --- | --- |
| `src/assets/images/practice/` | Practice-area featured images | Landscape, ≥ 1600px wide |
| `src/assets/images/attorneys/` | Attorney portraits | Portrait 4:5, ≥ 1000px tall |
| `src/assets/images/pages/` | Page heroes and section images | Landscape, ≥ 1920px wide for heroes |

To replace a page image, overwrite the file with the same name. To use a new file name, update its import at the top of the page, for example:

```astro
---
// src/pages/about.astro
import heroImg from '../assets/images/pages/about-hero.jpg';
---
```

Tip: compress photos to under ~500 KB before adding them (e.g. with [Squoosh](https://squoosh.app/)) to keep your repository small. Astro takes care of the rest.

#### Available icons

Icons are inline SVGs in `src/components/ui/Icon.astro`:

```text
scale  gavel  landmark  briefcase  building  car  heart-pulse  home  users  handshake
trending-up  award  trophy  shield  star  star-filled  quote  graduation-cap  languages
calendar  clock  file-text  book-open  target  eye  search  send  message-circle
phone  mail  map-pin  check  check-circle  plus  menu  close  sun  moon
arrow-right  arrow-left  arrow-up-right  chevron-down  chevron-right
linkedin  facebook  x-brand
```

To add an icon, copy the inner SVG markup of any 24×24 [Lucide](https://lucide.dev/icons/) icon into the `icons` object:

```ts
const icons: Record<string, string> = {
  // …
  'baby': '<path d="M9 12h.01"/><path d="M15 12h.01"/>…',
};
```

---

## Navigation menu

The header menu is defined in `src/config/site.ts`:

```ts
export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about/',
    overviewLabel: 'About Us',          // label of the parent link in the mobile menu
    children: [                          // static dropdown
      { label: 'Honors & Awards', href: '/honors-awards/', icon: 'trophy' },
      { label: 'Testimonials', href: '/testimonials/', icon: 'quote' },
    ],
  },
  { label: 'Attorneys', href: '/attorneys/' },
  {
    label: 'Practice Areas',
    href: '/practice-areas/',
    practiceAreas: true,                 // dropdown filled automatically from content
    overviewLabel: 'All Practice Areas',
  },
  { label: 'Contact', href: '/contact/' },
];
```

- **Add a dropdown:** give any item a `children` array.
- **Rename a link:** change its `label`.
- **Reorder:** move the lines.
- **Footer:** the footer's "Firm" column lists every top-level item and its children automatically.
- **Active state:** a parent item is highlighted when you're on it or on any of its children.

> Keep `href` values ending in `/` (e.g. `/about/`) to match the `trailingSlash: 'always'` setting.

**Adding a new page:** create `src/pages/careers.astro`:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import PageHero from '../components/ui/PageHero.astro';
import heroImg from '../assets/images/pages/about-hero.jpg';
---

<BaseLayout title="Careers" description="Join the Juris team." image={heroImg}>
  <PageHero
    title="Careers"
    eyebrow="Join Us"
    subtitle="Build your legal career with a firm that invests in you."
    image={heroImg}
    imageAlt="Our office"
    breadcrumbs={[{ label: 'Careers' }]}
  />
  <section class="section">
    <div class="container-page prose prose-lg prose-juris">
      <p>Your content here…</p>
    </div>
  </section>
</BaseLayout>
```

Then add `{ label: 'Careers', href: '/careers/' }` to `nav`.

---

## Contact form (Formspree)

The form on `/contact/` posts to whatever URL is in `site.form.action`.

**Formspree setup (free plan available):**

1. Create an account at [formspree.io](https://formspree.io/).
2. Click **New Form**, name it, and choose the email address that should receive messages.
3. Copy the endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
4. Paste it into `src/config/site.ts`:

   ```ts
   form: {
     action: 'https://formspree.io/f/abcdwxyz',
     method: 'POST',
   },
   ```

5. Deploy, send a test message from the live site, and confirm the form in the email Formspree sends you.

**Fields sent:** `name`, `email`, `phone`, `practice_area`, `message`, `consent`, plus `_gotcha` (a hidden honeypot that Formspree uses to drop spam).

**Other services:** any endpoint that accepts a standard `multipart/form-data` POST works, such as [Web3Forms](https://web3forms.com/), [Getform](https://getform.io/) or [Basin](https://usebasin.com/). Some services need an extra hidden field (for example Web3Forms' `access_key`). Add it inside the `<form>` in `src/pages/contact.astro`:

```astro
<input type="hidden" name="access_key" value="YOUR-ACCESS-KEY" />
```

**Netlify Forms instead?** Add `name="contact"` and `data-netlify="true"` to the `<form>` tag, add a hidden `form-name` field inside it, and set `site.form.action` to `'/contact/'`:

```astro
<form name="contact" data-netlify="true" netlify-honeypot="_gotcha" action={site.form.action} method="POST" …>
  <input type="hidden" name="form-name" value="contact" />
  …
</form>
```

---

## Dark mode

- The default is **light mode**.
- The moon icon in the header switches to dark mode and turns into a sun; the sun switches back.
- The choice is saved in `localStorage` under the key `theme` and re-applied on every page, including View Transitions navigations, without a flash.
- Dark mode adds the `dark` class to `<html>`. Style anything for dark mode with Tailwind's `dark:` prefix:

```astro
<div class="bg-white text-black dark:bg-ink dark:text-white">…</div>
```

**Change the default:** edit the inline script in `src/layouts/BaseLayout.astro`.

```js
// Default: light unless the visitor chose dark
doc.documentElement.classList.toggle('dark', theme === 'dark');

// Option: default to DARK
doc.documentElement.classList.toggle('dark', theme !== 'light');

// Option: follow the visitor's operating-system setting
doc.documentElement.classList.toggle(
  'dark',
  theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)
);
```

---

## View transitions & client-side scripts

The theme uses Astro's [`<ClientRouter />`](https://docs.astro.build/en/guides/view-transitions/). Pages swap without a full reload, so **scripts that attach event listeners must re-run after each navigation**. Use the `astro:page-load` event:

```astro
<script>
  document.addEventListener('astro:page-load', () => {
    document.querySelector('#my-button')?.addEventListener('click', () => {
      // …
    });
  });
</script>
```

**Disable view transitions:** remove `<ClientRouter />` from `src/layouts/BaseLayout.astro`. The scripts above keep working, because `astro:page-load` also fires on normal page loads.

Links are prefetched on hover (`prefetch.prefetchAll` in `astro.config.mjs`), so navigation feels instant.

---

## SEO

### Per-page metadata

Every page passes props to `BaseLayout`, which renders all the meta tags:

```astro
<BaseLayout
  title="Contact Us"                    // → "Contact Us | Juris"
  description="Request a free consultation…"
  image={heroImg}                        // → Open Graph / Twitter image (1200×630, auto-cropped)
  imageAlt="Shelves of law books"
  noindex={false}                        // true = hide from search engines
  schema={[{ '@context': 'https://schema.org', '@type': 'WebPage' }]} // extra JSON-LD
>
```

### What's generated

| Feature | Where |
| --- | --- |
| `<title>`, meta description, canonical URL | Every page (`src/components/layout/SEO.astro`) |
| Open Graph + Twitter card | Every page, with the page's own image |
| `LegalService` (firm name, address, phone, logo, social profiles) | Every page |
| `BreadcrumbList` | Pages that use `PageHero` |
| `Service` | Each practice area page |
| `ItemList` | Practice areas archive |
| `Person` | Each attorney profile |
| `FAQPage` | Home and Contact (from `src/data/faqs.ts`) |
| `sitemap-index.xml` with `lastmod` | Built automatically. Dates come from each page's last git commit. |
| `robots.txt` | `src/pages/robots.txt.ts`, points to the sitemap |
| `noindex` | The 404 page |

Test your pages with Google's [Rich Results Test](https://search.google.com/test/rich-results) and preview social cards with [opengraph.xyz](https://www.opengraph.xyz/).

### Notes

- **Testimonials don't use star-rating markup on purpose.** Google doesn't show star ratings for reviews a business publishes about itself on its own site.
- After launch, submit `https://your-domain.com/sitemap-index.xml` in [Google Search Console](https://search.google.com/search-console).
- Location-specific content performs best for law firms (e.g. "Car Accident Lawyer in Brooklyn"). Write practice-area content that mentions the areas you serve.

---

## Accessibility

- A "Skip to content" link appears on the first Tab press.
- Semantic landmarks (`header`, `nav`, `main`, `footer`) and one `<h1>` per page.
- Dropdown menus open on keyboard focus. The mobile menu closes with <kbd>Esc</kbd>.
- Every content image needs alt text (the content schema requires it). Decorative images use empty `alt`.
- Visible focus rings on all interactive elements.
- Animations are minimized for visitors with `prefers-reduced-motion`.
- Form fields have labels, required markers, and a live status message.

---

## Deployment

The site builds to static files in `dist/`, so any static host works. **Always set `site` in `astro.config.mjs` to your final domain first.**

### Netlify

1. Push your project to GitHub, GitLab or Bitbucket.
2. In Netlify, go to **Add new site → Import an existing project** and pick your repo.
3. Netlify detects Astro. Confirm these settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

Optionally, add a `netlify.toml` to pin the Node version:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"
```

### Vercel

Import the repository at [vercel.com/new](https://vercel.com/new). The **Astro** preset fills in everything (`npm run build`, output `dist`).

### Cloudflare Pages

**Workers & Pages → Create → Pages → Connect to Git**. Choose the **Astro** framework preset (build `npm run build`, output `dist`) and set the environment variable `NODE_VERSION=22`.

### GitHub Pages

Follow [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/). If the site lives in a sub-folder (`username.github.io/repo/`), set both `site` and `base` in `astro.config.mjs`, and prefix internal links with the base path.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| **Build error: `Excerpt must be 40 words or fewer.`** | Shorten the `excerpt` in the practice-area file named in the error. |
| **Build error about a `practiceAreas` reference** | An attorney lists a practice area that doesn't exist (or is misspelled). Use the file name without `.mdx`. |
| **Build error: image not found** | Check the relative path in the frontmatter. From a content file it starts with `../../assets/…`. |
| **Fonts fail to download** | The build needs internet access for Google Fonts. Retry, or check your proxy/firewall. |
| **`/about` shows a 404 in dev** | Expected with `trailingSlash: 'always'`. Use `/about/`. On Netlify and most hosts, `/about` redirects automatically. |
| **New content doesn't appear in dev** | Restart the dev server (`Ctrl+C`, then `npm run dev`). This can happen after changing `content.config.ts`. |
| **Contact form says "Something went wrong"** | `site.form.action` is still a placeholder, or the Formspree form hasn't been confirmed yet. |
| **Dark-mode styles missing on a new element** | Use theme colors (`bg-background`, `text-foreground`, `bg-card`, `border-border`) instead of fixed ones, or add `dark:` variants. |
| **A script stops working after clicking a link** | Wrap it in `document.addEventListener('astro:page-load', …)`. See [View transitions](#view-transitions--client-side-scripts). |
| **Type errors** | Run `npx astro check` to see the file and line. |

---

## Pre-launch checklist

- [ ] `site` in `astro.config.mjs` is set to your real domain
- [ ] Firm name, address, phone, email and hours are updated in `src/config/site.ts`
- [ ] Social links point to **your** profiles (or are removed)
- [ ] The Formspree endpoint is set and a test message has arrived
- [ ] Logo (light + dark) and favicon set are replaced
- [ ] Demo attorneys, testimonials, awards and stats are replaced with real, verifiable information
- [ ] Bar advertising disclaimers are checked for your jurisdiction (footer, Testimonials and Honors pages)
- [ ] Demo photos are replaced with your own (recommended)
- [ ] `npm run build` and `npx astro check` finish without errors
- [ ] Sitemap is submitted to Google Search Console

---

## Credits

- Built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/)
- Color palette based on *Amber Minimal* from [tweakcn](https://tweakcn.com/)
- Fonts: [Inter](https://rsms.me/inter/) and [Source Serif 4](https://github.com/adobe-fonts/source-serif) via Google Fonts
- Icons adapted from [Lucide](https://lucide.dev/) (ISC License)
- Demo photography from [Unsplash](https://unsplash.com/), [Pexels](https://www.pexels.com/) and [Pixabay](https://pixabay.com/) under their respective free licenses. Replace them with your firm's own photography before launch.
- All names, firms, testimonials, awards and figures in the demo content are fictional.

---

## License

The theme's code is released under the [MIT License](LICENSE): free for personal and commercial projects, including client sites. The demo photos keep their original licenses (see [Credits](#credits)).

---

## Custom work & support

Found a bug or have an idea? Please [open an issue](https://github.com/shihabiiuc/juris-astro-theme/issues).

**Need more than the theme provides?** I build custom features for law-firm websites, for example:

- custom design and branding
- an admin dashboard / CMS so your team can edit content without code
- extra pages, case-results sections, blogs and multilingual sites
- migrating from WordPress or another platform
- hosting, launch and SEO setup

Get in touch through my website: **[shihabiiuc.com](https://shihabiiuc.com/)**
