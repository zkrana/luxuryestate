import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import tonyPortraitImg from "@assets/ChatGPT_Image_Mar_27,_2026,_02_41_32_PM_1775172797449.png";
import standardBannerImg from "@assets/JCL05895_copy_1775262112892.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Tony() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16" data-testid="section-tony-hero">
        <div className="absolute inset-0">
          <img
            src={tonyPortraitImg}
            alt="Tony Verhagen"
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
              TONY
              <br />
              VERHAGEN
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xl max-w-xl leading-relaxed">
              Sales Agent. Thirty years of sales experience and a construction background that lets him see what other agents simply can't.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* BIO — SPLIT: BANNER LEFT, TEXT RIGHT */}
      <section className="bg-white" data-testid="section-tony-bio">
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
                About Tony
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-black uppercase tracking-tighter text-[clamp(2.5rem,4vw,4rem)] text-white leading-none mb-8">
                HE SEES WHAT
                <br />OTHERS MISS.
              </motion.h2>
              <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
                {[
                  { stat: "30+", label: "Years Experience" },
                  { stat: "South OC", label: "Local Expert" },
                  { stat: "Built-In", label: "Construction Eye" },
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
            <p>Tony Verhagen spent thirty years in sales before real estate — and that wasn't a detour. It was preparation. Combine that with a lifetime in the building trades, having helped manage his family's construction company through every phase of residential development, and you get an agent who looks at a property differently than anyone else in the room.</p>
            <p>Tony can walk a property and immediately assess its condition — what's cosmetic, what's structural, what needs to happen before listing, and what a buyer will be dealing with two years after closing. He spots the renovations that add value and the ones that don't. That's not something most agents can offer, because most agents haven't built anything.</p>
            <p>He's been in South Orange County for decades. Born in Hollywood, raised just outside Los Angeles, he made his home in this region and knows it the way only a true local can — the neighborhoods, the trends, the nuances that don't show up in a comp report. Whether you're coming from out of the area or you've lived here your whole life, Tony's depth of knowledge changes what's possible in a search.</p>
            <p>His approach is direct and integrity-first. No shortcuts. No manufactured urgency. Transparent communication throughout, proactive problem-solving when obstacles come up, and a genuine commitment to the right outcome — not just a fast close.</p>
            <p className="text-black font-medium">Tony's clients gain more than representation. They gain three decades of sales experience, construction-grade knowledge, and a local perspective that consistently finds value others walk past.</p>
          </motion.div>

        </div>
      </section>

      {/* THREE PILLARS — BLACK */}
      <section className="bg-black py-32 px-6 md:px-16" data-testid="section-tony-approach">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "He Sees What Others Miss", body: "Tony helped run a family construction company through every phase of residential development. He assesses property condition, renovation needs, and value-adding improvements with a precision most agents simply don't have." },
              { label: "South Orange County, Inside Out", body: "Decades of living and working in South OC means Tony understands the market at a granular level — not just the numbers, but the neighborhoods, the timing, and the opportunities that never make it to the MLS." },
              { label: "Integrity. No Shortcuts.", body: "Every recommendation Tony makes is rooted in what's best for the client. Transparent communication, proactive problem-solving, and a work ethic built over thirty years of earning trust — one deal at a time." },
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
      <section className="bg-white py-32 px-6 md:px-16" data-testid="section-tony-cta">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-black/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-8">
              Work With Tony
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
                href="mailto:Tony@schilling.team"
                className="inline-flex items-center gap-3 border border-black text-black px-10 py-5 uppercase tracking-[0.15em] text-[11px] font-bold hover:bg-black hover:text-white transition-colors"
              >
                Tony@schilling.team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
