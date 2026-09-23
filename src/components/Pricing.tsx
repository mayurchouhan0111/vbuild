import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Shield, ArrowRight } from 'lucide-react';
import { framerSpring } from './ScrollReveal';

interface PricingProps {
  onSelectPlan: (plan: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'sprint' | 'quarterly'>('sprint');

  const plans = [
    {
      name: 'Sprint MVP Package',
      desc: 'Ideal for early-stage founders and venture startups needing a production-ready MVP shipped in 2 to 4 weeks.',
      sprintPrice: 3450,
      quarterlyPrice: 2950,
      popular: false,
      features: [
        'Production Web Platform or Flutter Mobile App',
        '100% Source Code & GitHub Ownership',
        'Direct Senior Solutions Architect on Slack',
        'Automated CI/CD Pipelines & Cloud Deployment',
        'Stripe Payments & Auth Integration',
        '30-Day Post-Launch Bug-Free Warranty',
      ],
      ctaText: 'Book Sprint Kickoff',
      buttonStyle: 'bg-[#f9f6f4] hover:bg-[#ece7e4] text-[#282628] border border-[#e5e2e0]',
    },
    {
      name: 'Dedicated Engineering Squad',
      desc: 'Engineered for scaling tech companies needing high-velocity continuous sprints, new feature releases, and AI integrations.',
      sprintPrice: 5900,
      quarterlyPrice: 4950,
      popular: true,
      features: [
        'Dedicated Senior Full-Stack & Mobile Engineers',
        'Unlimited Features, Refactoring & Sprints',
        'Private Slack Connect with Senior Architects',
        'Daily Async Loom Demos & GitHub PR Reviews',
        'Autonomous AI & Custom RAG Pipelines',
        'Continuous Cloud Security & DevOps Maintenance',
      ],
      ctaText: 'Reserve Engineering Squad',
      buttonStyle: 'bg-[#574fff] hover:bg-[#4840eb] text-white shadow-md shadow-[#574fff]/25',
    },
  ];

  return (
    <section id="pricing" className="py-14 sm:py-24 md:py-28 bg-[#f9f6f4] border-t border-[#e5e2e0] relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={framerSpring}
            className="text-[28px] xs:text-[32px] sm:text-[36px] font-bold text-[#282628] font-['Host_Grotesk',sans-serif]"
          >
            Transparent Engagement Models
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={{ ...framerSpring, delay: 0.08 }}
            className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[18px] text-[#58585e] leading-[1.5] font-medium"
          >
            Simple, predictable software engineering. No surprise billable hours, no junior handoffs, and 100% intellectual property ownership.
          </motion.p>

          {/* Billing Cycle Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ ...framerSpring, delay: 0.12 }}
            className="mt-6 sm:mt-8 flex items-center justify-center px-2"
          >
            <div className="p-1 rounded-full bg-white border border-[#e5e2e0] inline-flex items-center shadow-xs max-w-full overflow-x-auto">
              <button
                onClick={() => setBillingCycle('sprint')}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
                  billingCycle === 'sprint'
                    ? 'bg-[#282628] text-[#fcfbfa] shadow-xs'
                    : 'text-[#58585e] hover:text-[#282628]'
                }`}
              >
                Standard Sprint
              </button>
              <button
                onClick={() => setBillingCycle('quarterly')}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap active:scale-95 ${
                  billingCycle === 'quarterly'
                    ? 'bg-[#282628] text-[#fcfbfa] shadow-xs'
                    : 'text-[#58585e] hover:text-[#282628]'
                }`}
              >
                <span>Quarterly Retainer</span>
                <span className="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-100 text-[#109356]">
                  SAVE 15%
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto items-stretch">
          {plans.map((plan, idx) => {
            const price = billingCycle === 'sprint' ? plan.sprintPrice : plan.quarterlyPrice;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15, margin: '-40px' }}
                transition={{ ...framerSpring, delay: idx * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`relative rounded-2xl p-5 sm:p-8 md:p-10 flex flex-col justify-between transition-all bg-white ${
                  plan.popular
                    ? 'border-2 border-[#574fff] shadow-xl shadow-[#574fff]/10'
                    : 'border border-[#e5e2e0] shadow-xs hover:border-[#282628]/30 hover:shadow-lg'
                }`}
              >
                {/* Popular Pill */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#574fff] text-white shadow-xs">
                      Most Popular
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm font-medium text-[#58585e] leading-relaxed">
                    {plan.desc}
                  </p>

                  {/* Price Block */}
                  <div className="mt-5 sm:mt-6 pb-5 sm:pb-6 border-b border-[#e5e2e0] flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#58585e]">
                      / {billingCycle === 'sprint' ? 'sprint cycle' : 'month (retainer)'}
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-3.5">
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#282628]">
                      Included in Delivery:
                    </span>
                    <ul className="space-y-2.5 sm:space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm font-medium text-[#58585e]">
                          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-50 text-[#109356] border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Plan Action CTA */}
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#e5e2e0]">
                  <button
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full py-3 sm:py-3.5 rounded-full text-sm sm:text-[15px] font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98 ${plan.buttonStyle}`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-8 sm:mt-12 text-center px-4">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium text-[#58585e] flex-wrap justify-center">
            <Shield className="w-4 h-4 text-[#109356] shrink-0" />
            <span>100% Intellectual Property &amp; Code Ownership Guarantee. 30-day comprehensive post-launch warranty.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
