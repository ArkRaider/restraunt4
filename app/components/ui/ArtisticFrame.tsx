"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { HTMLAttributes, ReactNode } from "react";

interface ArtisticFrameProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  borderColor?: "ruby" | "emerald" | "sapphire" | "amethyst" | "gold" | "silver";
  glowIntensity?: "low" | "medium" | "high";
  hoverEffect?: boolean;
}

const borderColors = {
  ruby: "border-ruby-500",
  emerald: "border-emerald-500",
  sapphire: "border-sapphire-500",
  amethyst: "border-amethyst-500",
  gold: "border-gold-500",
  silver: "border-silver-500",
};

const glowColors = {
  ruby: "shadow-[0_0_20px_rgba(224,17,95,0.3)] hover:shadow-[0_0_40px_rgba(224,17,95,0.6)]",
  emerald: "shadow-[0_0_20px_rgba(80,200,120,0.3)] hover:shadow-[0_0_40px_rgba(80,200,120,0.6)]",
  sapphire: "shadow-[0_0_20px_rgba(15,82,186,0.3)] hover:shadow-[0_0_40px_rgba(15,82,186,0.6)]",
  amethyst: "shadow-[0_0_20px_rgba(153,102,204,0.3)] hover:shadow-[0_0_40px_rgba(153,102,204,0.6)]",
  gold: "shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_40px_rgba(255,215,0,0.6)]",
  silver: "shadow-[0_0_20px_rgba(192,192,192,0.3)] hover:shadow-[0_0_40px_rgba(192,192,192,0.6)]",
};

export function ArtisticFrame({
  children,
  borderColor = "gold",
  glowIntensity = "medium",
  hoverEffect = true,
  className,
  ...props
}: ArtisticFrameProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { scale: 1.03, y: -5 } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative border-2 rounded-lg overflow-hidden bg-charcoal/50 backdrop-blur-sm",
        borderColors[borderColor],
        glowColors[borderColor],
        "transition-all duration-300",
        className
      )}
      {...props}
    >
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-4 h-4 border-l-4 border-t-4 border-gold-400 opacity-60" />
      <div className="absolute top-0 right-0 w-4 h-4 border-r-4 border-t-4 border-gold-400 opacity-60" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-l-4 border-b-4 border-gold-400 opacity-60" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-r-4 border-b-4 border-gold-400 opacity-60" />

      {children}
    </motion.div>
  );
}
