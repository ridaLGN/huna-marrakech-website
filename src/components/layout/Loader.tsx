import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '../ui/primitives';

const KEY = 'huna-intro-seen';

/** Short branded intro, shown once per browser session. */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (reduce) return false;
    try {
      return !sessionStorage.getItem(KEY);
    } catch {
      return true;
    }
  });
  const played = useRef(show);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    if (!played.current) {
      done.current();
      return;
    }
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* private mode */
    }
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => {
      setShow(false);
      document.documentElement.style.overflow = '';
    }, 1700);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          key="loader"
          className="grain fixed inset-0 z-[100] grid place-items-center bg-burgundy text-cream"
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                <Logo className="block text-[clamp(4.5rem,18vw,10rem)]" />
              </motion.div>
            </div>
            <motion.p
              className="font-hand text-xl text-cream/80"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              brewing something good…
            </motion.p>
            <div className="h-px w-40 overflow-hidden bg-cream/20">
              <motion.div
                className="h-full bg-cream"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
