import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { framerSpring } from './ScrollReveal';

const faqs = [
  {
    q: 'Who owns the source code and intellectual property?',
    a: 'You retain 100% intellectual property ownership from day one. All GitHub repositories, API keys, database credentials, and cloud deployment pipelines are transferred directly to your organization. Zero vendor lock-in.',
  },
  {
    q: 'What is your typical project delivery timeline?',
    a: 'Production-ready MVPs and focused feature sprints ship in 2 to 4 weeks. Multi-platform ecosystems (such as a Next.js web application coupled with a Flutter iOS/Android mobile app and custom AI engine) typically launch in 6 to 10 weeks.',
  },
  {
    q: 'How does our team collaborate with VBUILD engineers?',
    a: 'No junior intermediaries or account managers. We set up a private Slack Connect channel where you collaborate directly with senior lead engineers and solutions architects. You get daily async Loom demos, PR visibility, and weekly sprint planning.',
  },
  {
    q: 'What technologies and frameworks does VBUILD specialize in?',
    a: 'Our core tech stack includes Next.js 15, React, TypeScript, Flutter & Dart for 60fps iOS/Android apps, Python for autonomous AI and custom RAG pipelines, PostgreSQL, Supabase, Docker, and AWS/Vercel cloud infrastructure.',
  },
  {
    q: 'Do you provide post-launch support and warranty?',
    a: 'Yes. Every project includes a 30-day comprehensive bug-free warranty where our team resolves any edge-case issues at zero cost. We also offer monthly retainer squads for continuous sprint delivery and DevOps support.',
  },
  {
    q: 'Can VBUILD audit, refactor, or scale our existing codebase?',
    a: 'Absolutely. A significant portion of our work involves performing deep architectural audits, resolving performance bottlenecks, upgrading legacy tech stacks, and improving Core Web Vitals without service downtime.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-14 sm:py-24 md:py-28 bg-[#f9f6f4] border-t border-[#e5e2e0] relative overflow-x-clip">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={framerSpring}
            className="text-[28px] xs:text-[32px] sm:text-[36px] font-bold text-[#282628] font-['Host_Grotesk',sans-serif]"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={{ ...framerSpring, delay: 0.08 }}
            className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[18px] text-[#58585e] leading-[1.5] font-medium"
          >
            Have questions about partnering with VBUILD? Here are direct answers to our most common engineering inquiries.
          </motion.p>
        </div>

        {/* FAQ Accordion List with Dynamic Scroll Stagger */}
        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15, margin: '-30px' }}
                transition={{ ...framerSpring, delay: idx * 0.08 }}
                className={`rounded-2xl border transition-all overflow-hidden bg-white ${
                  isOpen ? 'border-[#574fff]/40 shadow-sm' : 'border-[#e5e2e0] hover:border-[#282628]/25'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-4 sm:p-6 md:p-7 text-left flex items-center justify-between gap-3.5 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base md:text-lg font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#574fff] text-white'
                        : 'bg-[#f9f6f4] text-[#282628] border border-[#e5e2e0]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-4 pb-4 sm:px-7 sm:pb-7 text-[#58585e] text-xs sm:text-sm md:text-base leading-relaxed border-t border-[#e5e2e0] pt-3 sm:pt-4 font-medium">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
