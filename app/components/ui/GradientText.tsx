"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  variant?: "white" | "gray" | "subtle";
  animate?: boolean;
}

const variants = {
  white: "text-white",
  gray: "text-gray-400",
  subtle: "bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent",
};

export function GradientText({
  children,
  className,
  variant = "white",
  animate = true,
}: GradientTextProps) {
  const content = (
    <span
      className={cn(
        variants[variant],
        variant === "subtle" && "bg-[length:200%_auto] animate-[shimmer_8s_linear_infinite]",
        className
      )}
    >
      {children}
    </span>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
