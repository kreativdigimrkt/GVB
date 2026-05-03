import { Facebook, Instagram, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND, CONTACT } from "../lib/data";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative pt-24 pb-10 px-5 md:px-8 border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 pb-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={BRAND.logo}
                alt="GrowVibe Digitals"
                className="w-12 h-12"
              />
              <span className="font-display text-xl font-bold">
                GrowVibe<span className="gv-gradient-text">.</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
              A freelancing studio for digital marketing and graphic design.
              We help brands grow with clarity, speed, and the right vibe.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-facebook-link"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-instagram-link"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CONTACT.emails[0]}`}
                data-testid="footer-mail-link"
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-widest text-zinc-500 mb-4">
              Navigate
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/#services" className="text-zinc-300 hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="/#work" className="text-zinc-300 hover:text-white">
                  Work
                </a>
              </li>
              <li>
                <a href="/#about" className="text-zinc-300 hover:text-white">
                  About
                </a>
              </li>
              <li>
                <Link to="/services" className="text-zinc-300 hover:text-white">
                  All services
                </Link>
              </li>
              <li>
                <a href="/#contact" className="text-zinc-300 hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-widest text-zinc-500 mb-4">
              Reach us
            </div>
            <ul className="space-y-2 text-sm">
              {CONTACT.emails.map((e) => (
                <li key={e}>
                  <a
                    href={`mailto:${e}`}
                    className="text-zinc-300 hover:text-white"
                  >
                    {e}
                  </a>
                </li>
              ))}
              {CONTACT.phones.map((p) => (
                <li key={p.number} className="text-zinc-400">
                  {p.number}{" "}
                  <span className="text-zinc-600">({p.label})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Massive wordmark */}
        <div className="relative -mb-2 select-none">
          <div className="font-display font-black tracking-tighter text-[14vw] leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white/[0.08] to-white/[0.01]">
            GrowVibe Digitals
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pt-6 border-t border-white/5 text-xs text-zinc-500">
          <span>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </span>
          <span>Made with vibe in India · Serving worldwide</span>
        </div>
      </div>
    </footer>
  );
}
