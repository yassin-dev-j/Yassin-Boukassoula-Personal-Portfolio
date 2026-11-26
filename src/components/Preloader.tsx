import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {YBMonogram} from './YBMonogram';

export function Preloader() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{opacity: 1}}
          exit={{opacity: 0, transition: {duration: 0.45, ease: [0.16, 1, 0.3, 1]}}}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.94}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col items-center gap-6"
          >
            <YBMonogram size="md" animated />
            <div className="w-40 h-px bg-[#C9A96E]/20 overflow-hidden">
              <motion.div
                initial={{scaleX: 0}}
                animate={{scaleX: 1}}
                transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
                style={{transformOrigin: 'left'}}
                className="h-full w-full bg-gradient-to-r from-[#C9A96E] to-[#E8D2A3]"
              />
            </div>
            <span className="text-[11px] tracking-[0.28em] uppercase text-[#92908C]">
              YB. Digital
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
