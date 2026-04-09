import { useRef, useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import blackLogo from "@assets/Schilling-Logo-FNL-Simple-White_1775081898833.png";

export function Footer() {
  const [evalOpen, setEvalOpen] = useState(false);
  const evalRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();
  const isCommercial = location === "/commercial";

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (evalRef.current && !evalRef.current.contains(e.target as Node)) {
        setEvalOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <footer className="bg-black text-white py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <img
            src={blackLogo}
            alt="Schilling Logo"
            className="h-12 w-auto object-contain mb-8 invert"
          />
          <p className="text-white/50 max-w-sm text-lg mb-8 leading-relaxed">
            {isCommercial
              ? "50 years of commercial real estate experience. We represent landlords, tenants, buyers, and sellers — and we close."
              : "The Schilling Team is a seller obsession engine. Pushing home sale prices past what the market thought possible."}
          </p>
          <div ref={evalRef} className="relative inline-block">
            <button
              onClick={() => setEvalOpen((o) => !o)}
              className="w-80 flex items-center justify-center gap-3 bg-white text-black px-8 py-4 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
              data-testid="link-email"
            >
              {isCommercial ? "Discuss Your Commercial Need" : "Get Your Home Evaluated"} <ArrowRight className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {evalOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 bottom-full mb-3 w-80 bg-white text-black shadow-2xl p-6 text-left z-50"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-black/40 font-bold mb-3">
                    {isCommercial ? "Get In Touch" : "Free Evaluation"}
                  </p>
                  <p className="text-sm text-black/70 leading-relaxed mb-4">
                    {isCommercial
                      ? "Text your name and property to:"
                      : <>Text <span className="font-bold">'Free Eval'</span> and your address to:</>}
                  </p>
                  <a
                    href="sms:9492959498"
                    className="block font-display font-black text-2xl tracking-tight text-black hover:opacity-60 transition-opacity mb-1"
                  >
                    949-295-9498
                  </a>
                  <p className="text-xs text-black/40 mb-5">Tap to text on mobile</p>
                  <div className="w-full h-px bg-black/10 mb-5" />
                  <a
                    href="tel:9492959498"
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] font-bold text-black hover:opacity-60 transition-opacity"
                  >
                    Or give us a call now <ArrowRight className="w-3 h-3" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 md:justify-items-end">
          <div className="flex flex-col gap-3">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-white/30 font-bold mb-4">Division</h4>
            <Link href="/" className="text-white/60 hover:text-white transition-colors uppercase text-xs tracking-[0.1em] font-bold" data-testid="footer-link-res">Residential</Link>
            <Link href="/commercial" className="text-white/60 hover:text-white transition-colors uppercase text-xs tracking-[0.1em] font-bold" data-testid="footer-link-com">Commercial</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-white/30 font-bold mb-4">Company</h4>
            <Link href="/kirk" className="text-white/60 hover:text-white transition-colors uppercase text-xs tracking-[0.1em] font-bold" data-testid="footer-link-kirk">Kirk Schilling</Link>
            <Link href="/team" className="text-white/60 hover:text-white transition-colors uppercase text-xs tracking-[0.1em] font-bold" data-testid="footer-link-team">Meet the Team</Link>
            <Link href="/cool-info" className="text-white/60 hover:text-white transition-colors uppercase text-xs tracking-[0.1em] font-bold" data-testid="footer-link-cool-info">Cool Info</Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-[10px] text-white/25 uppercase tracking-[0.2em]">
        <p className="mb-3">Rise Realty DRE 01957687</p>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <p>&copy; {new Date().getFullYear()} Schilling Team. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-2 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <p>Seller Obsessed.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
