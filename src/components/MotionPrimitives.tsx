'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';

export const BRAND_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  distance?: number;
}

export function Reveal({ children, delay = 0, distance = 12, className, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: BRAND_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function PageEnter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: BRAND_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
