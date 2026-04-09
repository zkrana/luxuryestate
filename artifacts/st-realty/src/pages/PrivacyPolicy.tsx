import { motion } from "framer-motion";
import heroBgImg from "@assets/3456373563_1775264200207.jpg";

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      {
        subtitle: "a. Personal Information You Provide",
        body: "Contact details: name, email address, phone number, mailing address, license information (if you're an agent). Transaction details: property preferences, mortgage or financing information, listing data, form submissions.",
      },
      {
        subtitle: "b. Automatically Collected Information",
        body: "Usage data: pages visited, time spent on pages, referring/exit pages, clickstream data. Device data: IP address, browser type and version, operating system, device identifiers. Location data: general geographic region based on IP address.",
      },
      {
        subtitle: "c. Third‑Party Sources",
        body: "Public records & MLS data: property sale history, tax assessments, public agent profiles. Analytics providers: Google Analytics, Facebook Pixel.",
      },
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      {
        subtitle: "",
        body: "We use your information to provide and personalize our real estate services (property searches, market reports, alerts); respond to your inquiries and fulfill your requests (showings, valuations, consultations); improve and optimize our Site (testing new features, diagnosing technical issues); send you marketing communications and newsletters (with your consent, where required); and comply with legal obligations and protect our rights.",
      },
    ],
  },
  {
    title: "3. Cookies and Tracking Technologies",
    content: [
      {
        subtitle: "",
        body: "We and our service providers use cookies, web beacons, and similar technologies to remember your preferences and settings, analyze Site usage and performance, and deliver targeted advertising (if you opt in). You can manage cookie preferences through your browser settings. Disabling cookies may limit some functionality of the Site.",
      },
    ],
  },
  {
    title: "4. Sharing Your Information",
    content: [
      {
        subtitle: "",
        body: "We may share your information with service providers (MLS platforms, CRM systems, hosting providers, analytics vendors); business partners such as mortgage lenders, home inspectors, and title companies (with your consent); legal & compliance authorities — law enforcement, courts, or regulators when required by law or to defend our legal rights; and in connection with a merger, acquisition, or sale of assets. We do not sell your personal information for direct monetary gain.",
      },
    ],
  },
  {
    title: "5. Data Security",
    content: [
      {
        subtitle: "",
        body: "We implement reasonable administrative, technical, and physical safeguards to protect your information. While no system is completely secure, we strive to use industry‑standard protections to reduce risk of unauthorized access, use, or disclosure.",
      },
    ],
  },
  {
    title: "6. Your Privacy Choices",
    content: [
      {
        subtitle: "Access & Correction",
        body: "You may request access to or correction of your personal data by contacting us.",
      },
      {
        subtitle: "Opt‑Out of Marketing",
        body: 'You can unsubscribe from our marketing emails by clicking "unsubscribe" in any email or contacting us directly.',
      },
      {
        subtitle: "Cookie Controls",
        body: "Adjust browser settings to block or delete cookies.",
      },
    ],
  },
  {
    title: "7. California Privacy Rights (CCPA)",
    content: [
      {
        subtitle: "",
        body: "If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA): the right to know details about categories of personal information collected and how it is shared; the right to delete your personal information, subject to certain exceptions; and the right to opt‑out of sale — we do not sell personal information, but you can opt‑out of any future disclosures for cross‑context behavioral advertising. To exercise these rights, please contact us as described below.",
      },
    ],
  },
  {
    title: "8. Children's Privacy",
    content: [
      {
        subtitle: "",
        body: "Our Site is not intended for children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us to delete it.",
      },
    ],
  },
  {
    title: "9. Changes to This Policy",
    content: [
      {
        subtitle: "",
        body: 'We may update this Privacy Policy as our practices or legal requirements change. We\'ll post the revised policy with a new "Effective Date" at the top. Please review it periodically.',
      },
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="bg-white">
      {/* HEADER */}
      <section className="relative flex flex-col justify-end overflow-hidden min-h-[120svh] md:min-h-0 md:h-screen px-6 md:px-16 pb-20">
        <div className="absolute inset-0">
          <img src={heroBgImg} alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white/40 uppercase tracking-[0.25em] text-[11px] font-bold mb-6"
          >
            Legal
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-white font-black uppercase leading-none text-[clamp(2.5rem,6vw,6rem)] tracking-tighter mb-8"
          >
            PRIVACY
            <br />POLICY
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-8 text-white/40 text-sm"
          >
            <span><span className="text-white/20 uppercase tracking-[0.15em] text-[10px] font-bold block mb-1">Effective Date</span>April 16, 2025</span>
            <span><span className="text-white/20 uppercase tracking-[0.15em] text-[10px] font-bold block mb-1">Website</span>schilling.team</span>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 md:px-16 py-16 border-b border-black/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-black/60 text-lg leading-relaxed">
            Schilling Team ("we," "us," or "our") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, share, and safeguard the information you provide when visiting{" "}
            <a href="https://schilling.team" className="text-black font-medium underline underline-offset-4">schilling.team</a>{" "}
            (the "Site").
          </p>
        </div>
      </section>

      {/* SECTIONS */}
      <section className="px-6 md:px-16 py-16">
        <div className="max-w-4xl mx-auto space-y-16">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border-t border-black/10 pt-12"
            >
              <h2 className="font-display font-black uppercase tracking-tighter text-black text-2xl mb-8">
                {section.title}
              </h2>
              <div className="space-y-6">
                {section.content.map((item, j) => (
                  <div key={j}>
                    {item.subtitle && (
                      <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-black/40 mb-2">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="text-black/60 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-t border-black/10 pt-12"
          >
            <h2 className="font-display font-black uppercase tracking-tighter text-black text-2xl mb-8">
              Contact Us
            </h2>
            <p className="text-black/60 leading-relaxed mb-6">
              For questions, concerns, or to exercise any of your privacy rights, please reach out:
            </p>
            <div className="space-y-2 text-black/60">
              <p><span className="text-[11px] uppercase tracking-[0.15em] font-bold text-black/30 mr-3">Team</span>Schilling Team</p>
              <p>
                <span className="text-[11px] uppercase tracking-[0.15em] font-bold text-black/30 mr-3">Email</span>
                <a href="mailto:kirk@schilling.team" className="text-black font-medium hover:opacity-60 transition-opacity">kirk@schilling.team</a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
