import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Logo } from "../ui/Logo";

export const LoadingScreen: React.FC = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 1200); // Elegant short load duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center"
        >
          <div className="flex flex-col items-center">
            {/* Pulsing Brand Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: [0.3, 1, 0.3], scale: 1 }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="h-20"
            >
              <Logo variant="colored" showText={true} />
            </motion.div>
            
            {/* Elegant Sub-line */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8 text-xs font-display font-semibold tracking-[0.3em] text-primary/40 uppercase"
            >
              Securing Gateways to Europe
            </motion.p>

            {/* Minimal Horizontal Loading Bar */}
            <div className="mt-4 w-40 h-[2px] bg-surface overflow-hidden relative">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                className="absolute top-0 bottom-0 w-2/3 bg-secondary"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
