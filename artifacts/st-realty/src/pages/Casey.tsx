import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import caseyPortraitImg from "@assets/ChatGPT_Image_Mar_27,_2026,_02_40_27_PM_1775172661277.png";
import standardBannerImg from "@assets/JCL05895_copy_1775262112892.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Casey() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-casey-hero">
        <div className="absolute inset-0">
          <img
            src={caseyPortraitImg}
            alt="Casey Mitchell"
            className="w-full h-full object-cover object-center"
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
              CASEY
              <br />
              MITCHELL
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              Sales Agent. Eight years turning first-time buyers and growing families into confident homeowners.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* BIO — SPLIT: BANNER LEFT, TEXT RIGHT */}
      <section className="bg-white" data-testid="section-casey-bio">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* Left: banner image with overlaid headline + stats */}
          <div className="relative min-h-[60vh] lg:min-h-screen lg:sticky lg:top-0 lg:self-start overflow-hidden">
            <img
              src={standardBannerImg}
              alt="Luxury Home Interior"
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
                About Casey
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-white leading-none mb-8">
                YOUR GOALS
                <br />ARE THE GOAL.
              </motion.h2>
              <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                {[
                  { stat: "8+", label: "Years Experience" },
                  { stat: "100%", label: "Client Advocacy" },
                  { stat: "Data", label: "Driven Approach" },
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
            <p>Casey Mitchell got into real estate the same way most clients do — by making a first investment purchase and realizing how much was at stake. That experience never left. Eight years later, it's what drives how Casey works with every buyer who walks through the door.</p>
            <p>The specialty is first-time buyers and growing families — people navigating one of the biggest financial decisions of their lives, often without a map. Casey provides the map. From securing financing and conducting due-diligence inspections to negotiating terms and closing with confidence, every step is handled with precision and explained in plain language.</p>
            <p>The approach is data-first. Before any offer is made, Casey runs in-depth market analyses to identify neighborhoods that match both lifestyle goals and investment criteria — not just what looks good, but what performs. A full team of lenders, inspectors, contractors, and legal advisors is coordinated throughout, so nothing falls between the cracks.</p>
            <p>What separates Casey from other agents is a genuine investment in the outcome. The right questions get asked. The priorities, concerns, and long-term dreams get surfaced. Then a step-by-step plan gets built around them — one that doesn't surprise clients, but empowers them at every turn.</p>
            <p className="text-black font-medium">Whether it's a first rental property or a forever home, you'll have a dedicated ally who treats your goals as their own — from the first conversation to the final signature.</p>
          </motion.div>

        </div>
      </section>

      {/* THREE PILLARS — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-casey-approach">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "The Data Is Already Done", body: "Before you make an offer, Casey has already run the market analysis — neighborhood by neighborhood, investment metric by metric. Every decision is informed, not instinctive." },
              { label: "Built for First-Time Buyers", body: "Financing, inspections, negotiations, closing — Casey has been through it personally and professionally. First-time buyers and growing families get clear guidance at every stage, with no surprises." },
              { label: "Always In Your Corner", body: "Casey asks the right questions and builds a plan around your specific goals. Proactive communication, real-time updates, and genuine advocacy from first showing to final signature." },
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
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-casey-cta">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
              Work With Casey
            </p>
            <h2 className="font-display font-black uppercase tracking-tighter text-black text-[clamp(2.5rem,6vw,6rem)] leading-none mb-10">
              READY TO
              <br />GET STARTED?
            </h2>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a
                href="tel:9492959498"
                className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-black/80 transition-colors"
              >
                Call 949-295-9498 <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="mailto:Casey@schilling.team"
                className="inline-flex items-center gap-3 border border-black text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-black hover:text-white transition-colors"
              >
                Casey@schilling.team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
