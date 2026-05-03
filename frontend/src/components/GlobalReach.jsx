import { motion } from "framer-motion";
import { GLOBE_IMG, REGIONS } from "../lib/data";

export default function GlobalReach() {
  return (
    <section
      data-testid="global-reach-section"
      className="relative py-24 md:py-32 px-5 md:px-8 overflow-hidden"
    >
      {/* Massive background type */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="font-display font-black text-[28vw] leading-none tracking-tighter text-white/[0.03] whitespace-nowrap">
          WORLDWIDE
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:col-span-6 relative"
        >
          <div className="absolute inset-0 gv-gradient-bg blur-3xl opacity-20 rounded-full" />
          <img
            src={GLOBE_IMG}
            alt="Global reach"
            className="relative rounded-3xl w-full max-w-[520px] mx-auto"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6"
        >
          <div className="gv-overline mb-4">Global reach</div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Built in India.
            <br />
            <span className="gv-gradient-text">Trusted everywhere.</span>
          </h2>
          <p className="mt-6 text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed">
            We&apos;ve shipped work for clients across the United States,
            Australia, and New Zealand — and we&apos;re ready for your timezone
            next.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {REGIONS.map((r, i) => (
              <motion.div
                key={r.code}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-4 hover:border-purple-500/40 transition-colors"
                data-testid={`region-${r.code.toLowerCase()}`}
              >
                <div className="font-display text-xl font-bold gv-gradient-text">
                  {r.code}
                </div>
                <div className="text-xs text-zinc-400 mt-1">{r.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
