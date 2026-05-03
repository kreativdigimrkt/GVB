import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { HERO_BG, BRAND } from "../lib/data";

export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt=""
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-[#050505]" />
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-purple-600/30 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-blue-600/25 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md mb-7">
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              <span className="text-xs tracking-wider uppercase text-zinc-200">
                Freelance Studio · Worldwide
              </span>
            </div>

            <h1
              data-testid="hero-headline"
              className="font-display font-black tracking-tighter text-[44px] sm:text-6xl lg:text-[88px] leading-[0.95]"
            >
              We grow brands <br />
              with <span className="gv-gradient-text">vibe-driven</span>
              <br />
              digital craft.
            </h1>

            <p
              data-testid="hero-subtext"
              className="mt-7 text-zinc-300 text-lg max-w-2xl leading-relaxed"
            >
              {BRAND.name} is a freelancing studio building websites,
              campaigns and graphic systems that move metrics. From Hyderabad
              to New York — we ship work that brands wear with pride.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                data-testid="hero-primary-cta"
                className="gv-btn-primary"
              >
                Start a project <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#work"
                data-testid="hero-secondary-cta"
                className="gv-btn-ghost"
              >
                View our work
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-4 hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 gv-gradient-bg blur-3xl opacity-30 rounded-full" />
              <img
                src={BRAND.logo}
                alt="GrowVibe Digitals"
                className="relative w-full max-w-[360px] mx-auto drop-shadow-[0_0_60px_rgba(157,76,221,0.5)]"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-10"
          data-testid="hero-stats"
        >
          {[
            { k: "12+", v: "Services delivered" },
            { k: "4", v: "Continents served" },
            { k: "100%", v: "Custom design" },
            { k: "24/7", v: "Client support" },
          ].map((s, i) => (
            <div key={i}>
              <div className="font-display text-3xl md:text-4xl font-bold gv-gradient-text">
                {s.k}
              </div>
              <div className="text-sm text-zinc-400 mt-1">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
