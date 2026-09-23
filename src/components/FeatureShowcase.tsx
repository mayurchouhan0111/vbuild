import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Layers, 
  Workflow, 
  Zap, 
  CheckCircle2, 
  ArrowUpRight, 
  Sliders, 
  Share2,
  Smartphone,
  Globe,
  Bot,
  ShieldCheck,
  Cpu,
  Code2,
  Terminal,
  Database
} from 'lucide-react';
import { framerSpring } from './ScrollReveal';

const tabs = [
  {
    id: 'web',
    name: 'Web Platforms & SaaS',
    desc: 'High-performance Next.js 15 platforms, multi-tenant SaaS architectures, and Stripe billing pipelines engineered for sub-second speeds.',
  },
  {
    id: 'mobile',
    name: 'Flutter & Native Mobile',
    desc: 'iOS & Android mobile apps engineered with pixel-perfect UI, 60fps fluid animations, and real-time offline-first sync.',
  },
  {
    id: 'ai',
    name: 'AI Agents & Automation',
    desc: 'Custom RAG pipelines, autonomous LLM agents, vector semantic search, and CRM workflow automation that scale operations.',
  },
];

const lifecycleFeatures = [
  {
    title: 'Blueprint & Architecture',
    desc: 'System architecture diagrams, database schemas, API contracts, and interactive Figma prototypes in days 1-3.',
    icon: Layers,
  },
  {
    title: 'UI/UX Design Systems',
    desc: 'Bespoke design systems, micro-interactions, dark/light tokens, and accessible WCAG-compliant components.',
    icon: Sliders,
  },
  {
    title: 'High-Velocity Sprints',
    desc: 'Senior engineers writing clean TypeScript, Flutter, and Python with automated CI/CD and daily staging builds.',
    icon: Code2,
  },
  {
    title: 'QA & Security Audits',
    desc: 'Automated unit tests, OWASP vulnerability scans, pen-testing, and Core Web Vitals optimization.',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Deployment',
    desc: 'Zero-downtime releases to AWS, Vercel, or GCP with automated Docker pipelines and monitoring.',
    icon: Zap,
  },
  {
    title: '30-Day Launch Warranty',
    desc: 'Complete IP repository transfer, deployment keys handover, and 30 days of comprehensive post-launch warranty.',
    icon: CheckCircle2,
  },
];

export const FeatureShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState('web');

  return (
    <section id="services" className="py-14 sm:py-24 md:py-28 bg-[#f9f6f4] relative border-t border-[#e5e2e0] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* --- Part 1: Core Engineering Services --- */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={framerSpring}
            className="text-[28px] xs:text-[32px] sm:text-[36px] font-bold text-[#282628] font-['Host_Grotesk',sans-serif]"
          >
            Engineering Services That Scale
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={{ ...framerSpring, delay: 0.08 }}
            className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[18px] text-[#58585e] leading-[1.5] font-medium"
          >
            We build production-ready digital products with senior engineering rigor, high-velocity sprints, and zero technical debt.
          </motion.p>
        </div>

        {/* Tab Controls Pill - Horizontal scroll friendly on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ ...framerSpring, delay: 0.12 }}
          className="flex justify-start sm:justify-center mb-8 sm:mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
        >
          <div className="inline-flex p-1 sm:p-1.5 rounded-full bg-white border border-[#e5e2e0] shadow-xs shrink-0 mx-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
                  activeTab === tab.id
                    ? 'bg-[#282628] text-[#fcfbfa] shadow-xs'
                    : 'text-[#58585e] hover:text-[#282628]'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content Display Container with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15, margin: '-40px' }}
          transition={framerSpring}
          className="rounded-2xl border border-[#e5e2e0] bg-white p-5 sm:p-8 md:p-10 shadow-lg shadow-[#282628]/4 mb-16 sm:mb-24 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {activeTab === 'web' && (
              <motion.div
                key="web"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-3 sm:space-y-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#574fff] bg-[#574fff]/10">
                    Web &amp; SaaS Systems
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                    Next.js &amp; Cloud Platforms
                  </h3>
                  <p className="text-[#58585e] text-sm sm:text-base leading-relaxed font-medium">
                    We engineer high-speed SaaS architectures with Next.js 15, PostgreSQL, automated billing, and microservice backends.
                  </p>
                  <div className="pt-2 space-y-2 text-xs font-medium text-[#282628]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#109356] shrink-0" />
                      <span>Sub-100ms Core Web Vitals &amp; Server-Side Rendering</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#109356] shrink-0" />
                      <span>Turnkey Stripe Billing, Multi-Tenancy &amp; RBAC Auth</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-xl border border-[#e5e2e0] bg-[#f9f6f4] p-4 sm:p-6 shadow-2xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#e5e2e0]">
                    <span className="text-xs font-bold text-[#282628]">Featured Web Platforms</span>
                    <span className="text-[11px] sm:text-xs font-mono text-[#109356] font-semibold">100% Code Delivered</span>
                  </div>
                  <div className="space-y-2.5 sm:space-y-3 mt-3 sm:mt-4">
                    {[
                      { name: 'ArenaX SaaS Booking Platform', metric: '$4.2M GMV', tech: 'Next.js 15 • Stripe', status: 'Scale' },
                      { name: 'CyberShield IPDR Security Suite', metric: '500GB+ Daily Logs', tech: 'Python • Elastic', status: 'Enterprise' },
                      { name: 'Apex Logistics Analytics', metric: '99.99% Uptime', tech: 'React • AWS Lambda', status: 'Production' },
                    ].map((c) => (
                      <div key={c.name} className="p-3 rounded-lg bg-white border border-[#e5e2e0] flex items-center justify-between text-xs gap-2">
                        <div className="min-w-0">
                          <div className="font-bold text-[#282628] truncate">{c.name}</div>
                          <div className="text-[#58585e] text-[11px] truncate">{c.tech}</div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-[#109356] font-bold block">{c.metric}</span>
                          <div className="text-[10px] text-[#58585e]">{c.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'mobile' && (
              <motion.div
                key="mobile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-3 sm:space-y-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-cyan-700 bg-cyan-50">
                    Flutter &amp; Mobile Ecosystems
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                    60fps iOS &amp; Android Apps
                  </h3>
                  <p className="text-[#58585e] text-sm sm:text-base leading-relaxed font-medium">
                    Native mobile performance from a single, clean Dart codebase. We architect offline-first data caching and real-time WebSockets.
                  </p>
                  <div className="pt-2 space-y-2 text-xs font-medium text-[#282628]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#109356] shrink-0" />
                      <span>60fps gesture-driven animations &amp; fluid haptics</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#109356] shrink-0" />
                      <span>App Store &amp; Google Play Store release management</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-xl border border-[#e5e2e0] bg-[#f9f6f4] p-4 sm:p-6 shadow-2xs">
                  <div className="flex justify-between items-center mb-3 sm:mb-4 gap-2">
                    <span className="text-xs font-bold text-[#282628] truncate">Aura Social Mobile App Case Study</span>
                    <span className="text-[11px] sm:text-xs font-mono font-bold text-[#109356] shrink-0">+340% Retention</span>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-lg bg-white border border-[#e5e2e0] space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#282628]">Concurrent Active Users</span>
                      <span className="font-mono text-[#574fff] font-bold">50,000+ DAU</span>
                    </div>
                    <div className="w-full bg-[#f9f6f4] h-2 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full w-[85%]" />
                    </div>
                    <div className="flex justify-between text-[10px] sm:text-[11px] text-[#58585e]">
                      <span>Latency: 42ms</span>
                      <span>Crash-free: 99.94%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'ai' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-3 sm:space-y-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-purple-700 bg-purple-50">
                    AI &amp; Neural Workflows
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                    Autonomous AI Agents &amp; RAG
                  </h3>
                  <p className="text-[#58585e] text-sm sm:text-base leading-relaxed font-medium">
                    We build domain-specific LLM workflows, vector database embeddings, and autonomous agent loops that eliminate manual operational bottlenecks.
                  </p>
                  <div className="pt-2 space-y-2 text-xs font-medium text-[#282628]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#109356] shrink-0" />
                      <span>Custom Retrieval-Augmented Generation (RAG) Pipelines</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#109356] shrink-0" />
                      <span>Automated Document Parsing &amp; Semantic Search</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-xl border border-[#e5e2e0] bg-[#f9f6f4] p-4 sm:p-6 shadow-2xs">
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="p-3 sm:p-3.5 rounded-lg bg-white border border-[#e5e2e0] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">
                          RAG
                        </div>
                        <span className="text-xs font-bold text-[#282628] truncate">Synapse AI Talent Analytics</span>
                      </div>
                      <span className="text-[10px] sm:text-[11px] text-[#109356] font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shrink-0">10M+ Docs</span>
                    </div>

                    <div className="p-3 sm:p-3.5 rounded-lg bg-white border border-[#e5e2e0] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#574fff]/10 text-[#574fff] flex items-center justify-center font-bold text-xs shrink-0">
                          LLM
                        </div>
                        <span className="text-xs font-bold text-[#282628] truncate">Latency Reduction via Streaming</span>
                      </div>
                      <span className="text-[10px] sm:text-[11px] text-[#109356] font-mono font-bold shrink-0">-72% Latency</span>
                    </div>

                    <div className="p-3 sm:p-3.5 rounded-lg bg-white border border-[#e5e2e0] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-xs shrink-0">
                          SYNC
                        </div>
                        <span className="text-xs font-bold text-[#282628] truncate">Vector Embedding Sync (Pinecone)</span>
                      </div>
                      <span className="text-[10px] sm:text-[11px] text-[#109356] font-semibold shrink-0">Real-Time</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* --- Part 2: End-to-End Product Lifecycle --- */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={framerSpring}
            className="text-[28px] xs:text-[32px] sm:text-[36px] font-bold text-[#282628] font-['Host_Grotesk',sans-serif]"
          >
            Engineering Process, Measured Clearly
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={{ ...framerSpring, delay: 0.08 }}
            className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[18px] text-[#58585e] leading-[1.5] font-medium"
          >
            From architecture blueprints to zero-downtime production deployment, every sprint is engineered for transparency and speed.
          </motion.p>
        </div>

        {/* 6-Card Feature Grid with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {lifecycleFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15, margin: '-30px' }}
                transition={{ ...framerSpring, delay: (idx % 3) * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="p-5 sm:p-7 rounded-2xl bg-white border border-[#e5e2e0] shadow-xs hover:border-[#574fff]/40 hover:shadow-lg transition-all group"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#f9f6f4] border border-[#e5e2e0] text-[#574fff] flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-[#574fff] group-hover:text-white transition-colors shadow-2xs">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#282628] mb-1.5 sm:mb-2 font-['Host_Grotesk',sans-serif]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#58585e] leading-[1.5]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
