"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface CurtainRevealProps {
  onComplete: () => void;
}

export function CurtainReveal({ onComplete }: CurtainRevealProps) {
  const [stage, setStage] = useState<"curtain" | "logo" | "complete">("curtain");

  useEffect(() => {
    const curtainTimer = setTimeout(() => {
      setStage("logo");
    }, 2000);

    const logoTimer = setTimeout(() => {
      setStage("complete");
      onComplete();
    }, 4500);

    return () => {
      clearTimeout(curtainTimer);
      clearTimeout(logoTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence mode="wait">
      {stage !== "complete" && (
        <motion.div
          key="curtain-container"
          className="fixed inset-0 z-50 overflow-hidden bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Left Curtain - Pure Black */}
          <motion.div
            className="absolute top-0 left-0 w-1/2 h-full bg-black border-r border-white/10"
            initial={{ x: 0 }}
            animate={{ x: stage === "logo" ? "-100%" : 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Right Curtain - Pure Black */}
          <motion.div
            className="absolute top-0 right-0 w-1/2 h-full bg-black border-l border-white/10"
            initial={{ x: 0 }}
            animate={{ x: stage === "logo" ? "100%" : 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Center Logo Animation - Technical */}
          <AnimatePresence>
            {stage === "curtain" && (
              <motion.div
                key="center-logo"
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-center">
                  {/* Horizontal Lines Animation */}
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {/* Top Line */}
                    <motion.div
                      className="absolute -top-16 left-1/2 h-px bg-white"
                      initial={{ width: 0, x: "-50%" }}
                      animate={{ width: "300px", x: "-50%" }}
                      transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />

                    {/* Logo */}
                    <motion.div
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h1 className="font-display text-7xl md:text-9xl font-bold tracking-tighter text-white">
                        LUMIÈRE
                      </h1>
                    </motion.div>

                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h2 className="font-display text-6xl md:text-8xl font-bold tracking-tighter text-white mt-2">
                        NOIR
                      </h2>
                    </motion.div>

                    {/* Bottom Line */}
                    <motion.div
                      className="absolute -bottom-16 left-1/2 h-px bg-white"
                      initial={{ width: 0, x: "-50%" }}
                      animate={{ width: "300px", x: "-50%" }}
                      transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </motion.div>

                  <motion.p
                    className="font-sans text-xs md:text-sm text-gray-400 mt-20 uppercase tracking-[0.3em]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.6 }}
                  >
                    Est. 2018
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Technical Corner Accents */}
          {stage === "curtain" && (
            <>
              {/* Top Left */}
              <motion.div
                className="absolute top-8 left-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex gap-2">
                  <div className="w-12 h-px bg-white/40" />
                  <div className="w-px h-12 bg-white/40 -mt-12" />
                </div>
              </motion.div>

              {/* Top Right */}
              <motion.div
                className="absolute top-8 right-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex gap-2 justify-end">
                  <div className="w-px h-12 bg-white/40 -mt-12" />
                  <div className="w-12 h-px bg-white/40" />
                </div>
              </motion.div>

              {/* Bottom Left */}
              <motion.div
                className="absolute bottom-8 left-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <div className="flex gap-2">
                  <div className="w-12 h-px bg-white/40 mt-12" />
                  <div className="w-px h-12 bg-white/40" />
                </div>
              </motion.div>

              {/* Bottom Right */}
              <motion.div
                className="absolute bottom-8 right-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex gap-2 justify-end">
                  <div className="w-px h-12 bg-white/40" />
                  <div className="w-12 h-px bg-white/40 mt-12" />
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
