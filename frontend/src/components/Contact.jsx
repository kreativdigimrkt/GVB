import { motion } from "framer-motion";
import { useState } from "react";
import {
  Mail,
  Phone,
  Facebook,
  Instagram,
  ArrowUpRight,
  Send,
  Check,
} from "lucide-react";
import { CONTACT } from "../lib/data";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // Compose mailto fallback (frontend-only static site)
    const subject = encodeURIComponent(
      `New project enquiry from ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`
    );
    window.location.href = `mailto:info@growvibedigitals.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-32 px-5 md:px-8 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <div className="gv-overline mb-4">Let&apos;s talk</div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Tell us about <span className="gv-gradient-text">your brand.</span>
          </h2>
          <p className="mt-6 text-zinc-400 leading-relaxed max-w-md">
            Send us a quick brief or just say hello. We typically reply within
            one business day across all timezones.
          </p>

          <div className="mt-10 space-y-7">
            <div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mb-3">
                Email
              </div>
              <div className="space-y-2">
                {CONTACT.emails.map((e) => (
                  <a
                    key={e}
                    href={`mailto:${e}`}
                    data-testid={`contact-email-${e}`}
                    className="flex items-center gap-3 group hover:text-white text-zinc-300"
                  >
                    <Mail className="w-4 h-4 text-purple-300" />
                    <span className="font-body">{e}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mb-3">
                Phone
              </div>
              <div className="space-y-2">
                {CONTACT.phones.map((p) => (
                  <a
                    key={p.number}
                    href={`tel:${p.number.replace(/\s+/g, "")}`}
                    data-testid={`contact-phone-${p.label.toLowerCase()}`}
                    className="flex items-center gap-3 group hover:text-white text-zinc-300"
                  >
                    <Phone className="w-4 h-4 text-blue-300" />
                    <span className="font-body">
                      {p.number}{" "}
                      <span className="text-zinc-500 text-sm">
                        ({p.label})
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mb-3">
                Follow
              </div>
              <div className="flex gap-3">
                <a
                  href={CONTACT.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-facebook-link"
                  className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={CONTACT.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-instagram-link"
                  className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={onSubmit}
          data-testid="contact-form"
          className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0c0c10] p-7 md:p-10 relative overflow-hidden"
        >
          <div className="absolute -top-32 -right-32 w-72 h-72 bg-purple-600/15 blur-3xl rounded-full pointer-events-none" />

          <div className="relative grid sm:grid-cols-2 gap-5">
            <Field
              label="Your name"
              testid="contact-input-name"
              value={form.name}
              onChange={handle("name")}
              required
              placeholder="Praveen Kumar"
            />
            <Field
              label="Email"
              testid="contact-input-email"
              type="email"
              value={form.email}
              onChange={handle("email")}
              required
              placeholder="you@brand.com"
            />
            <div className="sm:col-span-2">
              <Field
                label="Interested in"
                testid="contact-input-service"
                value={form.service}
                onChange={handle("service")}
                placeholder="e.g. Website + Social Media"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">
                Project brief
              </label>
              <textarea
                data-testid="contact-input-message"
                value={form.message}
                onChange={handle("message")}
                rows={5}
                required
                placeholder="Tell us a bit about your brand, goals, and timeline..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:border-purple-500/60 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>
          </div>

          <div className="relative mt-7 flex items-center gap-4 flex-wrap">
            <button
              type="submit"
              data-testid="contact-submit-button"
              className="gv-btn-primary"
            >
              {sent ? (
                <>
                  <Check className="w-4 h-4" /> Opening your mail app
                </>
              ) : (
                <>
                  Send brief <Send className="w-4 h-4" />
                </>
              )}
            </button>
            <span className="text-xs text-zinc-500">
              By submitting, you agree to be contacted about your enquiry.
            </span>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, testid, type = "text", ...props }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">
        {label}
      </label>
      <input
        type={type}
        data-testid={testid}
        {...props}
        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:border-purple-500/60 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
      />
    </div>
  );
}
