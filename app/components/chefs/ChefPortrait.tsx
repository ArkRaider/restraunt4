"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Chef } from "@/lib/data/chefs";
import { cn } from "@/lib/utils";
import { Award, MapPin } from "lucide-react";

interface ChefPortraitProps {
  chef: Chef;
  index: number;
  onClick: () => void;
}

const colorClasses = {
  ruby: "from-ruby-500 to-ruby-600",
  sapphire: "from-sapphire-500 to-sapphire-600",
  gold: "from-gold-500 to-gold-600",
  emerald: "from-emerald-500 to-emerald-600",
  amethyst: "from-amethyst-500 to-amethyst-600",
};

export function ChefPortrait({ chef, index, onClick }: ChefPortraitProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ scale: 1.03 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl bg-charcoal border-2 border-gold-500/20 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
        {/* Portrait/Abstract Image */}
        <div className="relative h-96 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={isHovered ? "abstract" : "portrait"}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="relative h-full w-full"
            >
              <Image
                src={isHovered ? chef.abstractArt : chef.portrait}
                alt={chef.name}
                fill
                className="object-cover"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              {/* Paint stroke effect on hover */}
              {isHovered && (
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(45deg, transparent, ${
                      chef.colorTheme === "ruby"
                        ? "rgba(224, 17, 95, 0.3)"
                        : chef.colorTheme === "sapphire"
                        ? "rgba(15, 82, 186, 0.3)"
                        : chef.colorTheme === "gold"
                        ? "rgba(255, 215, 0, 0.3)"
                        : chef.colorTheme === "emerald"
                        ? "rgba(80, 200, 120, 0.3)"
                        : "rgba(153, 102, 204, 0.3)"
                    }, transparent)`,
                  }}
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Content */}
        <motion.div
          className="relative p-6"
          animate={{
            background: isHovered
              ? "linear-gradient(to bottom, rgba(0,0,0,0.95), rgba(26,26,26,0.95))"
              : "linear-gradient(to bottom, rgba(26,26,26,0.9), rgba(10,10,10,0.9))",
          }}
        >
          <motion.div
            animate={{ y: isHovered ? -10 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Origin Badge */}
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-silver-500" />
              <span className="font-sans text-xs text-silver-500 uppercase tracking-wider">
                {chef.origin}
              </span>
            </div>

            {/* Name */}
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">
              <span
                className={cn(
                  "bg-gradient-to-r bg-clip-text text-transparent",
                  colorClasses[chef.colorTheme]
                )}
              >
                {chef.name}
              </span>
            </h3>

            {/* Title */}
            <p className="font-elegant text-silver-300 mb-4">{chef.title}</p>

            {/* Bio Preview */}
            <motion.p
              initial={{ opacity: 0.7 }}
              animate={{ opacity: isHovered ? 1 : 0.7 }}
              className="font-sans text-sm text-silver-400 leading-relaxed mb-4"
            >
              {chef.bio}
            </motion.p>

            {/* Awards Preview */}
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="pt-4 border-t border-silver-800/50"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-gold-400" />
                  <span className="font-sans text-xs text-silver-500 uppercase tracking-wider">
                    Recent Accolades
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {chef.awards.slice(0, 2).map((award, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gold-500/10 border border-gold-500/30 rounded-full text-xs text-gold-400"
                    >
                      {award}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

        {/* Decorative corners */}
        <div className="absolute top-0 left-0 w-6 h-6 border-l-4 border-t-4 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-0 right-0 w-6 h-6 border-r-4 border-t-4 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-l-4 border-b-4 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-r-4 border-b-4 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
}

function AnimatePresence({ children, mode }: { children: React.ReactNode; mode?: string }) {
  return <>{children}</>;
}
