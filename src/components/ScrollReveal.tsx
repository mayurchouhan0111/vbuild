import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Precision spring physics configuration
export const framerSpring = {
  type: 'spring' as const,
  damping: 30,
  stiffness: 235,
  mass: 1,
};

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
  duration?: number;
  scale?: number;
  once?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  yOffset = 50,
  className = '',
  scale = 0.98,
  once = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.15, margin: '-40px 0px -40px 0px' }}
      transition={{
        ...framerSpring,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  staggerDelay = 0.12,
  once = false,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.15, margin: '-40px 0px -40px 0px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string; yOffset?: number }> = ({
  children,
  className = '',
  yOffset = 50,
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: framerSpring,
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
