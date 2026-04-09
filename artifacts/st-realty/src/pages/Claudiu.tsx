import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import claudiuPortraitImg from "@assets/wrtyb345b3_1775172509709.png";
import standardBannerImg from "@assets/JCL05895_copy_1775262112892.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Claudiu() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-claudiu-hero">
        <div className="absolute inset-0">
          <img
            src={claudiuPortraitImg}
            alt="Claudiu Ilie"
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
              CLAUDIU
              <br />
              ILIE
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              VP Development. Thirty years of relationships, deal architecture, and access that isn't available anywhere else.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* BIO — SPLIT: BANNER LEFT, TEXT RIGHT */}
      <section className="bg-white" data-testid="section-claudiu-bio">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* Left: banner image with overlaid headline + stats */}
          <div className="relative min-h-[60vh] lg:min-h-screen lg:sticky lg:top-0 lg:self-start overflow-hidden">
            <img
              src={standardBannerImg}
              alt="Luxury Real Estate"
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
                About Claudiu
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-white leading-none mb-8">
                THE NETWORK
                <br />OTHERS DON'T HAVE.
              </motion.h2>
              <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                {[
                  { stat: "30+", label: "Years Experience" },
                  { stat: "Global", label: "Investor Network" },
                  { stat: "Off-Market", label: "Access" },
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
            <p>Claudiu Ilie has spent over thirty years building something that can't be copied: a network of relationships that opens doors before they're ever listed. High-net-worth individuals, institutional investors, developers, legal partners, financial architects — Claudiu knows exactly who to call and when to move.</p>
            <p>He sources opportunities that simply don't reach the open market. Off-market properties, multi-party investment structures, joint ventures built from scratch — these are the transactions he was made for. While other agents wait for listings, Claudiu is already at the table.</p>
            <p>His negotiating ability is the other edge. He deconstructs complex deal structures with precision — anticipating regulatory hurdles, financing constraints, and timing conflicts before they become problems. What emerges is an agreement that's clean, fast, and built to hold. Every stakeholder aligned. Every variable accounted for.</p>
            <p>Claudiu runs every transaction with the same principle: the client is never left wondering. He coordinates due diligence teams, keeps all parties moving in the same direction, and delivers real-time updates throughout. Calm under pressure. Clear in communication. Relentless in execution.</p>
            <p className="text-black font-medium">When you work with Claudiu, you don't just gain an agent. You gain thirty years of access, relationships, and deal-making instinct — working exclusively for you.</p>
          </motion.div>

        </div>
      </section>

      {/* THREE PILLARS — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-claudiu-approach">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "The Network No One Else Has", body: "Thirty years of relationships with high-net-worth individuals, institutional investors, developers, and legal and financial partners. Claudiu doesn't search for deals — he already knows where they are." },
              { label: "Deals Others Can't Structure", body: "Off-market properties, multi-party investments, joint ventures — Claudiu architects complex transactions from the ground up, turning ambitious visions into signed agreements that work for everyone." },
              { label: "First Look. Every Time.", body: "Clients working with Claudiu gain access to exclusive listings and creative financing solutions before the market ever sees them. That first-mover position accelerates closings and maximizes value." },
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
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-claudiu-cta">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
              Work With Claudiu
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
                href="mailto:Claudiu@schilling.team"
                className="inline-flex items-center gap-3 border border-black text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-black hover:text-white transition-colors"
              >
                Claudiu@schilling.team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
