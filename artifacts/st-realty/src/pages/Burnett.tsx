import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import burnettPortraitImg from "@assets/3rtvg43tb_1775172580681.png";
import standardBannerImg from "@assets/ppp_1775262613244.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Burnett() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-burnett-hero">
        <div className="absolute inset-0">
          <img
            src={burnettPortraitImg}
            alt="Burnett Facer"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.p
              variants={fadeUp}
              className="text-white/60 uppercase tracking-[0.25em] text-[11px] font-bold mb-6"
            >
              The Schilling Team
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-white font-black uppercase leading-none text-[clamp(3rem,9vw,9rem)] tracking-tighter mb-6"
            >
              BURNETT
              <br />
              FACER
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              VP Commercial. Finance, strategy, and closing power — built for deals that others walk away from.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* BIO — SPLIT: PHOTO LEFT, TEXT RIGHT */}
      <section className="bg-white" data-testid="section-burnett-bio">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* Left: banner image with overlaid headline */}
          <div className="relative min-h-[60vh] lg:min-h-screen lg:sticky lg:top-0 lg:self-start overflow-hidden">
            <img
              src={standardBannerImg}
              alt="Commercial Real Estate"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="absolute bottom-0 left-0 right-0 p-8 md:p-12"
            >
              <motion.p variants={fadeUp} className="text-white/50 uppercase tracking-[0.25em] text-[11px] font-bold mb-4">
                About Burnett
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-white leading-none mb-8">
                NO DEAL
                <br />TOO COMPLEX.
              </motion.h2>
              <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                {[
                  { stat: "20+", label: "Years Experience" },
                  { stat: "5", label: "Specializations" },
                  { stat: "Full", label: "Transaction Oversight" },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeUp}>
                    <p className="font-display font-black text-2xl tracking-tighter text-white leading-none mb-1">{item.stat}</p>
                    <p className="text-white/40 text-[11px] uppercase tracking-[0.12em] font-bold leading-tight">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: bio text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="px-8 md:px-12 py-20 space-y-6 text-black/60 text-lg leading-relaxed flex flex-col justify-center"
          >
            <p>Burnett Facer has built his career around commercial transactions that most agents won't touch. Complex deals, multi-party structures, high-stakes negotiations — that's where he works best.</p>
            <p>His background spans finance, marketing, and negotiations. He brings strong underwriting skills and a command of financial modeling that most commercial brokers simply don't have. When Burnett looks at a deal, the numbers are already done before the conversation starts.</p>
            <p>He carries a rare dual specialization: corporate real estate and healthcare. On the corporate side, he works with businesses navigating acquisitions, relocations, and portfolio strategy. In healthcare, he brings lending expertise and financing solutions built specifically for the needs of medical practices — a niche that demands precision and industry knowledge most generalists lack.</p>
            <p>His service doesn't stop at the signed contract. Burnett manages the full transaction from first contact to final keys — including facilities management and construction oversight. Nothing is handed off. Nothing gets lost. He owns the process.</p>
            <p className="text-black font-medium">If you're looking for a commercial real estate partner who can handle the complexity, protect your position, and deliver a result — Burnett is who you call.</p>
          </motion.div>

        </div>
      </section>

      {/* THREE PILLARS — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-burnett-approach">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "The Numbers Are Already Done", body: "Before you sit down, Burnett has already modeled the deal. His financial and underwriting background means every structure is stress-tested before it reaches the table." },
              { label: "Corporate & Healthcare — Both", body: "Two specializations that rarely exist in one broker. Whether you're a business acquiring space or a medical practice navigating a lease, Burnett has specific expertise for your transaction." },
              { label: "He Owns the Entire Process", body: "Contract signed is not the finish line. Burnett manages facilities, construction, and full transaction oversight through to close. Nothing gets handed off and nothing falls through." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-black p-10"
              >
                <h3 className="font-display font-black uppercase text-white text-xl tracking-tight mb-4">{item.label}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-burnett-cta">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
              Work With Burnett
            </p>
            <h2 className="font-display font-black uppercase tracking-tighter text-black text-[clamp(2.5rem,6vw,6rem)] leading-none mb-10">
              READY TO
              <br />GET STARTED?
            </h2>
            <a
              href="tel:9492959498"
              className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-black/80 transition-colors"
            >
              Call 949-295-9498 <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
