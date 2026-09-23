import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { framerSpring } from './ScrollReveal';

interface CtaBannerProps {
  onBookDemo: () => void;
  onGetTrial: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onBookDemo, onGetTrial }) => {
  return (
    <section className="py-14 sm:py-24 md:py-28 bg-[#f9f6f4] relative overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2, margin: '-40px' }}
          transition={framerSpring}
          className="rounded-3xl p-6 sm:p-12 md:p-16 bg-white border border-[#e5e2e0] shadow-xl shadow-[#282628]/4 text-center relative overflow-hidden"
        >
          {/* Ambient Warm Radial Flare */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.6, 0.9, 0.6],
            }}
            transition={{
              repeat: Infinity,
              duration: 6,
              ease: 'easeInOut',
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] h-[300px] bg-gradient-to-r from-[#574fff]/15 via-[#ffb031]/10 to-[#109356]/10 rounded-full blur-[80px] sm:blur-[90px] pointer-events-none"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold text-[#574fff] bg-[#574fff]/10 mb-4 sm:mb-6 inline-block">
              Product Engineering Agency
            </span>

            <h2 className="text-[28px] xs:text-[34px] sm:text-[44px] md:text-[52px] font-bold text-[#282628] tracking-[-0.025em] leading-[1.15] font-['Host_Grotesk',sans-serif]">
              Ready to Build Your Next Digital Product?
            </h2>

            <p className="mt-3.5 sm:mt-5 text-sm sm:text-base md:text-[19px] font-medium leading-[1.5] text-[#58585e] max-w-2xl mx-auto px-2">
              Partner with VBUILD for senior-tier web, mobile, and AI development with guaranteed velocity and 100% intellectual property ownership.
            </p>

            {/* Action Buttons */}
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-6">
              <button
                onClick={onGetTrial}
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 pl-5 pr-2 py-2 sm:py-2.5 rounded-full bg-[#282628] hover:bg-[#3d3a3d] text-[#fcfbfa] font-medium text-sm sm:text-[15px] shadow-sm transition-all duration-200 cursor-pointer group active:scale-98"
              >
                <span>Start Your Project (Sprint Blueprint)</span>
                <div className="w-8 h-8 rounded-full bg-[#fcfbfa] text-[#282628] flex items-center justify-center shrink-0 shadow-xs">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>

              <button
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 py-2 sm:py-3 text-sm sm:text-[15px] font-semibold text-[#282628] hover:text-[#574fff] transition-colors cursor-pointer group"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="w-4 h-4 text-[#282628] group-hover:text-[#574fff] group-hover:translate-x-1 transition-all" />
              </button>
            </div>

            {/* Trust Points */}
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#e5e2e0] flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs font-medium text-[#58585e]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#109356] shrink-0" />
                <span>100% Code &amp; IP Ownership</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#574fff] shrink-0" />
                <span>14-Day MVP Sprint Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#ffb031] shrink-0" />
                <span>30-Day Post-Launch Bug Warranty</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
