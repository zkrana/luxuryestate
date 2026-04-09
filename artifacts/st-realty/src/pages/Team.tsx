import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import aerialTeamImg from "@assets/3r54tyb356y3b_1774987808832.jpg";
import stewartFisherImg from "@assets/ChatGPT_Image_Apr_2,_2026,_04_25_45_PM_1775172408248.png";
import kirkPortraitImg from "@assets/q4frc1crv_1775084556641.png";
import claudiuIlieImg from "@assets/wrtyb345b3_1775172509709.png";
import burnettFacerImg from "@assets/3rtvg43tb_1775172580681.png";
import jackFlemingImg from "@assets/ChatGPT_Image_Mar_27,_2026,_02_42_37_PM_1775172640721.png";
import caseyMitchellImg from "@assets/ChatGPT_Image_Mar_27,_2026,_02_40_27_PM_1775172661277.png";
import tonyVerhagennImg from "@assets/ChatGPT_Image_Mar_27,_2026,_02_41_32_PM_1775172797449.png";
import dominiEckfeldtImg from "@assets/ChatGPT_Image_Mar_27,_2026,_02_50_52_PM_1775172843419.png";
import daniellePetersonImg from "@assets/ChatGPT_Image_Apr_2,_2026,_04_38_43_PM_1775173131958.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const teamMembers = [
  {
    name: "Kirk Schilling",
    role: "Founder & Principal",
    portrait: kirkPortraitImg,
    imgPosition: "50% top",
    imgScale: 1.2,
    imgOrigin: "50% top",
    slug: "/kirk",
  },
  {
    name: "Stewart Fisher",
    role: "Vice President",
    portrait: stewartFisherImg,
    imgPosition: "50% top",
    imgScale: 1.1,
    imgOrigin: "50% 12%",
    slug: "/team/stewart",
  },
  {
    name: "Burnett Facer",
    role: "VP Commercial",
    portrait: burnettFacerImg,
    imgPosition: "50% top",
    imgScale: 1.1,
    imgOrigin: "50% 8%",
    slug: "/team/burnett",
  },
  {
    name: "Claudiu Ilie",
    role: "VP Development",
    portrait: claudiuIlieImg,
    slug: "/team/claudiu",
    imgPosition: "50% top",
    imgScale: 1.15,
    imgOrigin: "50% 6%",
  },
  {
    name: "Jack Fleming",
    slug: "/team/jack",
    role: "Sales Agent",
    portrait: jackFlemingImg,
    imgPosition: "50% top",
    imgScale: 1.35,
    imgOrigin: "50% 8%",
  },
  {
    name: "Casey Mitchell",
    role: "Sales Agent",
    portrait: caseyMitchellImg,
    imgPosition: "50% top",
    imgScale: 1.0,
    imgOrigin: "50% 20%",
    slug: "/team/casey",
  },
  {
    name: "Tony Verhagen",
    role: "Sales Agent",
    portrait: tonyVerhagennImg,
    imgPosition: "50% top",
    imgScale: 1.0,
    slug: "/team/tony",
    imgOrigin: "50% 8%",
  },
  {
    name: "Domini Eckfeldt",
    slug: "/team/domini",
    role: "Sales Agent",
    portrait: dominiEckfeldtImg,
    imgPosition: "50% top",
    imgScale: 1.0,
    imgOrigin: "50% 8%",
  },
  {
    name: "Danielle Peterson",
    slug: "/team/danielle",
    role: "Office Manager",
    portrait: daniellePetersonImg,
    imgPosition: "50% top",
    imgScale: 1.0,
    imgOrigin: "50% 10%",
  },
];

const specialties = [
  { label: "Luxury Residential", detail: "We specialize in coastal estates, single-family homes, and oceanfront properties. Strategic pricing, high-impact marketing, and expert negotiation to maximize your result." },
  { label: "Commercial", detail: "From office and retail to industrial and mixed-use, we know how to position commercial assets. Our investor network ensures your property reaches the right buyers fast." },
  { label: "Trust & Probate Sales", detail: "We manage the process so you don't have to. Accurate pricing, court-ready documentation, and consistent updates every step of the way." },
  { label: "Land & Development", detail: "Raw land, entitled lots, and development-ready parcels require a different approach. We connect sellers with the right developers and investors at the right time." },
  { label: "Pre-Market", detail: "Not every property needs to hit the open market. We leverage our network to create off-market opportunities — often resulting in faster sales and stronger pricing." },
  { label: "Relocation", detail: "Whether you're moving out of the area or bringing someone in, we handle every detail. The same precision and follow-through on every relocation transaction." },
];

const initials = ["KS", "SF", "BF", "CI", "JF", "CM", "TV", "DE", "DP"];

export default function Team() {
  const [evalOpen, setEvalOpen] = useState(false);
  const [evalOpenBottom, setEvalOpenBottom] = useState(false);
  const evalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (evalRef.current && !evalRef.current.contains(e.target as Node)) {
        setEvalOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <main>
      {/* HERO — with aerial photo */}
      <section
        className="relative flex flex-col justify-end overflow-hidden min-h-[120svh] md:min-h-0 md:h-screen"
        data-testid="section-team-hero"
      >
        <div className="absolute inset-0">
          <img
            src={aerialTeamImg}
            alt="Coastal community aerial"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 z-10" />
        </div>

        <div className="relative z-20 px-8 md:px-16 pb-[15vh] md:pb-[18vh] w-full max-w-7xl mx-auto">
          <motion.div
            className="max-w-2xl mb-8"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <p className="text-white/60 uppercase tracking-[0.3em] text-[10px] font-bold mb-4">
              The Schilling Team
            </p>
            <h1 className="font-display text-white font-black uppercase leading-[0.92] text-[clamp(2.6rem,6.5vw,6.5rem)] tracking-tighter mb-5">
              MEET THE<br />TEAM.
            </h1>
            <p className="text-white/65 text-base max-w-sm leading-relaxed">
              Every part of your sale is handled by a specialist. We do not rely on
              generalists — we rely on targeted expertise to push the outcome.
            </p>
          </motion.div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8 items-stretch">
            <div ref={evalRef} className="relative flex flex-col w-full sm:w-auto">
              <button
                onClick={() => setEvalOpen((o) => !o)}
                className="flex-1 w-full sm:w-80 flex items-center justify-center gap-3 bg-white text-black px-8 py-4 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
                data-testid="team-hero-eval-cta"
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
              data-testid="team-hero-commercial-cta"
            >
              View Commercial
            </Link>
          </div>
        </div>
      </section>

      {/* TEAM GRID — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-team-grid">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <motion.p variants={fadeUp} className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-4">
              The People
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2rem,5vw,4.5rem)] text-black leading-none">
              BUILT TO WIN<br />FOR SELLERS.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="group"
                data-testid={`team-member-${i}`}
              >
                {member.slug ? (
                  <Link href={member.slug}>
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F7] mb-5 cursor-pointer">
                      {member.portrait ? (
                        <img
                          src={member.portrait}
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          style={{
                            objectPosition: member.imgPosition ?? "50% top",
                            transform: `scale(${member.imgScale ?? 1})`,
                            transformOrigin: member.imgOrigin ?? "50% top",
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#1C1C1E]">
                          <p className="font-display text-[8rem] font-black leading-none tracking-tighter text-white/10 select-none">
                            {initials[i]}
                          </p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>
                    <h3 className="font-display font-black uppercase text-xl tracking-tight text-black mb-1 group-hover:opacity-60 transition-opacity">{member.name}</h3>
                  </Link>
                ) : (
                  <>
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F7] mb-5">
                      {member.portrait ? (
                        <img
                          src={member.portrait}
                          alt={member.name}
                          className="w-full h-full object-cover"
                          style={{
                            objectPosition: member.imgPosition ?? "50% top",
                            transform: `scale(${member.imgScale ?? 1})`,
                            transformOrigin: member.imgOrigin ?? "50% top",
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#1C1C1E]">
                          <p className="font-display text-[8rem] font-black leading-none tracking-tighter text-white/10 select-none">
                            {initials[i]}
                          </p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>
                    <h3 className="font-display font-black uppercase text-xl tracking-tight text-black mb-1">{member.name}</h3>
                  </>
                )}
                <p className="text-black/40 text-xs uppercase tracking-[0.15em] font-bold">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW YOU MAXIMIZE — LIGHT GRAY */}
      <section className="bg-[#F5F5F7] py-32 px-6 md:px-16" data-testid="section-why-team">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <h2 className="font-display font-black uppercase tracking-tighter text-[clamp(2rem,4vw,4rem)] text-black leading-none mb-10">
              THIS IS YOUR TEAM.
            </h2>
            <div className="space-y-5 text-black/60 text-lg leading-relaxed">
              <p>We go to work for you immediately.</p>
              <p>More exposure. More competition. Higher price.</p>
              <p>We handle everything and push every step until your home is sold at the highest possible number.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SPECIALTIES — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-specialties">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <motion.p variants={fadeUp} className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">
              Coverage
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,5vw,5rem)] text-black leading-none">
              EVERY MARKET.
              <br />EVERY ASSET CLASS.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/8">
            {specialties.map((spec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-white p-10 hover:bg-[#F5F5F7] transition-colors"
                data-testid={`specialty-${i}`}
              >
                <h3 className="font-display text-xl font-black uppercase tracking-tight mb-3 text-black">{spec.label}</h3>
                <p className="text-black/45 text-sm">{spec.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-team-cta">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <p className="text-white/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
            Hire the Whole Team
          </p>
          <h2 className="font-display font-black uppercase tracking-tighter text-white text-[clamp(2.5rem,7vw,6rem)] leading-none mb-8">
            EVERY PART OF<br />YOUR SALE, COVERED.
          </h2>
          <div className="relative inline-block">
            <button
              onClick={() => setEvalOpenBottom((o) => !o)}
              className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
              data-testid="team-cta"
            >
              Get Your Free Home Valuation <ArrowRight className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {evalOpenBottom && (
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
                  <p className="text-[11px] text-black/40 mb-5">Tap to text on mobile</p>
                  <div className="border-t border-black/10 pt-5">
                    <a
                      href="tel:9492959498"
                      className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] font-bold text-black hover:opacity-60 transition-opacity"
                    >
                      Or Give Us a Call Now <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
