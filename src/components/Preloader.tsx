import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRELOADER_FRAMES } from '../data/projects';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(100);
      setIsDone(true);
      onComplete();
      return;
    }

    const totalDuration = 1450;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / totalDuration, 1);
      // Smooth easeOutQuart progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      const val = Math.round(eased * 100);
      setProgress(val);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsDone(true);
          onComplete();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    const frameTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % PRELOADER_FRAMES.length);
    }, 150);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(frameTimer);
    };
  }, [onComplete]);

  const formattedCount = String(progress).padStart(3, '0');
  const innerIndex = (frameIndex + 2) % PRELOADER_FRAMES.length;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[9999] bg-[#FF2222] flex items-center justify-center select-none"
          aria-label="Loading Sanjay Flex Printing"
        >
          <div className="flex flex-col items-center">
            <div className="relative w-[200px] h-[250px] md:w-[240px] md:h-[300px] bg-[#0C0C0C] overflow-hidden">
              <img
                src={PRELOADER_FRAMES[frameIndex]}
                alt="Sanjay Flex Printing studio preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-opacity duration-100"
              />
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[62px] h-[78px] border border-white/25 overflow-hidden bg-[#0C0C0C] shadow-lg">
                <img
                  src={PRELOADER_FRAMES[innerIndex]}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="w-[200px] md:w-[240px] flex items-center justify-between pt-2.5 text-[#0C0C0C] text-[14px] md:text-[15px] font-medium tracking-[-0.01em]">
              <span>Just a sec!</span>
              <span className="tabular-nums">{formattedCount}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
