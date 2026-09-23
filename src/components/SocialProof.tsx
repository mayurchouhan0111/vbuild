import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Star, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { framerSpring } from './ScrollReveal';

interface MetricItem {
  targetNumber: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
}

const metrics: MetricItem[] = [
  { targetNumber: 25.4, prefix: '$', suffix: 'M+', decimals: 1, label: 'Client Revenue & GMV' },
  { targetNumber: 99.4, prefix: '', suffix: '%', decimals: 1, label: 'Avg Lighthouse Speed' },
  { targetNumber: 14, prefix: '', suffix: ' Days', decimals: 0, label: 'Average MVP Sprint' },
  { targetNumber: 50, prefix: '', suffix: '+', decimals: 0, label: 'Global Tech Clients' },
];

const testimonials = [
  {
    quote: "VBUILD delivered our custom AI RAG pipeline in under 4 weeks. Their engineers wrote clean, well-tested code that cut our document processing latency by 72% and scaled to 10M+ documents with zero hiccups.",
    name: "Sarah Jenkins",
    role: "VP of Product @ Synapse AI",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
    project: "AI RAG Pipeline",
  },
  {
    quote: "We needed a 60fps Flutter mobile app with real-time WebSockets that could handle 50,000 concurrent active users. VBUILD exceeded every technical SLA and shipped to both App Store and Google Play on schedule.",
    name: "David Chen",
    role: "Founder & CEO @ Aura Social",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300",
    project: "Flutter iOS & Android",
  },
  {
    quote: "Their deep knowledge of Python data processing, automated cloud security, and elastic log architectures made VBUILD an invaluable engineering partner for our enterprise compliance platform.",
    name: "Vikram Malhotra",
    role: "Chief Security Officer @ CyberShield",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300",
    project: "IPDR Log Suite",
  },
];

const CounterNumber: React.FC<{ target: number; decimals?: number; prefix?: string; suffix: string }> = ({
  target,
  decimals = 0,
  prefix = '',
  suffix,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useSpring(count, { damping: 30, stiffness: 200 });

  useEffect(() => {
    if (isInView) {
      count.set(target);
    } else {
      count.set(0);
    }
  }, [isInView, count, target]);

  useEffect(() => {
    return rounded.onChange((latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`;
      }
    });
  }, [rounded, prefix, suffix, decimals]);

  return <span ref={ref}>{`${prefix}0${suffix}`}</span>;
};

export const SocialProof: React.FC = () => {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const current = testimonials[activeTestimonialIdx];

  const handleNext = () => {
    setActiveTestimonialIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-14 sm:py-24 md:py-28 bg-[#f9f6f4] border-t border-[#e5e2e0] relative overflow-hidden">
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
            Selected By 50+ High-Growth Tech Firms!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-40px' }}
            transition={{ ...framerSpring, delay: 0.08 }}
            className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[18px] text-[#58585e] leading-[1.5] font-medium"
          >
            Discover why venture-backed founders and technology leaders partner with VBUILD to engineer scalable web, mobile, and AI platforms.
          </motion.p>
        </div>

        {/* Highlighted Quote Testimonial Card with dynamic entrance on scroll */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2, margin: '-40px' }}
          transition={framerSpring}
          className="rounded-2xl border border-[#e5e2e0] bg-white p-5 sm:p-8 md:p-12 shadow-xl shadow-[#282628]/4 max-w-4xl mx-auto mb-10 sm:mb-16 relative"
        >
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-1 text-[#ffb031]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#ffb031]" />
              ))}
            </div>
            {/* Carousel navigation controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={handlePrev}
                className="w-8 h-8 rounded-full border border-[#e5e2e0] hover:border-[#282628] flex items-center justify-center text-[#58585e] hover:text-[#282628] transition-colors cursor-pointer active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-8 h-8 rounded-full border border-[#e5e2e0] hover:border-[#282628] flex items-center justify-center text-[#58585e] hover:text-[#282628] transition-colors cursor-pointer active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <blockquote className="text-base sm:text-xl md:text-2xl font-bold text-[#282628] leading-[1.35] font-['Host_Grotesk',sans-serif]">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[#e5e2e0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3">
              <img
                src={current.avatar}
                alt={current.name}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-[#e5e2e0] shrink-0"
              />
              <div>
                <div className="flex items-center gap-1.5 font-bold text-sm sm:text-base text-[#282628]">
                  <span>{current.name}</span>
                  <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#109356] fill-emerald-50 shrink-0" />
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[#58585e]">
                  {current.role}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-[11px] sm:text-xs font-semibold text-[#574fff] bg-[#574fff]/10 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-[#574fff]/20">
                {current.project}
              </span>
            </div>
          </div>
        </motion.div>

        {/* 4 Metric Counter Cards with Animated Counting on Scroll */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2, margin: '-30px' }}
              transition={{ ...framerSpring, delay: idx * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-4 sm:p-6 rounded-2xl bg-white border border-[#e5e2e0] text-center shadow-xs hover:shadow-md hover:border-[#282628]/25 transition-all"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#282628] tracking-tight font-['Host_Grotesk',sans-serif]">
                <CounterNumber
                  target={m.targetNumber}
                  decimals={m.decimals}
                  prefix={m.prefix}
                  suffix={m.suffix}
                />
              </div>
              <div className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm font-medium text-[#58585e] leading-snug">
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
