import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Workflow, 
  Zap, 
  Calendar,
  CheckCircle2,
  Users,
  ShieldCheck,
  GitBranch,
  Terminal,
  Cpu
} from 'lucide-react';
import { framerSpring } from './ScrollReveal';

export const BentoGrid: React.FC = () => {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-[#f9f6f4] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header with Scroll Reveal */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={framerSpring}
            className="text-[32px] sm:text-[36px] font-bold text-[#282628] tracking-normal font-['Host_Grotesk',sans-serif]"
          >
            Why Choose VBUILD?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={{ ...framerSpring, delay: 0.08 }}
            className="mt-4 text-base sm:text-[18px] text-[#58585e] leading-[1.5] font-medium"
          >
            Ambitious tech companies choose VBUILD because we eliminate junior agency fluff, engineer with zero tech debt, and transfer 100% intellectual property.
          </motion.p>
        </div>

        {/* 3-Column Bento Grid Layout with Staggered Scroll Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: 100% Code & IP Ownership */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15, margin: '-30px' }}
            transition={{ ...framerSpring, delay: 0 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="rounded-2xl p-6 sm:p-7 bg-[#f9f6f4] border border-[#e5e2e0] flex flex-col justify-between hover:border-[#282628]/25 hover:shadow-lg transition-all group"
          >
            {/* Inner Visual Widget Tile */}
            <div className="rounded-xl border border-[#e5e2e0] bg-white p-5 mb-6 min-h-[220px] flex flex-col justify-between shadow-xs">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-[#109356] bg-emerald-50 border border-emerald-200">
                  100% Full IP Rights
                </span>
                <span className="text-xs font-mono font-medium text-[#58585e]">github.com/vbuild</span>
              </div>

              <div className="my-3">
                <div className="text-3xl sm:text-4xl font-bold text-[#282628] tracking-tight font-['Host_Grotesk',sans-serif]">
                  50+ Repos
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-[#109356] border border-emerald-200">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Zero Vendor Lock-In</span>
                </div>
              </div>

              {/* Scroll-triggered filling progress bar */}
              <div className="space-y-1.5 pt-2 border-t border-[#e5e2e0]">
                <div className="flex justify-between text-[11px] text-[#58585e] font-medium">
                  <span>Code Ownership Transfer</span>
                  <span className="text-[#574fff] font-bold font-mono">100%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#f9f6f4] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-[#574fff] rounded-full"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Content */}
            <div>
              <h3 className="text-[22px] font-bold text-[#282628] tracking-normal mb-2 font-['Host_Grotesk',sans-serif]">
                100% Code &amp; IP Ownership
              </h3>
              <p className="text-[15px] font-medium text-[#58585e] leading-[1.5]">
                You retain complete intellectual property rights, repository access, and production deployment keys from day one.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Zero Tech Debt Engineering */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15, margin: '-30px' }}
            transition={{ ...framerSpring, delay: 0.12 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="rounded-2xl p-6 sm:p-7 bg-[#f9f6f4] border border-[#e5e2e0] flex flex-col justify-between hover:border-[#282628]/25 hover:shadow-lg transition-all group"
          >
            {/* Inner Visual Widget Tile (CI/CD Automated Architecture Node) */}
            <div className="rounded-xl border border-[#e5e2e0] bg-white p-5 mb-6 min-h-[220px] flex flex-col justify-center items-center shadow-xs relative overflow-hidden">
              {/* Central Trigger Node */}
              <motion.div
                whileHover={{ scale: 1.08 }}
                className="w-12 h-12 rounded-2xl bg-[#574fff] text-white flex items-center justify-center shadow-md shadow-[#574fff]/20 mb-3"
              >
                <GitBranch className="w-6 h-6" />
              </motion.div>
              <span className="text-xs font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                Automated CI/CD Verification
              </span>

              {/* Connecting line with animated pulse */}
              <div className="w-0.5 h-6 bg-[#e5e2e0] my-1 relative overflow-hidden">
                <motion.div
                  initial={{ y: -24 }}
                  animate={{ y: 24 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  className="w-full h-3 bg-[#574fff]"
                />
              </div>

              {/* Automated Action Badges */}
              <div className="grid grid-cols-2 gap-2 w-full">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.25, ...framerSpring }}
                  className="p-2 rounded-lg bg-[#f9f6f4] border border-[#e5e2e0] text-center"
                >
                  <span className="text-[11px] font-semibold text-[#282628] flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#109356]" /> Strict Types
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.35, ...framerSpring }}
                  className="p-2 rounded-lg bg-[#f9f6f4] border border-[#e5e2e0] text-center"
                >
                  <span className="text-[11px] font-semibold text-[#282628] flex items-center justify-center gap-1">
                    <Zap className="w-3 h-3 text-[#574fff]" /> 99.4% Speed
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Bottom Content */}
            <div>
              <h3 className="text-[22px] font-bold text-[#282628] tracking-normal mb-2 font-['Host_Grotesk',sans-serif]">
                Zero Tech Debt Architecture
              </h3>
              <p className="text-[15px] font-medium text-[#58585e] leading-[1.5]">
                Strict TypeScript interfaces, automated CI/CD checks, and modular architectures ensure your software scales seamlessly.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Direct Senior Architect Access */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15, margin: '-30px' }}
            transition={{ ...framerSpring, delay: 0.24 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="rounded-2xl p-6 sm:p-7 bg-[#f9f6f4] border border-[#e5e2e0] flex flex-col justify-between hover:border-[#282628]/25 hover:shadow-lg transition-all group"
          >
            {/* Inner Visual Widget Tile (Shared Slack Channel & Architect Sync) */}
            <div className="rounded-xl border border-[#e5e2e0] bg-white p-4 sm:p-5 mb-6 min-h-[220px] flex flex-col justify-between shadow-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[#e5e2e0]">
                <span className="text-xs font-bold text-[#282628] flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#574fff]" /> Shared Slack Connect
                </span>
                <span className="text-[11px] font-semibold text-[#109356] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Direct Access
                </span>
              </div>

              {/* Task 1 */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.2 }}
                className="p-2.5 rounded-lg bg-[#f9f6f4] border border-[#e5e2e0]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#282628]">Lead Architect Sync</span>
                  <span className="text-[10px] font-mono text-[#58585e]">Daily Async &amp; Demos</span>
                </div>
              </motion.div>

              {/* Task 2 */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.3 }}
                className="p-2.5 rounded-lg bg-[#f9f6f4] border border-[#e5e2e0]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#282628]">PR Review &amp; Staging Deploy</span>
                  <span className="text-[10px] font-mono text-[#109356] font-semibold">Ready for Review</span>
                </div>
              </motion.div>

              {/* Avatars */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-medium text-[#58585e]">Senior Solutions Engineers</span>
                <div className="flex -space-x-1.5">
                  <img
                    className="w-5 h-5 rounded-full ring-2 ring-white object-cover"
                    src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120"
                    alt="Solutions Architect"
                  />
                  <img
                    className="w-5 h-5 rounded-full ring-2 ring-white object-cover"
                    src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120"
                    alt="Lead Engineer"
                  />
                  <img
                    className="w-5 h-5 rounded-full ring-2 ring-white object-cover"
                    src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=120"
                    alt="DevOps Lead"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Content */}
            <div>
              <h3 className="text-[22px] font-bold text-[#282628] tracking-normal mb-2 font-['Host_Grotesk',sans-serif]">
                Direct Senior Architect Access
              </h3>
              <p className="text-[15px] font-medium text-[#58585e] leading-[1.5]">
                No junior intermediaries or account managers. You collaborate directly with principal engineers via private Slack and GitHub.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
