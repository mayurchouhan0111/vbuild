import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Mail, Phone, ExternalLink } from 'lucide-react';
import { framerSpring } from './ScrollReveal';
import { Logo } from './Logo';

interface FooterProps {
  onOpenTelegramStatus?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTelegramStatus }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f9f6f4] border-t border-[#e5e2e0] text-[#58585e] py-16 sm:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2, margin: '-30px' }}
          transition={framerSpring}
          className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-[#e5e2e0]"
        >
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-2.5 group">
              <Logo size="lg" />
            </a>
            <p className="text-sm font-medium text-[#58585e] max-w-sm leading-relaxed">
              Elite digital product engineering agency. We build high-performance web platforms, cross-platform Flutter mobile apps, and autonomous AI systems with 100% intellectual property ownership.
            </p>
            <div className="space-y-1 text-xs font-medium text-[#282628]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#109356]" />
                <span>Sprint Capacity Available (14-Day Delivery)</span>
              </div>
              <div className="flex items-center gap-2 text-[#58585e]">
                <Mail className="w-3.5 h-3.5 text-[#574fff]" />
                <a href="mailto:hello@vbuild.shop" className="hover:text-[#282628] transition-colors">
                  hello@vbuild.shop
                </a>
              </div>
              <div className="flex items-center gap-2 text-[#58585e]">
                <Phone className="w-3.5 h-3.5 text-[#109356]" />
                <a href="https://wa.me/916263850508" target="_blank" rel="noopener noreferrer" className="hover:text-[#282628] transition-colors">
                  +91 6263850508
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Column 1 */}
          <div>
            <h4 className="text-sm font-bold text-[#282628] mb-4 font-['Host_Grotesk',sans-serif]">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><a href="#services" className="hover:text-[#282628] transition-colors">Web Development</a></li>
              <li><a href="#services" className="hover:text-[#282628] transition-colors">Mobile Apps (Flutter)</a></li>
              <li><a href="#services" className="hover:text-[#282628] transition-colors">SaaS &amp; Cloud Systems</a></li>
              <li><a href="#services" className="hover:text-[#282628] transition-colors">AI &amp; RAG Pipelines</a></li>
              <li><a href="#services" className="hover:text-[#282628] transition-colors">UI/UX Design Systems</a></li>
            </ul>
          </div>

          {/* Navigation Column 2 */}
          <div>
            <h4 className="text-sm font-bold text-[#282628] mb-4 font-['Host_Grotesk',sans-serif]">
              Showcase
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><a href="#projects" className="hover:text-[#282628] transition-colors">Aura Social App</a></li>
              <li><a href="#projects" className="hover:text-[#282628] transition-colors">Synapse AI Engine</a></li>
              <li><a href="#projects" className="hover:text-[#282628] transition-colors">ArenaX SaaS Booking</a></li>
              <li><a href="#projects" className="hover:text-[#282628] transition-colors">CyberShield IPDR</a></li>
              <li><a href="#testimonials" className="hover:text-[#282628] transition-colors">Client Reviews</a></li>
            </ul>
          </div>

          {/* Navigation Column 3 */}
          <div>
            <h4 className="text-sm font-bold text-[#282628] mb-4 font-['Host_Grotesk',sans-serif]">
              Engage VBUILD
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><a href="#contact" className="text-[#574fff] font-bold hover:underline">Request Custom Quote</a></li>
              <li><a href="#pricing" className="hover:text-[#282628] transition-colors">Sprint MVP Package</a></li>
              <li><a href="#pricing" className="hover:text-[#282628] transition-colors">Dedicated Squad</a></li>
              <li><a href="#faq" className="hover:text-[#282628] transition-colors">Engineering FAQ</a></li>
              {onOpenTelegramStatus && (
                <li>
                  <button
                    onClick={onOpenTelegramStatus}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-md bg-[#574fff]/10 text-[#574fff] hover:bg-[#574fff]/20 transition-colors cursor-pointer"
                  >
                    <span>⚡ Bot: @Vbuildbot</span>
                  </button>
                </li>
              )}
            </ul>
          </div>
        </motion.div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div>
            &copy; {new Date().getFullYear()} VBUILD (vbuild.shop). All rights reserved. 100% Code &amp; IP Ownership.
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#282628] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#282628] transition-colors">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white border border-[#e5e2e0] hover:border-[#282628] text-[#282628] transition-all cursor-pointer flex items-center justify-center shadow-2xs hover:scale-105 active:scale-95"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
