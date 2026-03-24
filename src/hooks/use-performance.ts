import { useContext } from 'react';
import { PerformanceContext } from '@/context/performanceContextDef';

export const usePerformance = () => useContext(PerformanceContext);

/**
 * Hook that returns motion props based on performance level
 * Use this directly in framer-motion components
 */
export function useMotionConfig(customConfig?: {
  initial?: { opacity?: number; y?: number; x?: number; scale?: number };
  animate?: { opacity?: number; y?: number; x?: number; scale?: number };
  delay?: number;
}) {
  const { level, reduceAnimations } = usePerformance();

  if (reduceAnimations) {
    return {
      initial: false as const,
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0 },
      viewport: { once: true, margin: '0px' as const },
    };
  }

  const baseTransition = level === 'medium'
    ? { duration: 0.3, ease: 'easeOut' as const }
    : { duration: 0.9, ease: [0.25, 0.1, 0.25, 1.0] as const };

  const margin = level === 'medium' ? '0px' : '-50px';
  
  return {
    initial: customConfig?.initial || { opacity: 0, y: 35 },
    animate: customConfig?.animate || { opacity: 1, y: 0 },
    viewport: { once: true, margin },
    transition: {
      ...baseTransition,
      delay: customConfig?.delay || 0,
    },
  };
}
