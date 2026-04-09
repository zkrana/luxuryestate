import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import sunsetHouseImg from "@assets/77_1774987808835.jpg";
import kirkPortraitImg from "@assets/q4frc1crv_1775084556641.png";
import methodBannerImg from "@assets/222222_1775085499593.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Kirk() {
  return (
    <main>
      {/* HERO — with Kirk portrait */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-kirk-hero">
        <div className="absolute inset-0">
          <img
            src={kirkPortraitImg}
            alt="Kirk Schilling"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeUp}
              className="text-white/60 uppercase tracking-[0.25em] text-[11px] font-bold mb-6"
            >
              Meet Kirk Schilling
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-white font-black uppercase leading-none text-[clamp(3rem,9vw,9rem)] tracking-tighter mb-6"
            >
              KIRK
              <br />
              SCHILLING
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              Founder & Principal. Seller obsessed. Built to push the outcome.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-philosophy">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p variants={fadeUp} className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">
              Philosophy
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-black leading-none">
              NO PASSIVE
              <br />REAL ESTATE.
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pt-10"
          >
            <blockquote className="font-display text-2xl font-black uppercase tracking-tight leading-tight mb-10 text-black">
              "The difference between a good sale and a great one is how the property is positioned, launched, and negotiated."
            </blockquote>
            <div className="space-y-5 text-black/60 text-lg leading-relaxed">
              <p>
                Waiting for buyers to show up is how money gets left on the table. Kirk's
                approach is rooted in creating demand, engineering competition, and
                aggressively negotiating on behalf of sellers.
              </p>
              <p>
                When you hire Kirk, you are not just getting a sign in the yard. You are
                getting a proprietary marketing engine, a strategic pricing architecture,
                and an obsession with pushing your sale price past the expected ceiling.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* METHOD BANNER — FULL BLEED */}
      <section className="relative h-[65vh] overflow-hidden" data-testid="section-method-banner">
        <img
          src={methodBannerImg}
          alt="Luxury coastal property interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-16 pb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-7xl mx-auto w-full"
          >
            <p className="text-white/60 uppercase tracking-[0.3em] text-[10px] font-bold mb-4">
              The Method
            </p>
            <h2 className="font-display font-black uppercase tracking-tighter text-white text-[clamp(2.6rem,6.5vw,6.5rem)] leading-[0.92]">
              HOW KIRK SELLS.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* METHOD GRID — LIGHT GRAY */}
      <section className="bg-[#F5F5F7] py-32 px-6 md:px-16" data-testid="section-method">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/8">
            {[
              {
                step: "01",
                title: "Strategic Pricing Architecture",
                body: "Not just setting a price — designing it. Kirk analyzes buyer psychology, market dynamics, and comparable data to price your property where it will generate the most competing interest.",
              },
              {
                step: "02",
                title: "ST Proprietary Launch",
                body: "Every listing Kirk handles is treated as a product launch. Pre-market exposure, professional photography and video, targeted digital campaigns, and direct buyer outreach before going public.",
              },
              {
                step: "03",
                title: "Competition Engineering",
                body: "Multiple buyers competing for your property is not luck. Kirk systematically creates urgency and scarcity, structures offer timelines, and manages buyer relationships to build a competitive environment.",
              },
              {
                step: "04",
                title: "Relentless Negotiation",
                body: "Kirk does not accept the first offer as the final word. He fights for every dollar in the offer, every point in the inspection, every term in the contract. The deal is not done until it closes on your terms.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="bg-[#F5F5F7] p-12 hover:bg-white transition-colors"
                data-testid={`kirk-method-${i}`}
              >
                <div className="text-black/15 font-display font-black text-6xl mb-6">{item.step}</div>
                <h3 className="font-display font-black uppercase text-2xl tracking-tight mb-4 text-black">{item.title}</h3>
                <p className="text-black/55 leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRACK RECORD — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-track-record">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <motion.p variants={fadeUp} className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">
              Track Record
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,5vw,5rem)] text-black leading-none">
              RESULTS THAT SPEAK<br />FOR SELLERS.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-black/8">
            {[
              { number: "$500M+", label: "Career Transaction Volume" },
              { number: "98%", label: "Average Sale-to-List Price" },
              { number: "#1", label: "Highest Priced Sales In Multiple Communities" },
              { number: "18+", label: "Years of Market Dominance" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white p-10 hover:bg-[#F5F5F7] transition-colors"
                data-testid={`kirk-stat-${i}`}
              >
                <p className="font-display text-[clamp(2rem,4vw,3.5rem)] font-black tracking-tighter mb-3 text-black">{stat.number}</p>
                <p className="text-black/40 text-xs uppercase tracking-widest font-bold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY FULL-BLEED */}
      <section className="relative h-[60vh] overflow-hidden" data-testid="section-property-fullbleed">
        <img
          src={sunsetHouseImg}
          alt="Luxury coastal property at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-display font-black uppercase tracking-tighter text-white/10 text-[20vw] leading-none select-none"
          >
            KS
          </motion.p>
        </div>
      </section>

      {/* EXPERIENCE — WHITE */}
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-experience">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6">
              Experience & Background
            </p>
            <h2 className="font-display font-black uppercase tracking-tighter text-[clamp(2rem,4vw,4rem)] text-black leading-none mb-10">
              BUILT FOR<br />HIGH-STAKES SELLING.
            </h2>
            <div className="space-y-5 text-black/60 text-lg leading-relaxed">
              <p>
                With over 18 years in luxury coastal real estate and more than $500 million
                in career transaction volume, Kirk Schilling has built a reputation as the
                agent sellers call when the outcome matters most.
              </p>
              <p>
                Specializing in the Southern California coastal market — particularly San
                Clemente, Dana Point, and the surrounding communities — Kirk has set multiple
                price records and helped hundreds of sellers push past what the market said
                their home was worth.
              </p>
              <p>
                His proprietary marketing system is a structured, repeatable process that
                creates more buyer competition, stronger emotional response, and higher final
                sale prices for every listing he takes.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-kirk-cta">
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
            TALK TO KIRK.
          </h2>
          <p className="text-white/50 text-xl leading-relaxed max-w-lg mb-12">
            If you are serious about selling for the highest possible price,
            this is the conversation to have first.
          </p>
          <a
            href="mailto:kirk@schilling.team"
            className="w-80 flex items-center justify-center gap-3 bg-white text-black px-8 py-4 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-gray-100 transition-colors"
            data-testid="kirk-contact-cta"
          >
            Contact Kirk Directly <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </section>
    </main>
  );
}
