import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

import heroCommercialImg from "@assets/fgnrtn_1775075144001.jpg";
import lobbyImg from "@assets/3e5rtyn5tgrne_1774987808831.jpg";
import officeImg from "@assets/35t6y356n_1774987808833.jpg";
import leasingImg from "@assets/office_1775075719702.webp";
import circularLogoImg from "@assets/Schilling-Logo-FNL-Black-Wave_(2)_1774987884759.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Commercial() {
  const [heroOpen, setHeroOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const [talkOpen, setTalkOpen] = useState(false);
  const talkRef = useRef<HTMLDivElement>(null);
  const [connectOpen, setConnectOpen] = useState(false);
  const connectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (heroRef.current && !heroRef.current.contains(e.target as Node)) {
        setHeroOpen(false);
      }
      if (talkRef.current && !talkRef.current.contains(e.target as Node)) {
        setTalkOpen(false);
      }
      if (connectRef.current && !connectRef.current.contains(e.target as Node)) {
        setConnectOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="relative flex flex-col justify-end overflow-hidden min-h-[120svh] md:min-h-0 md:h-screen" data-testid="section-commercial-hero">
        <div className="absolute inset-0">
          <img
            src={heroCommercialImg}
            alt="Commercial real estate"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
        </div>

        <div className="relative z-20 px-8 md:px-16 pb-12 md:pb-16 w-full max-w-7xl mx-auto">
          <motion.div
            className="max-w-2xl mb-8"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <p className="text-white/60 uppercase tracking-[0.3em] text-[10px] font-bold mb-4">
              Commercial Division
            </p>
            <h1 className="font-display text-white font-black uppercase leading-[0.92] text-[clamp(2.6rem,6.5vw,6.5rem)] tracking-tighter whitespace-pre-line mb-5">
              {"LIST YOUR PROPERTY.\nFIND YOUR SPOT.\nWE GOT YOU."}
            </h1>
            <p className="text-white/65 text-base max-w-sm leading-relaxed">
              50 years of commercial experience. Clarity and confidence on every deal.
            </p>
          </motion.div>

          <div ref={heroRef} className="relative inline-block" data-testid="commercial-cta-primary">
            <button
              onClick={() => setHeroOpen((o) => !o)}
              className="w-80 flex items-center justify-center gap-3 bg-white text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
            >
              Let's Connect <ArrowRight className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {heroOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 mt-3 w-80 bg-white text-black shadow-2xl p-6 text-left z-50"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-black/40 font-bold mb-3">Get In Touch</p>
                  <p className="text-sm text-black/70 leading-relaxed mb-4">
                    Text your name and what you need to:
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-12 pt-8 border-t border-white/20 grid grid-cols-3 gap-8"
          >
            {[
              { stat: "$240M+", label: "Total Transaction Volume" },
              { stat: "98.4%", label: "Of Asking Price Avg" },
              { stat: "47", label: "Days Avg on Market" },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-display text-white text-3xl font-black">{item.stat}</div>
                <div className="text-white/50 text-xs uppercase tracking-[0.15em] mt-1">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* POSITIONING — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-positioning">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p variants={fadeUp} className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">
              Unmatched Support
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,5vw,5rem)] text-black leading-none mb-12">
              WE ARE HERE FOR YOU
              <br />FROM START TO FINISH.
            </motion.h2>
            <motion.img
              variants={fadeUp}
              src={circularLogoImg}
              alt="Schilling Team"
              className="w-[90vw] md:w-[26rem] h-auto object-contain opacity-90"
            />
          </motion.div>
        </div>
      </section>

      {/* LEASING FOR LANDLORDS — FULL BLEED */}
      <section className="relative min-h-[85vh] flex flex-col justify-end overflow-hidden" data-testid="section-leasing">
        <div className="absolute inset-0">
          <img
            src={leasingImg}
            alt="Commercial office building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-16 pb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white/60 uppercase tracking-[0.25em] text-[11px] font-bold mb-6"
          >
            Property Owners
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black uppercase tracking-tighter text-white text-[clamp(3rem,9vw,8rem)] leading-none mb-8"
          >
            LEASING FOR<br />LANDLORDS
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-white/70 text-xl max-w-lg leading-relaxed"
          >
            We combine global exposure with local market control to position your assets ahead of the market. The result is stronger tenant retention, higher quality occupants, and measurable portfolio growth.
          </motion.p>
        </div>
      </section>

      {/* FOUR PILLARS — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-pillars">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <motion.p variants={fadeUp} className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">
              Technology that performs.
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,5vw,5rem)] text-black leading-none mb-8">
              EXPERTISE THAT DELIVERS.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-black/60 text-xl max-w-2xl leading-relaxed">
              We position your property to attract the right tenants, reduce vacancy, and maximize your return. Every decision is driven by real market insight and hands-on execution.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/8">
            {[
              {
                num: "01",
                title: "Asset Positioning",
                body: "We build a narrative around the opportunity — current performance, future potential, and the specific investor profile that makes the deal compelling.",
              },
              {
                num: "02",
                title: "Targeted Capital",
                body: "We actively source the right capital. Our network connects your asset directly with institutional buyers, private equity, and high-net-worth investors positioned to act.",
              },
              {
                num: "03",
                title: "Competitive Process",
                body: "A well-run competitive process does not happen by accident. We create genuine competition around your asset — structured to maximize leverage and drive the strongest possible closing price.",
              },
              {
                num: "04",
                title: "Aggressive Execution",
                body: "The difference between a good deal and a great one is in the fine print. We fight for every dollar and protect your position through to close.",
              },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="bg-white p-12 hover:bg-[#F5F5F7] transition-colors"
                data-testid={`commercial-pillar-${i}`}
              >
                <div className="text-black/15 font-display font-black text-6xl mb-6">{pillar.num}</div>
                <h3 className="font-display font-black uppercase text-2xl tracking-tight mb-4 text-black">{pillar.title}</h3>
                <p className="text-black/55 leading-relaxed">{pillar.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LEASING FOR TENANTS — FULL BLEED BANNER */}
      <section className="relative min-h-[85vh] flex flex-col justify-end overflow-hidden" data-testid="section-tenant-banner">
        <div className="absolute inset-0">
          <img
            src={officeImg}
            alt="Commercial interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-16 pb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white/60 uppercase tracking-[0.25em] text-[11px] font-bold mb-6"
          >
            Tenants
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black uppercase tracking-tighter text-white text-[clamp(3rem,9vw,8rem)] leading-none mb-8"
          >
            LEASING FOR<br />TENANTS
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-white/70 text-xl max-w-lg leading-relaxed"
          >
            Identify and secure the right space with complete cost clarity.
          </motion.p>
        </div>
      </section>

      {/* LEASING FOR TENANTS — CONTENT */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-tenant-content">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">How We Help Tenants</p>
              <h3 className="font-display font-black uppercase tracking-tighter text-[clamp(2rem,4vw,4rem)] text-black leading-none mb-8">
                THE RIGHT SPACE.<br />THE RIGHT TERMS.<br />NO SURPRISES.
              </h3>
              <p className="text-black/60 text-lg leading-relaxed">
                Finding space is only half the battle. We guide you through every stage — from identifying the right location and layout to negotiating lease terms that actually protect your business. You'll know exactly what you're committing to before you sign.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-0 divide-y divide-black/10"
            >
              {[
                {
                  num: "01",
                  title: "Space Identification",
                  body: "We search the full market — on and off listing — to surface spaces that fit your footprint, location requirements, and budget. No wasted tours.",
                },
                {
                  num: "02",
                  title: "Full Cost Analysis",
                  body: "Base rent is only part of the story. We break down CAM charges, TI allowances, escalations, and hidden costs so you make decisions with complete financial clarity.",
                },
                {
                  num: "03",
                  title: "Lease Negotiation",
                  body: "We negotiate hard on your behalf — rent abatement, tenant improvement dollars, renewal options, and exit clauses that give you flexibility as your business grows.",
                },
                {
                  num: "04",
                  title: "Execution & Close",
                  body: "From LOI to signed lease, we manage the timeline, coordinate with attorneys, and make sure nothing falls through. You stay focused on your business.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="py-8"
                >
                  <div className="flex items-start gap-6">
                    <span className="text-black/15 font-display font-black text-3xl leading-none mt-1">{item.num}</span>
                    <div>
                      <h4 className="font-display font-black uppercase text-xl tracking-tight mb-3 text-black">{item.title}</h4>
                      <p className="text-black/55 leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERIOR FULL-BLEED */}
      <section className="relative h-[65vh] overflow-hidden" data-testid="section-lobby">
        <img
          src={lobbyImg}
          alt="Luxury commercial interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-black uppercase tracking-tighter text-white text-[clamp(2rem,5vw,5rem)] leading-none mb-8"
          >
            YOUR ASSET DESERVES<br />MORE THAN STANDARD EXPOSURE.
          </motion.h2>
          <motion.div
            ref={talkRef}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative inline-block"
            data-testid="lobby-cta"
          >
            <button
              onClick={() => setTalkOpen((o) => !o)}
              className="w-80 flex items-center justify-center gap-3 bg-white text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
            >
              Let's Talk Today <ArrowRight className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {talkOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 mt-3 w-full bg-white text-black shadow-2xl p-6 text-left z-50"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-black/40 font-bold mb-3">Get In Touch</p>
                  <p className="text-sm text-black/70 leading-relaxed mb-4">
                    Text your name and property to:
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
          </motion.div>
        </div>
      </section>

      {/* ASSET TYPES — LIGHT GRAY */}
      <section className="bg-[#F5F5F7] py-32 px-6 md:px-16" data-testid="section-asset-types">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <motion.p variants={fadeUp} className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">
              Asset Classes
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2rem,4vw,4rem)] text-black leading-none">
              WE WORK ACROSS
              <br />EVERY CLASS OF ASSET.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-black/8">
            {[
              { label: "Office", sub: "Class A & B" },
              { label: "Retail", sub: "Single Tenant · NNN" },
              { label: "Industrial", sub: "Warehouse · Flex" },
              { label: "Mixed-Use", sub: "Development · Opportunity" },
              { label: "Multi-Family", sub: "5+ Units" },
              { label: "Land", sub: "Entitled · Raw" },
              { label: "Hospitality", sub: "Hotel · Resort" },
              { label: "Investment", sub: "Portfolio Sales" },
            ].map((type, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-[#F5F5F7] p-8 hover:bg-white transition-colors"
                data-testid={`asset-type-${i}`}
              >
                <h4 className="font-display text-xl font-black uppercase tracking-tight mb-2 text-black">{type.label}</h4>
                <p className="text-black/40 text-xs uppercase tracking-widest">{type.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-commercial-cta">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <p className="text-white/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
            Selling. Leasing. Finding Space.
          </p>
          <h2 className="font-display font-black uppercase tracking-tighter text-white text-[clamp(2.5rem,7vw,6rem)] leading-none mb-6">
            YOUR ASSET DESERVES<br />MORE THAN STANDARD.
          </h2>
          <p className="text-white/50 text-xl leading-relaxed max-w-xl mb-12">
            Whether you're listing a property, searching for office space, or need a warehouse — we've been doing this for 50 years. Let's talk.
          </p>
          <div ref={connectRef} className="relative inline-block" data-testid="commercial-final-cta">
            <button
              onClick={() => setConnectOpen((o) => !o)}
              className="w-80 flex items-center justify-center gap-3 bg-white text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
            >
              Let's Connect <ArrowRight className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {connectOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 mt-3 w-80 bg-white text-black shadow-2xl p-6 text-left z-50"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-black/40 font-bold mb-3">Get In Touch</p>
                  <p className="text-sm text-black/70 leading-relaxed mb-4">
                    Text your name and what you need to:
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
        </motion.div>
      </section>
    </main>
  );
}
