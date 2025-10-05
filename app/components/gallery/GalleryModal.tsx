"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { GalleryItem } from "@/lib/data/gallery";
import { cn } from "@/lib/utils";
import { GlowButton } from "../ui/GlowButton";
import { useEffect } from "react";

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function GalleryModal({ item, onClose, onNext, onPrevious }: GalleryModalProps) {
  // Keyboard shortcuts
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrevious();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose, onNext, onPrevious]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Close button - Technical */}
        <motion.button
          onClick={onClose}
          className="absolute top-8 right-8 z-10 p-3 border border-white/20 hover:border-white hover:bg-white/5 transition-all group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <X className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
        </motion.button>

        {/* Navigation - Enhanced */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
          }}
          className="absolute left-8 z-10 p-3 border border-white/20 hover:border-white hover:bg-white/5 transition-all group"
          whileHover={{ scale: 1.05, x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-6 h-6 text-white/60 group-hover:text-white transition-colors" />
        </motion.button>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-8 z-10 p-3 border border-white/20 hover:border-white hover:bg-white/5 transition-all group"
          whileHover={{ scale: 1.05, x: 4 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight className="w-6 h-6 text-white/60 group-hover:text-white transition-colors" />
        </motion.button>

        {/* Modal content - Technical */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-6xl w-full max-h-[90vh] overflow-auto bg-black border border-white/10"
        >
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="relative h-[400px] md:h-[600px] overflow-hidden bg-black">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            </div>

            {/* Info Section */}
            <div className="flex flex-col justify-between">
              <div>
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-block px-4 py-1 border border-white/20 text-xs font-sans uppercase tracking-wider mb-6 text-white/60"
                >
                  {item.category}
                </motion.span>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-display text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight"
                >
                  {item.title}
                </motion.h2>

                <motion.div
                  className="h-px bg-white/20 mb-6"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  style={{ transformOrigin: 'left' }}
                />

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-sans text-base text-gray-400 mb-6 leading-relaxed"
                >
                  {item.description}
                </motion.p>

                {item.chef && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="font-sans text-xs text-white/40 uppercase tracking-wider mb-6"
                  >
                    by {item.chef}
                  </motion.p>
                )}

                {item.story && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mb-6 p-4 border-l-2 border-white/20"
                  >
                    <h3 className="font-sans text-xs text-white/40 uppercase tracking-wider mb-2">The Story</h3>
                    <p className="font-sans text-sm text-gray-400 leading-relaxed">{item.story}</p>
                  </motion.div>
                )}

                {item.ingredients && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mb-6"
                  >
                    <h3 className="font-display text-lg text-gold-400 mb-2">Key Ingredients</h3>
                    <div className="flex flex-wrap gap-2">
                      {item.ingredients.map((ingredient, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-charcoal/50 border border-gold-500/30 rounded-full text-sm text-silver-300"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                {item.tasteProfile && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mb-6"
                  >
                    <h3 className="font-display text-lg text-gold-400 mb-3">Taste Profile</h3>
                    <div className="space-y-2">
                      {Object.entries(item.tasteProfile).map(([key, value]) => (
                        <div key={key}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="capitalize text-silver-400">{key}</span>
                            <span className="text-silver-500">{value}/10</span>
                          </div>
                          <div className="h-2 bg-charcoal rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(value / 10) * 100}%` }}
                              transition={{ delay: 0.8 + parseInt(key) * 0.1, duration: 0.5 }}
                              className={cn(
                                "h-full",
                                item.category === "dish" ? "bg-gradient-to-r from-gold-500 to-gold-600" : "bg-gradient-to-r from-ruby-500 to-ruby-600"
                              )}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {item.pairings && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <h3 className="font-display text-lg text-gold-400 mb-2">Recommended Pairings</h3>
                    <ul className="space-y-1">
                      {item.pairings.map((pairing, i) => (
                        <li key={i} className="font-elegant text-silver-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                          {pairing}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8"
              >
                <GlowButton variant="gold" size="lg" className="w-full">
                  Reserve This Experience
                </GlowButton>
              </motion.div>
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
