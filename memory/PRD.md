# GrowVibe Digitals — Marketing Site PRD

## Original Problem Statement
Build a marketing/freelancing studio website for **GrowVibe Digitals** showcasing:
- Services: Digital Marketing (7 sub-services) + Graphic Design (5 sub-services)
- Past clients: PostMark Postal, Idealagi, Progresshire, Turkishnoice
- Global reach: USA, Australia, New Zealand, Worldwide
- Contact info: 3 emails, 2 phones, Facebook, Instagram

## User Choices
- Site type: Static marketing/landing site (no backend wiring)
- Layout: One-page scroll site **plus** a separate detailed Services page (`/services`)
- Design vibe: Bold & vibrant, matching purple→blue logo gradient on dark theme
- Client work: Placeholder mockup imagery
- Extras: WhatsApp floating button (default)

## Architecture
- **Frontend**: React 19 + React Router 7 + Tailwind + Framer Motion + lucide-react
- **Backend**: FastAPI template untouched (no API consumption from frontend)
- **Database**: MongoDB template untouched
- **Theme**: Dark (#050505) + purple (#9D4CDD) → blue (#3B82F6) gradient accents
- **Typography**: Unbounded (display) + Outfit (body) via Google Fonts

## What's Implemented (Dec 2025)
- Sticky glass Navbar with logo, links, CTA, mobile menu (Navbar.jsx)
- Hero with brand gradient logo, headline, dual CTAs, stats strip (Hero.jsx)
- Services Overview bento grid — Digital Marketing + Graphic Design (ServicesOverview.jsx)
- Case Studies grid — 4 client cards with mockup imagery (CaseStudies.jsx)
- Global Reach — globe visual + 4 region tiles + giant background type (GlobalReach.jsx)
- About — 4 pillar cards (Speed, Owner-led, Outcome, Honest pricing) (About.jsx)
- Contact — info block (3 emails, 2 phones, FB, IG) + form with mailto: fallback (Contact.jsx)
- Footer with massive wordmark + nav + socials (Footer.jsx)
- Floating WhatsApp button (WhatsAppButton.jsx)
- Detailed `/services` page — all 12 services with deliverables, alternating layout (ServicesPage.jsx)
- Smooth scroll, framer-motion entrance & hover animations
- Fully responsive (375 → 1920+)
- All major interactive elements have `data-testid` attributes

## User Personas
- **Praveen / Premtharun (owners)**: Want a credible portfolio site to convert global leads
- **SMB owner / startup founder (visitor)**: Evaluating an agency for digital marketing or design work
- **Existing client**: Quick reference to social channels, services, and contact

## Core Requirements (Static)
- Display all services across two disciplines
- Showcase 4 past clients with services rendered
- Establish global reach (USA, AUS, NZL, Worldwide)
- Provide multiple contact paths (email, phone, WhatsApp, social)
- Detailed services page with deliverables per service

## Backlog / Next Tasks
- **P1**: Wire contact form to a backend endpoint that stores leads in MongoDB + emails the team (currently uses mailto)
- **P1**: Replace placeholder client mockup imagery with real brand work as it becomes available
- **P2**: Add a testimonials section (quotes from PostMark Postal, Idealagi, etc.)
- **P2**: Add a simple admin panel to view contact-form leads
- **P2**: Pricing/packages section (starter, growth, enterprise tiers)
- **P3**: Blog / case-study deep-dive pages with metrics (before/after engagement, traffic)
- **P3**: SEO meta tags, sitemap.xml, Open Graph image
- **P3**: Light-mode toggle, multi-language support (for global clients)
