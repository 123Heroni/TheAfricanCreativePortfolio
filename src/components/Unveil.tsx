import type { ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';

export const CINEMA_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const VIEWPORT_ONCE = { once: true, amount: 'some' } as const;

export const sequenceContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.04,
    },
  },
};

export const sequenceItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: CINEMA_EASE,
    },
  },
};

export const lineMaskItem: Variants = {
  hidden: { y: '108%', skewY: 3 },
  visible: {
    y: '0%',
    skewY: 0,
    transition: {
      duration: 0.78,
      ease: CINEMA_EASE,
    },
  },
};

export const shutterFrameVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(0% 0% 100% 0%)',
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: {
      duration: 0.75,
      ease: CINEMA_EASE,
    },
  },
};

type UnveilProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Unveil({
  children,
  className,
  delay = 0,
  y = 22,
}: UnveilProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.62, delay, ease: CINEMA_EASE }}
    >
      {children}
    </motion.div>
  );
}

type ShutterRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function ShutterReveal({
  children,
  className,
  delay = 0,
}: ShutterRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, clipPath: 'inset(8% 0% 8% 0%)', scale: 1.03 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.78, delay, ease: CINEMA_EASE }}
    >
      {children}
    </motion.div>
  );
}
