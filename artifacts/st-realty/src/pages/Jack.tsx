import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import jackPortraitImg from "@assets/ChatGPT_Image_Mar_27,_2026,_02_42_37_PM_1775172640721.png";
import standardBannerImg from "@assets/JCL05895_copy_1775262112892.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Jack() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-jack-hero">
        <div className="absolute inset-0">
          <img
            src={jackPortraitImg}
            alt="Jack Fleming"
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
              JACK
              <br />
              FLEMING
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              Sales Agent. Not waiting for deals to show up. Out there making them happen.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* BIO — SPLIT: BANNER LEFT, TEXT RIGHT */}
      <section className="bg-white" data-testid="section-jack-bio">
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
                About Jack
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-white leading-none mb-8">
                HE GOES
                <br />AND FINDS THEM.
              </motion.h2>
              <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                {[
                  { stat: "Creates", label: "Demand for Sellers" },
                  { stat: "Off-Market", label: "Access for Buyers" },
                  { stat: "Zero", label: "Idle Deals" },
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
            <p>Jack Fleming is not sitting back waiting for deals to show up. He's out working. On the phones, in the neighborhoods, building opportunities that other agents never even see.</p>
            <p>For sellers, that matters. Jack doesn't rely on the market to bring you a buyer. He goes and finds them. He creates exposure beyond the MLS, brings in real demand, and puts your property in front of people who are ready to act. That's how you get stronger offers, better terms, and a cleaner close.</p>
            <p>For buyers, it's the same advantage. Jack is constantly uncovering opportunities — off-market deals and situations before they become competitive. He knows how to get in early, structure a winning offer, and put you in position to secure the property without unnecessary stress or overpaying.</p>
            <p>He hustles. He follows up. He stays on deals and keeps them moving. Nothing gets missed, nothing sits idle, and nothing falls apart from lack of attention.</p>
            <p className="text-black font-medium">Clients work with Jack because he puts in the effort others don't. More calls. More conversations. More opportunities created. If you want someone out there making things happen for you, Jack Fleming is exactly who you hire.</p>
          </motion.div>

        </div>
      </section>

      {/* THREE PILLARS — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-jack-approach">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "He Creates the Demand", body: "Jack doesn't wait for buyers to find your listing. He builds exposure beyond the MLS, puts your property in front of qualified people who are ready to act, and drives the kind of competition that produces stronger offers and better terms." },
              { label: "In Before It's Competitive", body: "Buyers working with Jack get access to off-market deals and emerging opportunities before they hit the open market. He knows how to structure a winning offer, get in early, and secure the property without overpaying." },
              { label: "Nothing Sits Idle", body: "Jack follows up. He stays on deals and keeps them moving forward. More calls, more conversations, more doors opened. If something needs attention, it gets it — immediately and without being asked." },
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
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-jack-cta">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
              Work With Jack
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
