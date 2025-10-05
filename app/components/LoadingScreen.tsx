"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const welcomeQuotes = [
  {
    text: "Culinary art is the marriage of technique and imagination",
    author: "Chef's Philosophy"
  },
  {
    text: "Every dish tells a story, every flavor a memory",
    author: "Lumière Noir"
  },
  {
    text: "Precision in execution, poetry in presentation",
    author: "Our Creed"
  },
  {
    text: "Where taste transcends expectation",
    author: "Est. 2018"
  },
  {
    text: "The pursuit of perfection, one plate at a time",
    author: "Culinary Excellence"
  },
  {
    text: "In darkness, light reveals true beauty",
    author: "Lumière Noir"
  },
  {
    text: "Gastronomy elevated to fine art",
    author: "Three Michelin Stars"
  }
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [quote, setQuote] = useState(welcomeQuotes[0]);
  const [progress, setProgress] = useState(0);

  // Set random quote on client side only to avoid hydration mismatch
  useEffect(() => {
    setQuote(welcomeQuotes[Math.floor(Math.random() * welcomeQuotes.length)]);
  }, []);

  useEffect(() => {
    // Simulate loading progress with smoother acceleration
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        // Accelerate towards the end
        const increment = prev < 50 ? 1.5 : prev < 80 ? 2.5 : 4;
        return Math.min(prev + increment, 100);
      });
    }, 35);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white tracking-tight mb-2">
              LUMIÈRE NOIR
            </h1>
            <div className="h-px w-48 bg-white/40 mx-auto" />
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-16"
          >
            <p className="font-elegant text-xl md:text-2xl text-white/80 italic mb-4 leading-relaxed">
              "{quote.text}"
            </p>
            <p className="font-sans text-xs text-white/40 uppercase tracking-widest">
              — {quote.author}
            </p>
          </motion.div>

          {/* Loading Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="relative"
          >
            <div className="h-px w-full bg-white/10 overflow-hidden relative">
              <motion.div
                className="h-full bg-white relative"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "linear" }}
              >
                {/* Glow effect */}
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent blur-sm" />
              </motion.div>
            </div>
            <motion.div className="flex justify-between items-center mt-4">
              <motion.p
                className="font-sans text-xs text-white/40 uppercase tracking-widest"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Preparing Experience
              </motion.p>
              <span className="font-sans text-xs text-white/60 tabular-nums">
                {Math.round(progress)}%
              </span>
            </motion.div>
          </motion.div>

          {/* Technical Corner Accents */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {/* Top Left */}
            <div className="absolute top-8 left-8">
              <div className="flex gap-2">
                <div className="w-12 h-px bg-white/40" />
                <div className="w-px h-12 bg-white/40 -mt-12" />
              </div>
            </div>

            {/* Top Right */}
            <div className="absolute top-8 right-8">
              <div className="flex gap-2 justify-end">
                <div className="w-px h-12 bg-white/40 -mt-12" />
                <div className="w-12 h-px bg-white/40" />
              </div>
            </div>

            {/* Bottom Left */}
            <div className="absolute bottom-8 left-8">
              <div className="flex gap-2">
                <div className="w-12 h-px bg-white/40 mt-12" />
                <div className="w-px h-12 bg-white/40" />
              </div>
            </div>

            {/* Bottom Right */}
            <div className="absolute bottom-8 right-8">
              <div className="flex gap-2 justify-end">
                <div className="w-px h-12 bg-white/40" />
                <div className="w-12 h-px bg-white/40 mt-12" />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
