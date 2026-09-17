import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';

export function PageLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 500); // Wait a bit after 100%
      }
    });

    tl.to({ val: 0 }, {
      val: 100,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: function() {
        setProgress(Math.round(this.targets()[0].val));
      }
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-[var(--bg)]"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Logo or Initial */}
        <div className="text-4xl font-bold tracking-tighter text-[var(--text-primary)] mb-8 overflow-hidden">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex items-center gap-1"
          >
            <span className="text-[var(--accent)]">HEY </span>
            <span className="ml-2">IM </span>
            <span className="ml-2">BALUUU</span>
          </motion.div>
        </div>

        {/* Progress Bar Container */}
        <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-[var(--accent)] rounded-full text-glow"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage */}
        <div className="mt-4 font-mono text-sm text-[var(--text-secondary)] tracking-widest">
          {progress.toString().padStart(3, '0')}%
        </div>
      </div>
    </motion.div>
  );
}
