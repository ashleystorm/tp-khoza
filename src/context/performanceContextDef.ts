import { createContext } from 'react';
import {
  PerformanceLevel,
  getAnimationConfig,
} from '@/lib/performanceDetection';

export interface PerformanceContextType {
  level: PerformanceLevel;
  reduceAnimations: boolean;
  reduceEffects: boolean;
  animationConfig: ReturnType<typeof getAnimationConfig>;
  forceLevel: (level: PerformanceLevel) => void;
}

export const PerformanceContext = createContext<PerformanceContextType>({
  level: 'high',
  reduceAnimations: false,
  reduceEffects: false,
  animationConfig: getAnimationConfig('high'),
  forceLevel: () => {},
});
