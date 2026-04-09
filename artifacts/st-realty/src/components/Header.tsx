import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import blackLogo from "@assets/Screenshot_2026-04-01_at_3.36.50_PM_1775083013354.png";

const navLinks = [
  { href: "/", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/kirk", label: "Kirk Schilling" },
  { href: "/team", label: "Meet the Team" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b border-white px-6 md:px-12 py-4 flex items-center justify-between">
        <Link href="/" className="cursor-pointer z-50 ml-2" data-testid="link-logo">
          <img
            src={blackLogo}
            alt="Schilling Logo"
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[11px] uppercase tracking-[0.2em] font-bold transition-opacity hover:opacity-100 text-black ${
                location === link.href ? "opacity-100" : "opacity-35"
              }`}
              data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden z-50 p-2 text-black hover:opacity-60 transition-opacity"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          data-testid="button-mobile-menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-white flex flex-col justify-end px-6 pb-16 pt-24"
            data-testid="mobile-menu"
          >
            <nav className="space-y-0">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="border-b border-black/10"
                >
                  <Link
                    href={link.href}
                    className="block py-8 text-black font-display text-4xl font-black uppercase tracking-tighter hover:opacity-40 transition-opacity"
                    data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.a
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              href="mailto:contact@strealty.com"
              className="mt-12 bg-black text-white px-8 py-5 uppercase tracking-[0.15em] text-xs font-bold text-center hover:bg-[#1C1C1E] transition-colors"
              data-testid="mobile-cta"
            >
              Get Your Home Evaluated
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
