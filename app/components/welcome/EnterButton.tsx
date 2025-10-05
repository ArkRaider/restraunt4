"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { GlowButton } from "../ui/GlowButton";

interface EnterButtonProps {
  onClick: () => void;
}

export function EnterButton({ onClick }: EnterButtonProps) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-40 bg-gradient-to-b from-deep-black via-charcoal/95 to-deep-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="text-center space-y-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h1 className="font-display text-6xl md:text-8xl font-bold tracking-wider mb-4">
            <span className="bg-gradient-to-r from-gold-400 via-ruby-500 to-amethyst-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient-shift_5s_ease_infinite]">
              LUMIÈRE NOIR
            </span>
          </h1>
          <p className="font-elegant text-2xl md:text-3xl text-silver-400 tracking-wide">
            A Journey Through Culinary Art
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <GlowButton
            variant="gold"
            size="xl"
            onClick={onClick}
            className="group"
          >
            <span className="flex items-center gap-3">
              Enter Gallery
              <ChevronRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
            </span>
          </GlowButton>
        </motion.div>

        <motion.p
          className="font-sans text-sm text-silver-500/60 tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Experience Recommended with Sound
        </motion.p>
      </div>

      {/* Floating light orbs */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-32 h-32 rounded-full blur-3xl opacity-20"
          style={{
            background: i % 4 === 0 ? "#FFD700" : i % 4 === 1 ? "#E0115F" : i % 4 === 2 ? "#50C878" : "#9966CC",
            left: `${(i * 15) % 90}%`,
            top: `${(i * 20) % 80}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.div>
  );
}
