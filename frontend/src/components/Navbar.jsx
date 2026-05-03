import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND } from "../lib/data";

const NAV_LINKS = [
  { label: "Services", href: "/#services", testid: "nav-services-link" },
  { label: "Work", href: "/#work", testid: "nav-work-link" },
  { label: "About", href: "/#about", testid: "nav-about-link" },
  { label: "Services Detail", href: "/services", testid: "nav-services-detail-link" },
  { label: "Contact", href: "/#contact", testid: "nav-contact-link" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link
          to="/"
          data-testid="nav-logo-link"
          className="flex items-center gap-3 group"
        >
          <img
            src={BRAND.logo}
            alt="GrowVibe Digitals"
            className="w-10 h-10 md:w-11 md:h-11 object-contain"
          />
          <span className="font-display text-base md:text-lg font-bold tracking-tight hidden sm:block">
            GrowVibe<span className="gv-gradient-text">.</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={l.testid}
              className="text-sm text-zinc-300 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/#contact"
            data-testid="nav-cta-button"
            className="hidden md:inline-flex gv-btn-primary text-sm py-2.5 px-5"
          >
            Start Project <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            onClick={() => setOpen(!open)}
            data-testid="nav-mobile-toggle"
            className="lg:hidden text-white p-2"
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/5"
        >
          <div className="px-5 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`mobile-${l.testid}`}
                className="text-zinc-200 hover:text-white py-2 border-b border-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/#contact"
              data-testid="mobile-nav-cta"
              className="gv-btn-primary justify-center mt-2"
            >
              Start Project <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
