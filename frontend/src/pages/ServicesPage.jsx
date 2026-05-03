import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Share2,
  PenLine,
  Mail,
  Search,
  MapPin,
  Target,
  Image as ImageIcon,
  LayoutTemplate,
  Sparkles,
  FileText,
  BookOpen,
} from "lucide-react";
import { DIGITAL_MARKETING, GRAPHIC_DESIGN } from "../lib/data";

const ICON_MAP = {
  Globe,
  Share2,
  PenLine,
  Mail,
  Search,
  MapPin,
  Target,
  Image: ImageIcon,
  LayoutTemplate,
  Sparkles,
  FileText,
  BookOpen,
};

const DETAILS = {
  "Website Designing": [
    "Custom UI/UX research & wireframes",
    "Responsive React or WordPress build",
    "On-page SEO foundations",
    "Speed-optimized hosting setup",
  ],
  "Social Media Marketing": [
    "Monthly content calendars",
    "Reels, stories, carousels & static posts",
    "Community management & DMs",
    "Performance reports every 30 days",
  ],
  "Content Marketing": [
    "Brand voice and editorial guidelines",
    "Long-form blogs and landing copy",
    "Video scripts and short-form hooks",
    "SEO-aligned topic clusters",
  ],
  "Email Marketing": [
    "Newsletter design templates",
    "Welcome, nurture & win-back automations",
    "Segmentation & A/B testing",
    "Deliverability monitoring",
  ],
  "Search Engine Optimization": [
    "Technical audit & fixes",
    "Keyword & competitor research",
    "On-page + off-page SEO",
    "Monthly rank reporting",
  ],
  "Google Business Profile": [
    "Profile optimization & verification",
    "Weekly post & photo updates",
    "Review management workflows",
    "Local SEO citation building",
  ],
  "Paid Ads — Meta & Google": [
    "Account setup & pixel/CAPI integration",
    "Creative production & ad copy",
    "Audience research & retargeting",
    "Weekly ROAS optimization",
  ],
  "Social Media Posts": [
    "Platform-specific design templates",
    "On-brand colors and typography",
    "Quick turnarounds for campaigns",
    "Editable source files included",
  ],
  "Posters & Flex Banners": [
    "Print-ready CMYK files",
    "High-resolution event flex banners",
    "Bleed and crop marks handled",
    "Multiple size variants",
  ],
  "Stickers & Logos": [
    "Logo concept exploration",
    "Final delivery in vector + raster",
    "Sticker pack designs for merch",
    "Brand mark usage guidelines",
  ],
  "Brochures & Business Cards": [
    "Bi-fold and tri-fold layouts",
    "Premium card finish suggestions",
    "Multi-language ready",
    "Print-vendor coordination",
  ],
  "Menu Card Designs": [
    "Single, bi-fold and digital QR menus",
    "Photography integration",
    "Pricing tiers and combo highlights",
    "Quick refresh on menu changes",
  ],
};

function DetailRow({ s, idx }) {
  const Icon = ICON_MAP[s.icon] || Sparkles;
  const items = DETAILS[s.title] || [];
  const reverse = idx % 2 === 1;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`grid lg:grid-cols-12 gap-8 items-center py-14 border-b border-white/5 ${
        reverse ? "lg:[direction:rtl]" : ""
      }`}
      data-testid={`detail-row-${s.title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="lg:col-span-5 lg:[direction:ltr]">
        <div className="w-14 h-14 rounded-2xl gv-gradient-bg flex items-center justify-center mb-5 gv-glow">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-3">
          {s.title}
        </h3>
        <p className="text-zinc-400 leading-relaxed max-w-md">{s.desc}</p>
      </div>
      <div className="lg:col-span-7 lg:[direction:ltr]">
        <div className="rounded-3xl border border-white/10 bg-[#0c0c10] p-7 md:p-8">
          <div className="text-xs uppercase tracking-widest text-zinc-500 mb-4">
            What you get
          </div>
          <ul className="space-y-3">
            {items.map((it) => (
              <li key={it} className="flex items-start gap-3 text-zinc-200">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-blue-400" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const allServices = [...DIGITAL_MARKETING, ...GRAPHIC_DESIGN];

  return (
    <main
      data-testid="services-page"
      className="pt-32 md:pt-40 pb-20 px-5 md:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <Link
          to="/"
          data-testid="services-back-link"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="gv-overline mb-4">All services</div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95]">
            Everything we do, <br />
            <span className="gv-gradient-text">in detail.</span>
          </h1>
          <p className="mt-6 text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl">
            A clear breakdown of every service in the GrowVibe Digitals stack.
            Mix and match to build a package that fits your brand and budget.
          </p>
        </motion.div>

        <div className="mt-14">
          <div className="gv-overline mb-2">Digital Marketing</div>
          <div className="h-px bg-gradient-to-r from-purple-500/40 via-blue-500/40 to-transparent mb-6" />
          {DIGITAL_MARKETING.map((s, i) => (
            <DetailRow key={s.title} s={s} idx={i} />
          ))}
        </div>

        <div className="mt-20">
          <div className="gv-overline mb-2">Graphic Design</div>
          <div className="h-px bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-transparent mb-6" />
          {GRAPHIC_DESIGN.map((s, i) => (
            <DetailRow key={s.title} s={s} idx={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-3xl border border-white/10 bg-gradient-to-br from-purple-500/10 via-[#0c0c10] to-blue-500/10 p-10 md:p-14 text-center"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
            Ready to <span className="gv-gradient-text">grow your vibe?</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
            Start with a quick call. We&apos;ll map out the right service mix
            for your goals — no obligation.
          </p>
          <div className="mt-8 flex justify-center flex-wrap gap-3">
            <a
              href="/#contact"
              data-testid="services-page-cta"
              className="gv-btn-primary"
            >
              Start a project <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link to="/" className="gv-btn-ghost">
              Back to home
            </Link>
          </div>
        </motion.div>

        <p className="text-center text-xs text-zinc-600 mt-10">
          {allServices.length} services across two disciplines.
        </p>
      </div>
    </main>
  );
}
