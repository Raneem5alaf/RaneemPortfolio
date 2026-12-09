import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PixelRobot } from './PixelArt';

interface LoadingTransitionProps {
  accentVariant?: 'orange' | 'navy';
  onComplete: () => void;
}

export const LoadingTransition: React.FC<LoadingTransitionProps> = ({
  accentVariant = 'orange',
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 620;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 90);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 select-none"
    >
      <div className="w-full max-w-[340px] flex flex-col items-center">
        <p className="font-pixel text-base sm:text-lg tracking-wider text-[#18181B] mb-2.5">
          LOADING
        </p>

        {/* Crisp rectangular bordered progress bar matching video */}
        <div className="w-full h-5 border-2 border-[#18181B] bg-white p-[2px] shadow-[0_2px_0_#18181B]">
          <div
            className="h-full transition-none"
            style={{
              width: `${progress}%`,
              backgroundColor: accentVariant === 'orange' ? '#FF6B1A' : '#0F172A',
            }}
          />
        </div>

        <p className="mt-2 font-pixel text-xs sm:text-sm text-[#18181B] tabular-nums">
          {progress}%
        </p>

        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-5"
        >
          <PixelRobot size={108} isMoving />
        </motion.div>
      </div>
    </motion.div>
  );
};
