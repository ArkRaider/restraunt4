"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  targetDate: Date;
  colorTheme: "ruby" | "sapphire" | "gold" | "emerald" | "amethyst";
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const colorClasses = {
  ruby: {
    bg: "bg-ruby-500/10",
    border: "border-ruby-500/30",
    text: "text-ruby-400",
    glow: "shadow-[0_0_30px_rgba(224,17,95,0.3)]",
  },
  sapphire: {
    bg: "bg-sapphire-500/10",
    border: "border-sapphire-500/30",
    text: "text-sapphire-400",
    glow: "shadow-[0_0_30px_rgba(15,82,186,0.3)]",
  },
  gold: {
    bg: "bg-gold-500/10",
    border: "border-gold-500/30",
    text: "text-gold-400",
    glow: "shadow-[0_0_30px_rgba(255,215,0,0.3)]",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    glow: "shadow-[0_0_30px_rgba(80,200,120,0.3)]",
  },
  amethyst: {
    bg: "bg-amethyst-500/10",
    border: "border-amethyst-500/30",
    text: "text-amethyst-400",
    glow: "shadow-[0_0_30px_rgba(153,102,204,0.3)]",
  },
};

export function CountdownTimer({ targetDate, colorTheme }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const colors = colorClasses[colorTheme];

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-3 justify-center">
      {timeUnits.map((unit, index) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={cn(
            "relative flex flex-col items-center p-4 rounded-lg border-2 backdrop-blur-sm",
            colors.bg,
            colors.border,
            colors.glow
          )}
        >
          <motion.div
            key={unit.value}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={cn("font-display text-4xl md:text-5xl font-bold", colors.text)}
          >
            {String(unit.value).padStart(2, "0")}
          </motion.div>
          <div className="font-sans text-xs uppercase tracking-wider text-silver-500 mt-1">
            {unit.label}
          </div>

          {/* Pulse effect */}
          {unit.label === "Seconds" && (
            <motion.div
              className={cn("absolute inset-0 rounded-lg border-2", colors.border)}
              animate={{
                opacity: [0.5, 0, 0.5],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
