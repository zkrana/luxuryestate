import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

import staircaseImg from "@assets/22222_1775000644165.jpg";
import livingRoomImg from "@assets/Screenshot_2026-03-24_at_2.53.15_PM_1775069741435.png";
import poolSunsetImg from "@assets/4070pool_1775070161526.JPG";
import darkLivingImg from "@assets/3r54tyb356y3b_1775000723449.jpg";

import bedroomImg from "@assets/2_1774987808830.jpg";
import kitchenLightImg from "@assets/35ty35r6tn5__1774987808834.jpg";
import kitchenDarkImg from "@assets/56yhj_65yu56.__1774987808835.jpg";
import sunsetHouseImg from "@assets/77_1774987808835.jpg";
import whitehallImg from "@assets/nourhan-sabek-YPwbG0e5dJk-unsplash_1775066205592.jpg";
import calleIsabellaImg from "@assets/ChatGPT_Image_Apr_1,_2026,_11_20_09_AM_1775067622778.png";
import callePolvorosaImg from "@assets/19-web-or-mls-5748_Calle_Polvorosa_DAY_(19)_1775066974130.jpg";
import exteriorImg from "@assets/florian-schmidinger-b_79nOqf95I-unsplash_1775069445560.jpg";
import interior2Img from "@assets/77_1775073082181.jpg";
import whiteLogoImg from "@assets/Schilling-Logo-FNL-White-Wave_(1)_1775073174665.png";
import blackLogoImg from "@assets/Schilling-Logo-FNL-Black-Wave_(2)_1774987884759.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const listings = [
  {
    img: calleIsabellaImg,
    address: "4070 Calle Isabella",
    city: "San Clemente, CA",
    price: "$14,000,000 — Highest Priced Sale In SC",
    beds: 7,
    baths: 7,
    sqft: "15,000",
    status: "Represented Seller",
  },
  {
    img: whitehallImg,
    address: "50 Whitehall",
    city: "Newport Beach, CA",
    price: "$4,000,000 — Highest Comp Against Bonita",
    beds: 4,
    baths: 4,
    sqft: "3,000",
    status: "Represented Buyer",
  },
  {
    img: callePolvorosaImg,
    address: "5748 Calle Polvorosa",
    city: "San Clemente, CA",
    price: "$1,700,000 — $250K Over Model Match Comps",
    beds: 4,
    baths: 3,
    sqft: "2,200",
    status: "Represented Seller",
  },
];

const slides = [
  {
    img: staircaseImg,
    headline: "YOUR HOME HAS A CEILING.\nOUR JOB IS TO\nPUSH THROUGH IT.",
    sub: "Sell your property for more with ST Proprietary Marketing.",
  },
  {
    img: livingRoomImg,
    headline: "SOLD IN 12 DAYS\n$150K OVER\nASKING.",
    sub: "We don't wait for buyers. We create them.",
  },
  {
    img: poolSunsetImg,
    headline: "HIGHEST\nPRICED SALE IN\nSOUTH OC.",
    sub: "Your home should be positioned at this level.",
  },
  {
    img: darkLivingImg,
    headline: "HIGHEST\nPRICED SALE PER\nSQUARE FOOT.",
    sub: "Your home could be next.",
  },
];

const carouselSlides = [slides[1], slides[2], slides[3]];

export default function Home() {
  // Carousel state — for the rotating section below the approach
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [ctaOpen, setCtaOpen] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [evalOpen, setEvalOpen] = useState(false);
  const evalRef = useRef<HTMLDivElement>(null);
  const [evalOpen2, setEvalOpen2] = useState(false);
  const evalRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ctaRef.current && !ctaRef.current.contains(e.target as Node)) {
        setCtaOpen(false);
      }
      if (evalRef.current && !evalRef.current.contains(e.target as Node)) {
        setEvalOpen(false);
      }
      if (evalRef2.current && !evalRef2.current.contains(e.target as Node)) {
        setEvalOpen2(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  const [carouselTextIdx, setCarouselTextIdx] = useState(0);
  const [carouselTextVisible, setCarouselTextVisible] = useState(true);
  const [carouselDir, setCarouselDir] = useState(1);

  useEffect(() => {
    setCarouselTextVisible(false);
    const swap = setTimeout(() => setCarouselTextIdx(carouselIdx), 320);
    const show = setTimeout(() => setCarouselTextVisible(true), 520);
    return () => { clearTimeout(swap); clearTimeout(show); };
  }, [carouselIdx]);

  const goToCarousel = (i: number) => {
    setCarouselDir(i > carouselIdx ? 1 : -1);
    setCarouselIdx(i);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselDir(1);
      setCarouselIdx((prev) => (prev + 1) % carouselSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* HERO — STATIC */}
      <section
        className="relative flex flex-col justify-end overflow-hidden
                   min-h-[120svh] md:min-h-0 md:h-screen"
        data-testid="section-hero"
      >
        {/* Static background image */}
        <div className="absolute inset-0">
          <img
            src={slides[0].img}
            alt="Luxury real estate"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 z-10" />

        {/* Bottom-anchored content */}
        <div className="relative z-20 px-8 md:px-16 pb-12 md:pb-16 w-full max-w-7xl mx-auto">
          <motion.div
            className="max-w-2xl mb-8"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <p className="text-white/60 uppercase tracking-[0.3em] text-[10px] font-bold mb-4">
              Southern California Real Estate
            </p>
            <h1 className="font-display text-white font-black uppercase leading-[0.92] text-[clamp(2.6rem,6.5vw,6.5rem)] tracking-tighter whitespace-pre-line mb-5">
              {slides[0].headline}
            </h1>
            <p className="text-white/65 text-base max-w-sm leading-relaxed">
              {slides[0].sub}
            </p>
          </motion.div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8 items-stretch">
            <div ref={evalRef} className="relative flex flex-col w-full sm:w-auto">
              <button
                onClick={() => setEvalOpen((o) => !o)}
                className="flex-1 w-full sm:w-80 flex items-center justify-center gap-3 bg-white text-black px-8 py-4 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
                data-testid="hero-primary-cta"
              >
                Get Your Home Evaluated <ArrowRight className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {evalOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-3 w-full bg-white text-black shadow-2xl p-6 text-left z-50"
                  >
                    <p className="text-[11px] uppercase tracking-[0.2em] text-black/40 font-bold mb-3">Free Evaluation</p>
                    <p className="text-sm text-black/70 leading-relaxed mb-4">
                      Text <span className="font-bold">'Free Eval'</span> and your address to:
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
            <Link
              href="/commercial"
              className="w-full sm:w-auto flex items-center justify-center gap-3 border border-white/70 text-white px-8 py-4 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-white/10 transition-colors"
              data-testid="hero-secondary-cta"
            >
              View Commercial
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-8 pt-5 border-t border-white/15">
            {[
              { stat: "$500M+", label: "Sales Volume" },
              { stat: "97.8%", label: "List-to-Sale Ratio" },
              { stat: "18", label: "Days Avg on Market" },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-display text-white text-2xl md:text-3xl font-black">{item.stat}</div>
                <div className="text-white/45 text-[10px] uppercase tracking-[0.15em] mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE APPROACH — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-approach">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.p
              variants={fadeUp}
              className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6"
            >
              Schilling Team Proprietary Marketing Reaches Buyers Others Cannot
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,6vw,5rem)] text-black leading-none mb-16"
            >
              SELL YOUR HOME
              <br />
              FOR MORE.
            </motion.h2>
            <motion.div variants={fadeUp} className="flex justify-center">
              <img
                src={blackLogoImg}
                alt="Schilling Team"
                className="w-[90vw] md:w-[26rem] h-auto object-contain opacity-90"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ROTATING PROOF CAROUSEL */}
      <section
        className="relative h-[90vh] flex flex-col justify-end overflow-hidden"
        data-testid="section-carousel"
      >
        {/* Sliding background */}
        <AnimatePresence initial={false} custom={carouselDir}>
          <motion.div
            key={carouselIdx}
            className="absolute inset-0"
            custom={carouselDir}
            variants={{
              enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 1 }),
              center: { x: "0%", opacity: 1 },
              exit: (dir: number) => ({ x: dir > 0 ? "-8%" : "8%", opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 1.05, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <img
              src={carouselSlides[carouselIdx].img}
              alt={`Slide ${carouselIdx + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 z-10" />

        <div className="relative z-20 px-8 md:px-16 pb-12 md:pb-16 w-full max-w-7xl mx-auto">
          {/* Animated text */}
          <motion.div
            className="max-w-2xl mb-8"
            animate={{ opacity: carouselTextVisible ? 1 : 0, x: carouselTextVisible ? 0 : -24 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2
              key={carouselTextIdx + "-h"}
              initial={{ x: -32, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="font-display text-white font-black uppercase leading-[0.92] text-[clamp(2.6rem,6.5vw,6.5rem)] tracking-tighter whitespace-pre-line mb-5"
            >
              {carouselSlides[carouselTextIdx].headline}
            </motion.h2>
            <motion.p
              key={carouselTextIdx + "-p"}
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              className="text-white/65 text-base max-w-sm leading-relaxed"
            >
              {carouselSlides[carouselTextIdx].sub}
            </motion.p>
          </motion.div>

          {/* Progress bars */}
          <div className="flex gap-1 mb-6">
            {carouselSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => goToCarousel(i)}
                className="relative flex-1 h-[2px] bg-white/25 overflow-hidden"
                aria-label={`Go to slide ${i + 1}`}
              >
                {carouselIdx === i && (
                  <motion.div
                    key={carouselIdx}
                    className="absolute inset-y-0 left-0 bg-white"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 6, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 01–04 APPROACH GRID */}
      <section className="bg-white py-24 px-6 md:px-16" data-testid="section-approach-grid">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/8">
            {[
              {
                num: "01",
                title: "Maximum Exposure",
                body: "Professional photography, cinematic video, and targeted digital campaigns that reach qualified buyers — nationally and internationally.",
              },
              {
                num: "02",
                title: "Strategic Pricing",
                body: "Hyper-local market intelligence combined with years of negotiation expertise to price your property for maximum return, not just a quick sale.",
              },
              {
                num: "03",
                title: "White Glove Service",
                body: "Concierge-level coordination from pre-market prep to closing. You're never left wondering what's happening with your largest asset.",
              },
              {
                num: "04",
                title: "Relentless Follow-Through",
                body: "We don't rest until your sale is closed. Every lead is pursued. Every showing is followed up. Every offer is maximized.",
              },
            ].map((item) => (
              <motion.div
                key={item.num}
                variants={fadeUp}
                whileInView="visible"
                initial="hidden"
                viewport={{ once: true }}
                className="bg-white p-12 hover:bg-[#F5F5F7] transition-colors"
              >
                <div className="text-black/15 font-display font-black text-6xl mb-6">{item.num}</div>
                <h3 className="font-display font-black uppercase text-2xl tracking-tight mb-4 text-black">{item.title}</h3>
                <p className="text-black/55 leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED LISTINGS — LIGHT GRAY */}
      <section className="bg-[#F5F5F7] py-32 px-6 md:px-16" data-testid="section-listings">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <div>
              <motion.p variants={fadeUp} className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-4">
                If You're Going To Sell
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,6vw,5rem)] text-black leading-none">
                DO IT AT THE<br />HIGHEST LEVEL.
              </motion.h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {listings.map((listing, i) => (
              <motion.article
                key={listing.address}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group"
                data-testid={`listing-card-${i}`}
              >
                <div className="overflow-hidden aspect-[4/3] bg-black/5 mb-5">
                  <img
                    src={listing.img}
                    alt={listing.address}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-black text-lg uppercase tracking-tight text-black">
                    {listing.address}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-white bg-black px-2 py-1 font-bold whitespace-nowrap ml-2">
                    {listing.status}
                  </span>
                </div>
                <p className="text-black/50 text-sm mb-3">{listing.city}</p>
                <p className="font-display font-black text-2xl text-black mb-3">{listing.price}</p>
                <p className="text-black/40 text-xs uppercase tracking-[0.1em]">
                  {listing.beds} Bed · {listing.baths} Bath · {listing.sqft} SF
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FULL-BLEED EXTERIOR PHOTO */}
      <section className="relative h-[70vh] overflow-hidden" data-testid="section-exterior">
        <img
          src={exteriorImg}
          alt="Luxury coastal property"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-black uppercase tracking-tighter text-white text-[clamp(2.5rem,6vw,6rem)] leading-none mb-8"
          >
            YOUR HOME DESERVES<br />THE BEST.
          </motion.h2>
          <motion.div
            ref={evalRef2}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative"
            data-testid="cta-aerial"
          >
            <button
              onClick={() => setEvalOpen2((o) => !o)}
              className="w-80 flex items-center justify-center gap-3 bg-white text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
            >
              Get Your Home Evaluated <ArrowRight className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {evalOpen2 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 mt-3 w-80 bg-white text-black shadow-2xl p-6 text-left z-50"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-black/40 font-bold mb-3">Free Evaluation</p>
                  <p className="text-sm text-black/70 leading-relaxed mb-4">
                    Text <span className="font-bold">'Free Eval'</span> and your address to:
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

      {/* BEDROOM EDITORIAL — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-editorial">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">
              Set Your Home Apart
            </p>
            <h2 className="font-display font-black uppercase tracking-tighter text-[clamp(2rem,5vw,4rem)] text-black leading-none mb-8">
              DON'T SETTLE<br />FOR STANDARD.
            </h2>
            <p className="text-black/60 text-lg leading-relaxed mb-10">
              Sellers who didn't list with the Schilling Team Proprietary Marketing system left an average of $200,000 on the table last year. The gap between a standard sale and a fully executed one is real. We take on a limited number of homes to ensure each one is pushed to its full potential. Reach out to see if your home qualifies.
            </p>
            <Link
              href="/kirk"
              className="inline-flex items-center gap-2 text-black font-bold uppercase tracking-[0.15em] text-[11px] underline underline-offset-4 hover:opacity-50 transition-opacity"
              data-testid="link-meet-kirk"
            >
              Meet Kirk <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <img
              src={bedroomImg}
              alt="Luxury ocean view master suite"
              className="w-full aspect-[4/5] object-cover"
            />
          </motion.div>
        </div>
      </section>


      {/* INTERIOR PHOTO FULL-BLEED */}
      <section className="relative h-[60vh] overflow-hidden" data-testid="section-interior-fullbleed">
        <img
          src={interior2Img}
          alt="Luxury interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.img
            src={whiteLogoImg}
            alt="Schilling Team"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-96 md:w-[32rem] opacity-80 select-none"
          />
        </div>
      </section>

      {/* FINAL CTA — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-final-cta">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <p className="text-white/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
            Ready to Sell?
          </p>
          <h2 className="font-display font-black uppercase tracking-tighter text-white text-[clamp(2.5rem,7vw,6rem)] leading-none mb-8">
            THE GOAL IS TO<br />PUSH THE OUTCOME.
          </h2>
          <p className="text-white/50 text-xl leading-relaxed max-w-lg mb-12">
            If you are serious about selling for the highest possible price,
            this is the conversation to have first.
          </p>
          <div ref={ctaRef} className="inline-block relative">
            <button
              onClick={() => setCtaOpen((o) => !o)}
              className="w-80 flex items-center justify-center gap-3 bg-white text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
              data-testid="final-cta"
            >
              Start The Process <ArrowRight className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {ctaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 mt-3 w-80 bg-white text-black shadow-2xl p-6 text-left z-50"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-black/40 font-bold mb-3">Get In Touch</p>
                  <p className="text-sm text-black/70 leading-relaxed mb-4">
                    Text your name and address to:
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
