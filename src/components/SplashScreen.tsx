import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { framerSpring } from './ScrollReveal';
import { VBuildEmblem } from './Logo';

interface SplashScreenProps {
  onComplete?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'entering' | 'lifting' | 'finished'>('entering');

  useEffect(() => {
    // Prevent background scrolling while intro is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Sequence timing matching Framer reference
    const liftTimer = setTimeout(() => {
      setStage('lifting');
    }, 1500);

    const finishTimer = setTimeout(() => {
      setStage('finished');
      document.body.style.overflow = originalOverflow;
      onComplete?.();
    }, 2350);

    return () => {
      clearTimeout(liftTimer);
      clearTimeout(finishTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [onComplete]);

  if (stage === 'finished') {
    return null;
  }

  const letters = ['V', 'B', 'U', 'I', 'L', 'D'];

  return (
    <AnimatePresence>
      <motion.div
        key="vbuild-framer-loader"
        initial={{ y: '0%' }}
        animate={stage === 'lifting' ? { y: '-100%' } : { y: '0%' }}
        transition={{
          duration: 0.85,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f9f6f4] select-none pointer-events-auto overflow-hidden"
        style={{ willChange: 'transform' }}
      >
        {/* Ambient Warm Radial Flare */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-[#574fff]/12 via-[#ffb031]/8 to-transparent rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
          {/* VBUILD Logo Icon with Spring Entrance */}
          <motion.div
            initial={{ opacity: 0.001, y: 50, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              ...framerSpring,
              delay: 0.1,
            }}
            className="mb-6 flex items-center justify-center drop-shadow-xl"
          >
            <VBuildEmblem sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
          </motion.div>

          {/* Exact Framer "Anton" Typography with Blur Stagger */}
          <h1
            className="font-['Anton',sans-serif] uppercase tracking-[-0.02em] text-[76px] sm:text-[110px] md:text-[136px] text-[#282628] leading-[0.95] flex items-center justify-center overflow-hidden"
            style={{
              fontFamily: '"Anton", sans-serif',
            }}
          >
            {letters.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{
                  opacity: 0.001,
                  filter: 'blur(10px)',
                  y: 80,
                }}
                animate={{
                  opacity: 1,
                  filter: 'blur(0px)',
                  y: 0,
                }}
                transition={{
                  type: 'spring',
                  damping: 26,
                  stiffness: 220,
                  delay: 0.2 + idx * 0.07,
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            ))}
          </h1>

          {/* Subtitle indicator */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ delay: 0.75, duration: 0.4 }}
            className="mt-4 text-xs tracking-widest uppercase font-semibold text-[#58585e] flex items-center gap-2"
          >
            <span>Product Engineering Agency</span>
            <span className="w-1 h-1 rounded-full bg-[#574fff]" />
            <span className="text-[#574fff]">vbuild.shop</span>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
