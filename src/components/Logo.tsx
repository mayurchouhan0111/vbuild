import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtext?: boolean;
  className?: string;
  inverse?: boolean;
}

export const VBuildEmblem: React.FC<{ sizeClass?: string; className?: string }> = ({
  sizeClass = 'w-9 h-9',
  className = '',
}) => {
  return (
    <div className={`relative ${sizeClass} shrink-0 select-none flex items-center justify-center ${className}`}>
      {/* 1. Ambient Breathing Radiant Aura (Living Light Field) */}
      <motion.div
        animate={{
          scale: [0.92, 1.12, 0.92],
          opacity: [0.4, 0.75, 0.4],
        }}
        transition={{
          duration: 3.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-[-4px] rounded-2xl bg-gradient-to-tr from-[#574FFF]/35 via-[#8C85FF]/25 to-[#38BDF8]/30 blur-md pointer-events-none"
      />

      {/* 2. Micro Levitation & Harmonic Tilt */}
      <motion.div
        animate={{
          y: [0, -1.8, 0],
          rotate: [0, 0.8, 0, -0.8, 0],
        }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative w-full h-full"
      >
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md overflow-hidden rounded-[12px]"
        >
          <defs>
            {/* Obsidian Chassis Gradient */}
            <linearGradient id="vbuild_bg" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="#18171A" />
              <stop offset="0.5" stopColor="#222026" />
              <stop offset="1" stopColor="#141316" />
            </linearGradient>

            {/* Left Dynamic Facet Gradient */}
            <linearGradient id="vbuild_left_facet" x1="11" y1="10" x2="21" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6C64FF" />
              <stop offset="0.6" stopColor="#574FFF" />
              <stop offset="1" stopColor="#3C34D6" />
            </linearGradient>

            {/* Right Dynamic Wing Gradient */}
            <linearGradient id="vbuild_right_facet" x1="23" y1="10" x2="33" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9E98FF" />
              <stop offset="0.55" stopColor="#574FFF" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>

            {/* Inner Border Linear Stroke */}
            <linearGradient id="vbuild_border_glow" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" stopOpacity="0.32" />
              <stop offset="0.5" stopColor="#8C85FF" stopOpacity="0.4" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.08" />
            </linearGradient>

            {/* Moving Light Specular Sweep Beam */}
            <linearGradient id="vbuild_sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Squircle Obsidian Frame with Precision Bevel */}
          <rect width="44" height="44" rx="12" fill="url(#vbuild_bg)" />
          <rect
            x="0.75"
            y="0.75"
            width="42.5"
            height="42.5"
            rx="11.25"
            stroke="url(#vbuild_border_glow)"
            strokeWidth="1.2"
          />

          {/* Micro Telemetry Indicator Dot with Radial Glow */}
          <circle cx="36.5" cy="7.5" r="1.6" fill="#574FFF" />
          <circle cx="36.5" cy="7.5" r="3.2" fill="#574FFF" opacity="0.25" />

          {/* Architectural 'V' Left Stem */}
          <path
            d="M11 11H17.2L20.8 26.5C21 27.3 20.5 28.1 19.7 28.3L17.5 28.9C16.8 29.1 16.1 28.7 15.9 28L11 11Z"
            fill="url(#vbuild_left_facet)"
          />

          {/* Left Stem Specular Ridge Highlight */}
          <path
            d="M11 11H13.8L17.5 24.5L16.2 25.5L11 11Z"
            fill="#FFFFFF"
            opacity="0.32"
          />

          {/* Architectural 'V' Right Dynamic Wing */}
          <path
            d="M33 11H26.8L23.2 26.5C23 27.3 23.5 28.1 24.3 28.3L26.5 28.9C27.2 29.1 27.9 28.7 28.1 28L33 11Z"
            fill="url(#vbuild_right_facet)"
          />

          {/* Central Keystone Diamond Prism */}
          <path
            d="M19.5 23.5L22 28.5L24.5 23.5L22 20.5L19.5 23.5Z"
            fill="#FFFFFF"
            opacity="0.96"
          />
        </svg>

        {/* 3. Continuously Sweeping Specular Glass Light Beam */}
        <motion.div
          animate={{
            x: ['-130%', '210%'],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: [0.4, 0.0, 0.2, 1],
            repeatDelay: 1.2,
          }}
          className="absolute inset-0 pointer-events-none rounded-[12px] overflow-hidden"
          style={{
            background:
              'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.45) 48%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.45) 52%, transparent 80%)',
            mixBlendMode: 'overlay',
          }}
        />

        {/* 4. Live Telemetry Node Radar Pulse */}
        <motion.div
          animate={{
            scale: [1, 2.4, 2.8],
            opacity: [0.8, 0.3, 0],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          className="absolute top-[5px] right-[5px] w-[5px] h-[5px] rounded-full bg-[#574FFF] pointer-events-none"
        />
      </motion.div>
    </div>
  );
};

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  className = '',
  inverse = false,
}) => {
  const sizeMap = {
    sm: { emblem: 'w-7 h-7', text: 'text-[18px]', dot: 'w-1.5 h-1.5' },
    md: { emblem: 'w-9 h-9', text: 'text-[22px]', dot: 'w-2 h-2' },
    lg: { emblem: 'w-11 h-11', text: 'text-[28px]', dot: 'w-2.5 h-2.5' },
    xl: { emblem: 'w-16 h-16', text: 'text-4xl', dot: 'w-3 h-3' },
  };

  const current = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Continuously Animated VBUILD Emblem */}
      <VBuildEmblem sizeClass={current.emblem} />

      {/* Typographic Wordmark - Just Logo and Name (Clean, Pristine, No Domain or Tags) */}
      <div className="flex items-center gap-1.5 leading-none">
        <span
          className={`font-black tracking-[-0.035em] ${
            inverse ? 'text-white' : 'text-[#282628]'
          } ${current.text} font-['Host_Grotesk',sans-serif] flex items-center`}
        >
          V
          {/* Animated Liquid Gradient Fill for "BUILD" */}
          <motion.span
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="bg-gradient-to-r from-[#574FFF] via-[#8C85FF] to-[#38BDF8] bg-[length:200%_auto] bg-clip-text text-transparent inline-block"
          >
            BUILD
          </motion.span>
        </span>

        {/* Engineering Live Status Beacon Dot with Infinite Ripple */}
        <div className="relative flex items-center justify-center ml-0.5">
          <motion.span
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.9, 1, 0.9],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`${current.dot} rounded-full bg-[#574FFF] inline-block shrink-0 shadow-xs`}
          />
          {/* Animated Radiating Pulse Ring */}
          <motion.span
            animate={{
              scale: [1, 2.2],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className={`absolute inset-0 rounded-full bg-[#574FFF] pointer-events-none`}
          />
        </div>
      </div>
    </div>
  );
};
