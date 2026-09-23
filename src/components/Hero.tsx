import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Star, TrendingUp, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { framerSpring } from './ScrollReveal';

interface HeroProps {
  onBookDemo: () => void;
  onGetTrial: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookDemo, onGetTrial }) => {
  const [selectedMetric, setSelectedMetric] = useState<'revenue' | 'speed' | 'shipped'>('revenue');
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Continuous Scroll Parallax transforms
  const mockupRotateX = useTransform(smoothProgress, [0, 0.6], [6, 0]);
  const mockupScale = useTransform(smoothProgress, [0, 0.6], [0.97, 1.01]);
  const mockupY = useTransform(smoothProgress, [0, 0.6], [0, -25]);
  const floatBadgeLeftY = useTransform(smoothProgress, [0, 1], [0, -60]);
  const floatBadgeRightY = useTransform(smoothProgress, [0, 1], [0, -90]);
  const bgGlowY = useTransform(smoothProgress, [0, 1], [0, 100]);

  return (
    <section ref={heroRef} className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 md:pt-20 md:pb-28 overflow-x-clip bg-[#f9f6f4]">
      {/* Subtle radial warmth in background with scroll shift */}
      <motion.div
        style={{ y: bgGlowY }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] md:w-[700px] h-[300px] sm:h-[450px] bg-gradient-to-tr from-[#574fff]/12 via-[#ffb031]/8 to-transparent rounded-full blur-[90px] sm:blur-[120px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* 1. Review Social Proof Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 rounded-full bg-white border border-[#e5e2e0] shadow-xs mb-6 sm:mb-8 max-w-full flex-wrap justify-center"
        >
          {/* Overlapping Client Avatars */}
          <div className="flex -space-x-2 overflow-hidden shrink-0">
            <img
              className="inline-block h-5 w-5 sm:h-6 sm:w-6 rounded-full ring-2 ring-white object-cover"
              src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120"
              alt="Sarah Jenkins VP of Product"
            />
            <img
              className="inline-block h-5 w-5 sm:h-6 sm:w-6 rounded-full ring-2 ring-white object-cover"
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120"
              alt="David Chen CEO Aura"
            />
            <img
              className="inline-block h-5 w-5 sm:h-6 sm:w-6 rounded-full ring-2 ring-white object-cover"
              src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=120"
              alt="Vikram Malhotra CSO"
            />
          </div>

          {/* 5 Gold Stars */}
          <div className="flex items-center gap-0.5 text-[#ffb031] shrink-0">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#ffb031]" />
            ))}
          </div>

          <span className="text-[11px] sm:text-xs font-semibold text-[#282628] truncate">
            50+ Shipped Apps • 100% IP Ownership
          </span>
        </motion.div>

        {/* 2. Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-[34px] xs:text-[40px] sm:text-[54px] md:text-[68px] font-bold text-[#282628] leading-[1.12] sm:leading-[1.14] tracking-[-0.025em] font-['Host_Grotesk',sans-serif] max-w-4xl mx-auto px-1"
        >
          Build World-Class Web, Mobile &amp; AI Products from One Spot!
        </motion.h1>

        {/* 3. Subtitle Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-4 sm:mt-5 text-sm sm:text-base md:text-[19px] font-medium leading-[1.5] text-[#58585e] max-w-2xl mx-auto px-2"
        >
          VBUILD is an elite product engineering agency delivering high-performance Next.js platforms, 60fps Flutter mobile apps, and autonomous AI systems with zero tech debt.
        </motion.p>

        {/* 4. Action Buttons (Compound Dark Pill + Text Arrow Link) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-6 px-3"
        >
          {/* Primary Compound Button */}
          <button
            onClick={onGetTrial}
            className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 pl-5 pr-2 py-2 sm:py-2.5 rounded-full bg-[#282628] hover:bg-[#3d3a3d] text-[#fcfbfa] font-medium text-sm sm:text-[15px] shadow-sm transition-all duration-200 cursor-pointer group active:scale-98"
          >
            <span>Start Your Project (Sprint Blueprint)</span>
            <div className="w-8 h-8 rounded-full bg-[#fcfbfa] text-[#282628] flex items-center justify-center shrink-0 shadow-xs">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          {/* Secondary Text Link */}
          <button
            onClick={onBookDemo}
            className="inline-flex items-center gap-2 py-2 sm:py-3 text-sm sm:text-[15px] font-semibold text-[#282628] hover:text-[#574fff] transition-colors cursor-pointer group"
          >
            <span>Book a Strategy Call</span>
            <ArrowRight className="w-4 h-4 text-[#282628] group-hover:text-[#574fff] group-hover:translate-x-1 transition-all" />
          </button>
        </motion.div>

        {/* 5. Central High-Def Interactive Dashboard Mockup Card with 3D Scroll Parallax */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...framerSpring, delay: 0.35 }}
          style={{
            rotateX: mockupRotateX,
            scale: mockupScale,
            y: mockupY,
            transformPerspective: 1200,
          }}
          className="mt-10 sm:mt-16 md:mt-18 relative max-w-5xl mx-auto will-change-transform"
        >
          {/* Floating Parallax Badge Left (Desktop) */}
          <motion.div
            style={{ y: floatBadgeLeftY }}
            className="hidden lg:flex absolute -left-8 top-16 z-20 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#e5e2e0] shadow-lg shadow-[#282628]/8 text-left pointer-events-none"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#109356] border border-emerald-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#109356]" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-[#282628]">Code Ownership</div>
              <div className="text-[10px] text-[#109356] font-semibold">100% IP &amp; Repos Transferred</div>
            </div>
          </motion.div>

          {/* Floating Parallax Badge Right (Desktop) */}
          <motion.div
            style={{ y: floatBadgeRightY }}
            className="hidden lg:flex absolute -right-8 bottom-20 z-20 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#e5e2e0] shadow-lg shadow-[#282628]/8 text-left pointer-events-none"
          >
            <div className="w-8 h-8 rounded-xl bg-[#574fff]/10 text-[#574fff] border border-[#574fff]/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-[#282628]">Average Delivery</div>
              <div className="text-[10px] text-[#574fff] font-semibold">14-Day Production Sprints</div>
            </div>
          </motion.div>

          <div className="rounded-2xl border border-[#e5e2e0] bg-white p-3 sm:p-5 shadow-xl shadow-[#282628]/8 relative overflow-hidden">
            {/* Dashboard Mockup Top Bar */}
            <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-[#e5e2e0] px-1 sm:px-2 gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5c2b]/80" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffb031]/80" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#109356]/80" />
                </div>
                <span className="ml-1.5 sm:ml-3 text-[11px] sm:text-xs font-mono font-medium text-[#58585e] truncate">
                  vbuild.shop/agency/cockpit
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold bg-emerald-50 text-[#109356] border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#109356] animate-pulse" />
                  <span className="hidden xs:inline">Sprints Active •</span> Verified
                </span>
              </div>
            </div>

            {/* Dashboard Inner Workspace */}
            <div className="pt-4 sm:pt-5 pb-1 sm:pb-2 px-1 sm:px-2 text-left">
              {/* Metric Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div
                  onClick={() => setSelectedMetric('revenue')}
                  className={`p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedMetric === 'revenue'
                      ? 'bg-[#f9f6f4] border-[#282628] shadow-xs'
                      : 'bg-white border-[#e5e2e0] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[#58585e] font-medium">
                    <span>Client Revenue Generated</span>
                    <span className="text-[#109356] font-semibold flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" /> +$25M+
                    </span>
                  </div>
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#282628] mt-1.5 sm:mt-2 font-['Host_Grotesk',sans-serif]">
                    $25.4M GMV
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#58585e] mt-1 font-medium">Across ArenaX, Synapse &amp; Aura</div>
                </div>

                <div
                  onClick={() => setSelectedMetric('speed')}
                  className={`p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedMetric === 'speed'
                      ? 'bg-[#f9f6f4] border-[#282628] shadow-xs'
                      : 'bg-white border-[#e5e2e0] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[#58585e] font-medium">
                    <span>Avg Lighthouse Score</span>
                    <span className="text-[#109356] font-semibold flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" /> Sub-100ms
                    </span>
                  </div>
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#282628] mt-1.5 sm:mt-2 font-['Host_Grotesk',sans-serif]">
                    99.4%
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#58585e] mt-1 font-medium">Zero Cumulative Layout Shift</div>
                </div>

                <div
                  onClick={() => setSelectedMetric('shipped')}
                  className={`p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedMetric === 'shipped'
                      ? 'bg-[#f9f6f4] border-[#282628] shadow-xs'
                      : 'bg-white border-[#e5e2e0] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[#58585e] font-medium">
                    <span>Shipped Products</span>
                    <span className="text-[#109356] font-semibold flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3" /> 100% On-Time
                    </span>
                  </div>
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#282628] mt-1.5 sm:mt-2 font-['Host_Grotesk',sans-serif]">
                    50+ Platforms
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#58585e] mt-1 font-medium">Web, Flutter iOS/Android &amp; AI</div>
                </div>
              </div>

              {/* Chart Visual Simulation */}
              <div className="p-3.5 sm:p-5 rounded-xl bg-[#f9f6f4] border border-[#e5e2e0]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 sm:mb-4">
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#282628]">High-Velocity Sprint Burndown &amp; Releases</h4>
                    <p className="text-[11px] sm:text-xs text-[#58585e]">Continuous deployment pipeline across React, Flutter, and Python AI backends</p>
                  </div>
                  <span className="self-start sm:self-auto text-[10px] sm:text-xs font-mono font-medium text-[#282628] bg-white px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-[#e5e2e0]">
                    14-Day Cycle
                  </span>
                </div>

                {/* SVG Visual Wave with Gradient */}
                <div className="h-36 sm:h-48 md:h-52 w-full relative flex items-end">
                  <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="vbuildHeroGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#574fff" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#574fff" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,170 C100,160 150,110 240,125 C320,138 380,80 480,95 C560,110 620,40 720,45 C760,48 780,25 800,20 L800,200 L0,200 Z"
                      fill="url(#vbuildHeroGrad)"
                    />
                    <path
                      d="M0,170 C100,160 150,110 240,125 C320,138 380,80 480,95 C560,110 620,40 720,45 C760,48 780,25 800,20"
                      fill="none"
                      stroke="#574fff"
                      strokeWidth="3.5"
                    />
                    {/* Pulsing indicator node */}
                    <circle cx="720" cy="45" r="5" fill="#574fff" />
                    <circle cx="720" cy="45" r="9" fill="#574fff" opacity="0.3" className="animate-ping" />
                  </svg>

                  {/* Floating Tooltip in Chart */}
                  <div className="absolute top-2 sm:top-4 right-4 sm:right-28 bg-[#282628] text-[#fcfbfa] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-semibold shadow-md pointer-events-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#109356]" />
                    <span>Sprint Milestone: Zero Bugs</span>
                  </div>
                </div>

                {/* Chart Bottom Labels */}
                <div className="flex justify-between text-[9px] xs:text-[10px] sm:text-[11px] text-[#58585e] font-mono mt-2 sm:mt-3 pt-2 border-t border-[#e5e2e0] overflow-x-auto gap-2">
                  <span>Scope</span>
                  <span>Architecture</span>
                  <span>Sprint Code</span>
                  <span>QA Audits</span>
                  <span>Launch</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
