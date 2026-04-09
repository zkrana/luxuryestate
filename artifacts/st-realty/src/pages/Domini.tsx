import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import dominiPortraitImg from "@assets/ChatGPT_Image_Mar_27,_2026,_02_50_52_PM_1775172843419.png";
import standardBannerImg from "@assets/JCL05895_copy_1775262112892.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Domini() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-domini-hero">
        <div className="absolute inset-0">
          <img
            src={dominiPortraitImg}
            alt="Domini Eckfeldt"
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
              DOMINI
              <br />
              ECKFELDT
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              Sales Agent. A design eye, a local's instinct, and a marketing approach built to command top dollar.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* BIO — SPLIT: BANNER LEFT, TEXT RIGHT */}
      <section className="bg-white" data-testid="section-domini-bio">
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
                About Domini
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-white leading-none mb-8">
                YOUR HOME
                <br />DESERVES MORE.
              </motion.h2>
              <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                {[
                  { stat: "San Clemente", label: "Local & Homeowner" },
                  { stat: "Design", label: "Eye & Staging" },
                  { stat: "Top Dollar", label: "Marketing Focus" },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeUp}>
                    <p className="font-display font-black text-xl tracking-tighter text-white leading-none mb-1">{item.stat}</p>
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
            <p>Domini Eckfeldt has spent her life drawn to the things that make a home feel like a sanctuary — interior design, creative architecture, the way light moves through a space, and the pull of the Pacific just outside the window. As a San Clemente homeowner, she doesn't just know this market. She lives it.</p>
            <p>That background shapes everything about how she works. When she walks a property, she sees what staging can unlock, what photography should capture, and what a buyer will feel standing in that space. It's not instinct alone — it's a practiced eye built over a lifetime of caring about how spaces look and live.</p>
            <p>On the selling side, Domini brings the full weight of the team's marketing infrastructure to bear on every listing. Professional staging, award-caliber photography, custom online tours, targeted social campaigns — every tool is deployed with a singular goal: maximum exposure to the right buyers at the right moment, generating offers that reflect what the property is truly worth.</p>
            <p>For buyers, her approach is genuinely different. She listens first — asking the questions that uncover what you actually need, not just what you think you want. She adapts her strategy to your goals and stays ahead of complications so the transaction moves cleanly from offer to close.</p>
            <p className="text-black font-medium">Domini loves this community. The dining, the coastline, the pace of life that San Clemente offers. That enthusiasm isn't a sales pitch — it's real, and clients feel it from the first conversation.</p>
          </motion.div>

        </div>
      </section>

      {/* THREE PILLARS — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-domini-approach">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "Staging That Commands Top Dollar", body: "Domini's design background means she sees every listing through the lens of a buyer's first impression. Professional staging, award-caliber photography, and bespoke marketing campaigns ensure your home stands out and sells for what it's worth." },
              { label: "San Clemente Is Home", body: "As a San Clemente homeowner, Domini brings an insider's knowledge of the coastal community — the neighborhoods, the lifestyle, and the nuances that only a true local understands. Her enthusiasm for this place is genuine, and it shows." },
              { label: "Your Goals Drive the Strategy", body: "Domini listens before she advises. She asks the right questions, anticipates your needs, and builds a plan around your specific situation — whether you're a first-time buyer, relocating, or finding your retirement retreat." },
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
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-domini-cta">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
              Work With Domini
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
                href="mailto:Dominic@schilling.team"
                className="inline-flex items-center gap-3 border border-black text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-black hover:text-white transition-colors"
              >
                Dominic@schilling.team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
