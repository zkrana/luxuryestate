import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import daniellePortraitImg from "@assets/ChatGPT_Image_Apr_2,_2026,_04_38_43_PM_1775173131958.png";
import standardBannerImg from "@assets/76768465785_1775261118993.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Danielle() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-danielle-hero">
        <div className="absolute inset-0">
          <img
            src={daniellePortraitImg}
            alt="Danielle Peterson"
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
              DANIELLE
              <br />
              PETERSON
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              Director of Operations. The engine behind every seamless transaction — keeping every deadline, every stakeholder, and every detail exactly where they need to be.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* BIO — SPLIT: BANNER LEFT, TEXT RIGHT */}
      <section className="bg-white" data-testid="section-danielle-bio">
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
                About Danielle
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-white leading-none mb-8">
                NOTHING
                <br />FALLS THROUGH.
              </motion.h2>
              <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                {[
                  { stat: "Every", label: "Deadline Met" },
                  { stat: "All", label: "Stakeholders Aligned" },
                  { stat: "5-Star", label: "Client Experience" },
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
            <p>Behind every transaction that closes on time, every client who always knows where things stand, and every detail that never slips — that's Danielle Peterson. As the operational backbone of the Schilling Team, she runs the systems, the timelines, and the communications that make every deal run the way it should.</p>
            <p>Transaction timelines, compliance paperwork, vendor coordination, CRM management, property showings, stakeholder alignment — Danielle owns all of it. Clients, agents, lenders, and contractors stay in sync because she makes sure they do. Problems don't surface at closing because she caught them three weeks earlier.</p>
            <p>Her approach is proactive by design. She doesn't wait for something to go wrong — she anticipates where friction could enter the process and removes it before anyone else notices. Every file moves from listing to closing with precision. Every deadline is treated as non-negotiable.</p>
            <p>But beyond the operations, Danielle is the first person clients connect with — the welcoming voice, the follow-up call, the professional who makes sure your questions are answered and you never feel like just another file. Her commitment to genuine client service makes a measurable difference in how people experience the entire process.</p>
            <p className="text-black font-medium">When you work with the Schilling Team, Danielle is the unseen force ensuring every expectation is exceeded — organized, thorough, and fully invested in your success from day one.</p>
          </motion.div>

        </div>
      </section>

      {/* THREE PILLARS — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-danielle-approach">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "Nothing Falls Through", body: "Transaction timelines, compliance paperwork, vendor schedules — Danielle manages every moving part with precision. Deadlines are non-negotiable, and potential issues are resolved long before they reach the client." },
              { label: "Every Stakeholder, Always Aligned", body: "Clients, agents, lenders, contractors — Danielle keeps all of them informed and moving in the same direction. Her command of CRM systems and proactive communication means the transaction never stalls." },
              { label: "The Experience Matches the Result", body: "Danielle is the first voice clients hear and the one following up to make sure every question is answered. She treats every interaction as an opportunity to deliver a five-star experience — not just a closed file." },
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
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-danielle-cta">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
              Reach Out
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
                href="mailto:Danielle@schilling.team"
                className="inline-flex items-center gap-3 border border-black text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-black hover:text-white transition-colors"
              >
                Danielle@schilling.team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
