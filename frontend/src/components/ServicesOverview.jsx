import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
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
  ArrowUpRight,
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

function ServiceItem({ item, idx }) {
  const Icon = ICON_MAP[item.icon] || Sparkles;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: idx * 0.05 }}
      className="group flex gap-4 p-5 rounded-xl border border-white/5 hover:border-purple-500/40 hover:bg-white/[0.02] transition-all"
      data-testid={`service-item-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="w-11 h-11 shrink-0 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/5 flex items-center justify-center group-hover:from-purple-500/40 group-hover:to-blue-500/40 transition-colors">
        <Icon className="w-5 h-5 text-purple-200" />
      </div>
      <div>
        <h4 className="font-display font-semibold text-base text-white mb-1">
          {item.title}
        </h4>
        <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  );
}

export default function ServicesOverview() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative py-24 md:py-32 px-5 md:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="gv-overline mb-4">What we do</div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Two disciplines.{" "}
            <span className="gv-gradient-text">One vibe.</span>
          </h2>
          <p className="mt-5 text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed">
            Every brand we touch gets paired with the right mix of marketing
            firepower and visual identity craft — from full-funnel campaigns
            to print-perfect brochures.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Digital Marketing */}
          <div
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0e0e10] via-[#0b0a14] to-[#0a0d18] p-7 md:p-10 relative overflow-hidden"
            data-testid="digital-marketing-block"
          >
            <div className="absolute -top-32 -right-20 w-72 h-72 bg-purple-600/20 blur-3xl rounded-full pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between mb-7">
                <div>
                  <div className="gv-overline mb-2">01 — Digital Marketing</div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold">
                    Performance + presence
                  </h3>
                </div>
                <Link
                  to="/services"
                  data-testid="digital-marketing-explore-link"
                  className="hidden md:inline-flex gv-btn-ghost text-sm py-2 px-4"
                >
                  Explore <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {DIGITAL_MARKETING.map((s, i) => (
                  <ServiceItem key={s.title} item={s} idx={i} />
                ))}
              </div>
            </div>
          </div>

          {/* Graphic Designing */}
          <div
            className="lg:col-span-5 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a0d18] via-[#0b0a14] to-[#0e0e10] p-7 md:p-10 relative overflow-hidden"
            data-testid="graphic-design-block"
          >
            <div className="absolute -bottom-32 -left-20 w-72 h-72 bg-blue-600/20 blur-3xl rounded-full pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between mb-7">
                <div>
                  <div className="gv-overline mb-2">02 — Graphic Design</div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold">
                    Identity that travels
                  </h3>
                </div>
              </div>
              <div className="space-y-3">
                {GRAPHIC_DESIGN.map((s, i) => (
                  <ServiceItem key={s.title} item={s} idx={i} />
                ))}
              </div>
              <Link
                to="/services"
                data-testid="graphic-design-explore-link"
                className="inline-flex mt-7 gv-btn-ghost text-sm py-2 px-4"
              >
                Explore all services <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
