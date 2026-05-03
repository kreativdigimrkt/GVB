import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CLIENTS } from "../lib/data";

export default function CaseStudies() {
  return (
    <section
      id="work"
      data-testid="work-section"
      className="relative py-24 md:py-32 px-5 md:px-8 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="gv-overline mb-4">Selected work</div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              Brands we&apos;ve <span className="gv-gradient-text">moved.</span>
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md">
            From restaurants to recruitment platforms — every engagement is a
            partnership, not a project. Here&apos;s a snapshot.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {CLIENTS.map((c, i) => (
            <motion.article
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c10]"
              data-testid={`client-card-${c.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${c.accent} opacity-70 mix-blend-overlay`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/30 to-transparent" />
              </div>

              <div className="p-7 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-display text-2xl md:text-3xl font-bold">
                    {c.name}
                  </h3>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.services.map((s) => (
                    <span
                      key={s}
                      className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
