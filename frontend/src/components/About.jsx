import { motion } from "framer-motion";
import { Zap, HeartHandshake, Rocket, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    icon: Zap,
    title: "Speed without sacrifice",
    desc: "We move fast on visuals and copy — but never ship something that doesn't carry the brand.",
  },
  {
    icon: HeartHandshake,
    title: "Owner-led service",
    desc: "Work directly with the team building your campaigns. No middle layers, no surprises.",
  },
  {
    icon: Rocket,
    title: "Outcome obsessed",
    desc: "Reach, leads, footfall, sales — every deliverable is tied to a measurable business goal.",
  },
  {
    icon: ShieldCheck,
    title: "Honest pricing",
    desc: "Transparent scope, clear timelines, predictable invoices. No fluff, no fine print.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32 px-5 md:px-8 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <div className="gv-overline mb-4">Why GrowVibe</div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            A studio that ships{" "}
            <span className="gv-gradient-text">with you.</span>
          </h2>
          <p className="mt-6 text-zinc-400 text-base md:text-lg leading-relaxed">
            GrowVibe Digitals is a freelancing collective of marketers and
            designers — committed to a small, focused client roster so every
            brand we touch gets the senior attention it deserves.
          </p>
        </motion.div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="gv-card p-7"
                data-testid={`pillar-${i}`}
              >
                <div className="w-12 h-12 rounded-xl gv-gradient-bg flex items-center justify-center mb-5 gv-glow">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
