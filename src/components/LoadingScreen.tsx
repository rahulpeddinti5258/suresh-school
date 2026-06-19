import { memo, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function LoadingScreenComponent() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a1628]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          aria-hidden={!visible}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative">
              <motion.div
                className="w-20 h-20 rounded-full border-2 border-[#c9a84c]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-3xl font-bold text-[#c9a84c]">S</span>
              </div>
            </div>
            <div className="text-center space-y-2">
              <p className="font-display text-xl tracking-[0.2em] uppercase text-white">
                Suresh IIT Concept
              </p>
              <motion.div
                className="h-0.5 bg-[#c9a84c] mx-auto rounded-full"
                initial={{ width: 0 }}
                animate={{ width: 120 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const LoadingScreen = memo(LoadingScreenComponent);
