"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Award, MapPin, Quote } from "lucide-react";
import Image from "next/image";
import { Chef } from "@/lib/data/chefs";
import { cn } from "@/lib/utils";

interface ChefModalProps {
  chef: Chef | null;
  onClose: () => void;
}

const colorClasses = {
  ruby: "from-ruby-500 to-ruby-600",
  sapphire: "from-sapphire-500 to-sapphire-600",
  gold: "from-gold-500 to-gold-600",
  emerald: "from-emerald-500 to-emerald-600",
  amethyst: "from-amethyst-500 to-amethyst-600",
};

export function ChefModal({ chef, onClose }: ChefModalProps) {
  if (!chef) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
        onClick={onClose}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-8 right-8 z-10 p-2 rounded-full bg-charcoal/50 hover:bg-charcoal transition-colors"
        >
          <X className="w-6 h-6 text-silver-400" />
        </button>

        {/* Modal content */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-6xl w-full max-h-[90vh] overflow-auto bg-charcoal rounded-2xl border-2 border-gold-500/30 shadow-[0_0_100px_rgba(255,215,0,0.3)]"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left - Images */}
            <div className="relative">
              {/* Portrait */}
              <div className="relative h-[400px] md:h-full">
                <Image
                  src={chef.portrait}
                  alt={chef.name}
                  fill
                  className="object-cover rounded-l-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              {/* Abstract overlay on bottom */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-48 opacity-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 0.3 }}
              >
                <Image
                  src={chef.abstractArt}
                  alt="Abstract art"
                  fill
                  className="object-cover mix-blend-overlay"
                />
              </motion.div>
            </div>

            {/* Right - Info */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 mb-4"
                >
                  <MapPin className="w-5 h-5 text-silver-500" />
                  <span className="font-sans text-sm text-silver-500 uppercase tracking-wider">
                    {chef.origin}
                  </span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-display text-4xl md:text-5xl font-bold mb-2"
                >
                  <span
                    className={cn(
                      "bg-gradient-to-r bg-clip-text text-transparent",
                      colorClasses[chef.colorTheme]
                    )}
                  >
                    {chef.name}
                  </span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-elegant text-xl text-silver-300 mb-6"
                >
                  {chef.title}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mb-6"
                >
                  <p className="font-sans text-silver-400 leading-relaxed">{chef.bio}</p>
                </motion.div>

                {/* Philosophy */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-6 p-6 bg-charcoal/50 rounded-lg border-l-4 border-gold-500"
                >
                  <div className="flex items-start gap-3">
                    <Quote className="w-6 h-6 text-gold-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-display text-lg text-gold-400 mb-2">Philosophy</h3>
                      <p className="font-elegant text-silver-300 italic leading-relaxed">
                        {chef.philosophy}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Signature Dishes */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mb-6"
                >
                  <h3 className="font-display text-lg text-gold-400 mb-3">Signature Creations</h3>
                  <div className="flex flex-wrap gap-2">
                    {chef.signatureDishes.map((dish, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-charcoal/50 border border-gold-500/30 rounded-full text-sm text-silver-300"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Awards */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-5 h-5 text-gold-400" />
                    <h3 className="font-display text-lg text-gold-400">Accolades</h3>
                  </div>
                  <ul className="space-y-2">
                    {chef.awards.map((award, i) => (
                      <li key={i} className="font-sans text-silver-300 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                        {award}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-gold-400" />
          <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-gold-400" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-gold-400" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-gold-400" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
