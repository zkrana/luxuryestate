import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import stewartPortraitImg from "@assets/ChatGPT_Image_Apr_2,_2026,_04_25_45_PM_1775172408248.png";
import standardBannerImg from "@assets/76768465785_1775261118993.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Stewart() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-stewart-hero">
        <div className="absolute inset-0">
          <img
            src={stewartPortraitImg}
            alt="Stewart Fisher"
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
              STEWART
              <br />
              FISHER
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              Vice President. A different standard of precision — built in England, applied in California.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* BIO — SPLIT: PHOTO LEFT, TEXT RIGHT */}
      <section className="bg-white" data-testid="section-stewart-bio">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* Left: photo with overlaid headline + stats */}
          <div className="relative min-h-[60vh] lg:min-h-screen lg:sticky lg:top-0 lg:self-start overflow-hidden">
            <img
              src={standardBannerImg}
              alt="A Different Standard"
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
                About Stewart
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-white leading-none mb-8">
                A DIFFERENT
                <br />STANDARD.
              </motion.h2>
              <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                {[
                  { stat: "15+", label: "Years" },
                  { stat: "400+", label: "Transactions" },
                  { stat: "2", label: "Markets" },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeUp}>
                    <p className="font-display font-black text-2xl tracking-tighter text-white leading-none mb-1">{item.stat}</p>
                    <p className="text-white/40 text-[11px] uppercase tracking-[0.12em] font-bold">{item.label}</p>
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
            <p>Before joining The Schilling Team, Stewart Fisher was managing a top-performing firm in England, where negotiation is sharper, service is tighter, and details are not missed.</p>
            <p>That English standard is what separates him. Direct honesty. Measured, controlled negotiation. A level of service that is polished, consistent, and deliberate. Nothing slips through. Every detail is accounted for.</p>
            <p>When he moved to California, he brought that approach with him, and it shows immediately. Stewart doesn't react to deals, he manages them. He anticipates moves, controls positioning, and keeps leverage where it belongs.</p>
            <p>With more than 15 years of experience and over 400 closed transactions across London and South Orange County, he knows how to create outcomes. Sellers benefit from strong positioning, clean presentation, and negotiation that is calm but firm, pushing price and terms higher. Buyers gain an edge through preparation, clarity, and execution when it matters most.</p>
            <p>Stewart is known for being straightforward, highly detail-oriented, and relentless about protecting his clients. The service is high level. The communication is clear. The process is handled with precision from start to finish.</p>
            <p className="text-black font-medium">When you work with Stewart, you're working with someone who operates differently. More control. Better positioning. Stronger results.</p>
          </motion.div>

        </div>
      </section>

      {/* HOW HE WORKS — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-stewart-approach">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "You Always Know Where You Stand", body: "Pricing conversations are clear. Timelines are realistic. Updates come before you ask for them. There are no surprises at the table." },
              { label: "Offers Come In And He's Already Ahead", body: "By the time a counter is needed, Stewart has already mapped the moves. He knows which terms to push, when to hold firm, and when a calculated concession wins the larger outcome." },
              { label: "The Process Runs Itself", body: "Disclosures ready before they're needed. Milestones tracked, not chased. You won't be the one following up — that's already handled." },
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
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-stewart-cta">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
              Work With Stewart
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
