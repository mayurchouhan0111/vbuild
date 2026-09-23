import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { BentoGrid } from './components/BentoGrid';
import { FeatureShowcase } from './components/FeatureShowcase';
import { SocialProof } from './components/SocialProof';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { TrialModal } from './components/TrialModal';
import { SplashScreen } from './components/SplashScreen';
import { ContactSection } from './components/ContactSection';
import { TelegramStatusModal } from './components/TelegramStatusModal';
import { EngagementPopup } from './components/EngagementPopup';

export function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [telegramModalOpen, setTelegramModalOpen] = useState(false);
  const [selectedPlanForTrial, setSelectedPlanForTrial] = useState('Professional Plan');

  // Splash Screen State (active on page load)
  const [splashActive, setSplashActive] = useState<boolean>(true);
  const [splashKey, setSplashKey] = useState<number>(1);

  const handleOpenDemo = () => {
    setDemoModalOpen(true);
  };

  const handleOpenTrial = (planName: string = 'Professional Plan') => {
    setSelectedPlanForTrial(planName);
    setTrialModalOpen(true);
  };

  const handleSelectPlan = (planName: string) => {
    setSelectedPlanForTrial(planName);
    setTrialModalOpen(true);
  };

  const handleReplaySplash = () => {
    setSplashKey((prev) => prev + 1);
    setSplashActive(true);
  };

  return (
    <div className="min-h-screen bg-[#f9f6f4] text-[#282628] flex flex-col selection:bg-[#574fff] selection:text-white overflow-x-hidden font-['Host_Grotesk',sans-serif]">
      {/* 0. Fullscreen Preloader / Splash Screen */}
      <AnimatePresence>
        {splashActive && (
          <SplashScreen
            key={splashKey}
            onComplete={() => setSplashActive(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Page Content revealed as loader lifts */}
      <div className="flex flex-col min-h-screen">
        {/* 1. Floating Glassmorphic Navbar */}
        <Navbar onBookDemo={handleOpenDemo} onGetTrial={() => handleOpenTrial('Sprint MVP Package')} />

        {/* Main Content Sections */}
        <main className="flex-1">
          {/* 2. Hero Section */}
          <Hero onBookDemo={handleOpenDemo} onGetTrial={() => handleOpenTrial('Sprint MVP Package')} />

          {/* 3. Logo Marquee / Tech Partners */}
          <Marquee />

          {/* 4. Core Value Proposition Bento-Grid ("Why Choose VBUILD?") */}
          <BentoGrid />

          {/* 5. Feature Showcase ("Engineering Services That Scale" & "Engineering Process") */}
          <FeatureShowcase />

          {/* 6. Metric Proof & Social Proof Testimonials */}
          <SocialProof />

          {/* 7. Pricing Matrix Section ("Transparent Engagement Models") */}
          <Pricing onSelectPlan={handleSelectPlan} />

          {/* 8. Dedicated Quote & Lead Contact Section (Telegram Bot Synced) */}
          <ContactSection />

          {/* 9. Expandable FAQ Accordion */}
          <FAQ />

          {/* 10. High-Impact Pre-Footer CTA Banner */}
          <CtaBanner onBookDemo={handleOpenDemo} onGetTrial={() => handleOpenTrial('Sprint MVP Package')} />
        </main>

        {/* 11. Multi-Column Footer with Telegram Status trigger */}
        <Footer onOpenTelegramStatus={() => setTelegramModalOpen(true)} />
      </div>

      {/* Replay Intro Floating Button */}
      <button
        onClick={handleReplaySplash}
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-white/95 border border-[#e5e2e0] hover:border-[#282628] text-[#282628] text-[11px] sm:text-xs font-semibold shadow-lg backdrop-blur-xl flex items-center gap-1.5 sm:gap-2 hover:scale-105 active:scale-95 transition-all group cursor-pointer"
        aria-label="Replay intro splash screen animation"
      >
        <Play className="w-3 h-3 text-[#574fff] fill-[#574fff] group-hover:scale-110 transition-transform" />
        <span>Replay Intro</span>
      </button>

      {/* Interactive Modals & Lead Systems */}
      <DemoModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
      <TrialModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
        initialPlan={selectedPlanForTrial}
      />
      <TelegramStatusModal
        isOpen={telegramModalOpen}
        onClose={() => setTelegramModalOpen(false)}
      />

      {/* Subtle Engagement Floating Popup (After 22s) */}
      <EngagementPopup onOpenDetailedModal={handleOpenDemo} />
    </div>
  );
}

export default App;
