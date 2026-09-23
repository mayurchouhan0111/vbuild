import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Phone, Mail, Sparkles, ShieldCheck } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';

interface NavbarProps {
  onBookDemo: () => void;
  onGetTrial: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookDemo, onGetTrial }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 20);
    });
  }, [scrollY]);

  // Lock body scroll when mobile menu is open to prevent background shifting
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Scroll Progress Bar at very top of screen */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#574fff] via-[#8c85ff] to-[#574fff] origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-2.5 sm:pt-3 pb-2">
        <div
          className={`flex items-center justify-between px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-[#fcfbfa]/95 backdrop-blur-md border border-[#282628]/15 shadow-md shadow-[#282628]/5'
              : 'bg-[#f9f6f4]/90 backdrop-blur-sm border border-[#e5e2e0] shadow-xs'
          }`}
        >
          {/* Brand Logo - Bespoke Professional Identity */}
          <a href="#" className="flex items-center gap-2 group cursor-pointer">
            <Logo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#58585e]">
            <a href="#services" className="hover:text-[#282628] transition-colors">
              Services
            </a>
            <a href="#projects" className="hover:text-[#282628] transition-colors">
              Projects
            </a>
            <a href="#why-us" className="hover:text-[#282628] transition-colors">
              Why VBUILD
            </a>
            <a href="#testimonials" className="hover:text-[#282628] transition-colors">
              Reviews
            </a>
            <a href="#pricing" className="hover:text-[#282628] transition-colors">
              Engagements
            </a>
            <a href="#faq" className="hover:text-[#282628] transition-colors">
              FAQ
            </a>
            <a href="#contact" className="hover:text-[#574fff] text-[#574fff] font-semibold transition-colors flex items-center gap-1">
              <span>Quote</span>
            </a>
          </nav>

          {/* Right Action Buttons - Desktop & Tablet */}
          <div className="hidden sm:flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={onBookDemo}
              className="text-xs sm:text-sm font-semibold text-[#58585e] hover:text-[#282628] px-2.5 sm:px-3 py-2 transition-colors cursor-pointer"
            >
              Book Strategy Call
            </button>
            <button
              onClick={onGetTrial}
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium text-[#fcfbfa] bg-[#282628] hover:bg-[#3d3a3d] transition-all cursor-pointer shadow-xs active:scale-95 flex items-center gap-1.5 sm:gap-2 group"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-[#282628] hover:bg-black/5 active:scale-95 transition-all cursor-pointer focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Fully Mobile Responsive Drawer / Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#282628]/40 backdrop-blur-xs z-40 lg:hidden"
            />

            {/* Slide-down Drawer Container */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-full left-0 right-0 px-3 pt-1 z-50 lg:hidden max-w-lg mx-auto"
            >
              <div className="p-5 rounded-2xl bg-white border border-[#e5e2e0] shadow-2xl space-y-4">
                {/* Header inside drawer */}
                <div className="flex items-center justify-between pb-3 border-b border-[#e5e2e0]">
                  <Logo size="sm" />
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#109356] border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#109356] animate-pulse" />
                    Sprint Ready
                  </span>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col space-y-1 text-sm font-semibold text-[#282628]">
                  {[
                    { label: 'Engineering Services', href: '#services' },
                    { label: 'Featured Projects', href: '#projects' },
                    { label: 'Why VBUILD Architecture', href: '#why-us' },
                    { label: 'Client Reviews & GMV', href: '#testimonials' },
                    { label: 'Engagement Models & Pricing', href: '#pricing' },
                    { label: 'Frequently Asked Questions', href: '#faq' },
                    { label: 'Request Custom Quote', href: '#contact' },
                  ].map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3.5 py-2.5 rounded-xl hover:bg-[#f9f6f4] hover:text-[#574fff] transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#58585e]/60" />
                    </a>
                  ))}
                </nav>

                {/* Direct Action Buttons */}
                <div className="pt-3 border-t border-[#e5e2e0] flex flex-col gap-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onGetTrial();
                    }}
                    className="w-full py-3 rounded-full text-sm font-semibold text-[#fcfbfa] bg-[#282628] hover:bg-[#3d3a3d] transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98 shadow-xs"
                  >
                    <Sparkles className="w-4 h-4 text-[#8c85ff]" />
                    <span>Start a Project (Sprint Blueprint)</span>
                  </button>

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onBookDemo();
                    }}
                    className="w-full py-3 rounded-full text-sm font-semibold text-[#282628] border border-[#e5e2e0] bg-[#f9f6f4] hover:bg-white transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
                  >
                    <span>Book Strategy Call</span>
                  </button>

                  {/* Direct Contact Info Pill on Mobile */}
                  <div className="flex items-center justify-between pt-2 px-1 text-xs text-[#58585e]">
                    <a
                      href="mailto:hello@vbuild.shop"
                      className="flex items-center gap-1.5 hover:text-[#282628]"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#574fff]" />
                      <span>hello@vbuild.shop</span>
                    </a>
                    <a
                      href="https://wa.me/916263850508"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 hover:text-[#282628]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#109356]" />
                      <span>+91 6263850508</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
