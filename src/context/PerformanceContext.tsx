import { useState, useEffect, useCallback, useMemo, ReactNode } from 'react';
import {
  PerformanceLevel,
  detectPerformanceLevel,
  monitorFrameRate,
  monitorLongTasks,
  getAnimationConfig,
} from '@/lib/performanceDetection';
import { PerformanceContext, PerformanceContextType } from '@/context/performanceContextDef';

interface PerformanceProviderProps {
  children: ReactNode;
  enableRuntimeMonitoring?: boolean;
}

export function PerformanceProvider({
  children,
  enableRuntimeMonitoring = true,
}: PerformanceProviderProps) {
  const [level, setLevel] = useState<PerformanceLevel>('high');
  const [longTaskCount, setLongTaskCount] = useState(0);

  // Initial detection on mount
  useEffect(() => {
    const detectedLevel = detectPerformanceLevel();
    setLevel(detectedLevel);

    // Store in sessionStorage so we don't re-detect on navigation
    sessionStorage.setItem('perf-level', detectedLevel);
  }, []);

  // Runtime FPS monitoring - downgrades if performance degrades
  // Skip on mobile to avoid the RAF loop consuming frames on constrained devices
  useEffect(() => {
    if (!enableRuntimeMonitoring || level === 'low') return;
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    const cleanup = monitorFrameRate((fps) => {
      console.warn(`[Performance] Low FPS detected: ${fps}. Reducing animations.`);
      setLevel((prev) => (prev === 'high' ? 'medium' : 'low'));
    });

    return cleanup;
  }, [enableRuntimeMonitoring, level]);

  // Monitor long tasks — skip on mobile to avoid state churn causing re-renders
  useEffect(() => {
    if (!enableRuntimeMonitoring) return;
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    const cleanup = monitorLongTasks((duration) => {
      setLongTaskCount((prev) => {
        const newCount = prev + 1;
        // If we have 5+ long tasks, downgrade performance
        if (newCount >= 5 && level !== 'low') {
          console.warn(`[Performance] Multiple long tasks detected. Reducing animations.`);
          setLevel((prev) => (prev === 'high' ? 'medium' : 'low'));
        }
        return newCount;
      });
    });

    return cleanup;
  }, [enableRuntimeMonitoring, level]);

  // Listen for reduced motion preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setLevel('low');
      } else {
        // Re-detect when user turns off reduced motion
        setLevel(detectPerformanceLevel());
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const forceLevel = useCallback((newLevel: PerformanceLevel) => {
    setLevel(newLevel);
    sessionStorage.setItem('perf-level', newLevel);
  }, []);

  const value: PerformanceContextType = useMemo(() => ({
    level,
    reduceAnimations: level === 'low',
    reduceEffects: level === 'low' || level === 'medium',
    animationConfig: getAnimationConfig(level),
    forceLevel,
  }), [level, forceLevel]);

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
}

