"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "white" | "black" | "outline";
  size?: "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
}

const variants = {
  white: "bg-white text-black hover:bg-white/90",
  black: "bg-black text-white border border-white/20 hover:border-white/40",
  outline: "bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/5",
};

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-sm",
  xl: "px-10 py-5 text-base",
};

export const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(
  ({ variant = "white", size = "md", className, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "relative overflow-hidden font-sans uppercase tracking-wider transition-all duration-300",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        <motion.div
          className="absolute inset-0 bg-white"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: variant === "white" ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          style={{ transformOrigin: 'left' }}
        />
        <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
      </motion.button>
    );
  }
);

GlowButton.displayName = "GlowButton";
