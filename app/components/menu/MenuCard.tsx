"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MenuItem } from "@/lib/data/menu";
import { cn } from "@/lib/utils";
import { DollarSign, AlertTriangle } from "lucide-react";

interface MenuCardProps {
  item: MenuItem;
  index: number;
  onClick: () => void;
}

const colorClasses = {
  ruby: {
    border: "border-ruby-500/30",
    gradient: "from-ruby-500 to-ruby-600",
    glow: "group-hover:shadow-[0_0_40px_rgba(224,17,95,0.4)]",
  },
  sapphire: {
    border: "border-sapphire-500/30",
    gradient: "from-sapphire-500 to-sapphire-600",
    glow: "group-hover:shadow-[0_0_40px_rgba(15,82,186,0.4)]",
  },
  gold: {
    border: "border-gold-500/30",
    gradient: "from-gold-500 to-gold-600",
    glow: "group-hover:shadow-[0_0_40px_rgba(255,215,0,0.4)]",
  },
  emerald: {
    border: "border-emerald-500/30",
    gradient: "from-emerald-500 to-emerald-600",
    glow: "group-hover:shadow-[0_0_40px_rgba(80,200,120,0.4)]",
  },
  amethyst: {
    border: "border-amethyst-500/30",
    gradient: "from-amethyst-500 to-amethyst-600",
    glow: "group-hover:shadow-[0_0_40px_rgba(153,102,204,0.4)]",
  },
};

export function MenuCard({ item, index, onClick }: MenuCardProps) {
  const colors = colorClasses[item.colorTheme];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -5 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-charcoal/50 border-2 transition-all duration-300",
          colors.border,
          colors.glow
        )}
      >
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

          {/* Price Tag */}
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-1 px-3 py-1 bg-black/80 backdrop-blur-sm rounded-full border border-gold-500/30">
              <DollarSign className="w-4 h-4 text-gold-400" />
              <span className="font-display text-gold-400 font-bold">{item.price}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-display text-2xl font-bold mb-2">
            <span
              className={cn(
                "bg-gradient-to-r bg-clip-text text-transparent",
                colors.gradient
              )}
            >
              {item.name}
            </span>
          </h3>

          <p className="font-elegant text-sm text-silver-300 mb-3 line-clamp-2">
            {item.description}
          </p>

          <p className="font-sans text-xs text-silver-500 uppercase tracking-wider mb-4">
            by {item.chef}
          </p>

          {/* Ingredients Preview */}
          <div className="flex flex-wrap gap-2 mb-4">
            {item.ingredients.slice(0, 3).map((ingredient, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-charcoal/50 border border-silver-700/30 rounded-full text-xs text-silver-400"
              >
                {ingredient}
              </span>
            ))}
            {item.ingredients.length > 3 && (
              <span className="px-2 py-1 text-xs text-silver-500">
                +{item.ingredients.length - 3} more
              </span>
            )}
          </div>

          {/* Allergens */}
          {item.allergens && item.allergens.length > 0 && (
            <div className="flex items-center gap-2 text-xs text-amber-400">
              <AlertTriangle className="w-3 h-3" />
              <span className="font-sans">Contains: {item.allergens.join(", ")}</span>
            </div>
          )}

          {/* Hover Border Animation */}
          <motion.div
            className={cn("absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity", colors.border)}
            initial={false}
          />
        </div>

        {/* Decorative corners */}
        <div className="absolute top-0 left-0 w-6 h-6 border-l-4 border-t-4 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-0 right-0 w-6 h-6 border-r-4 border-t-4 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-l-4 border-b-4 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-r-4 border-b-4 border-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
}
