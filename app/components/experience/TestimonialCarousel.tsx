"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Testimonial } from "@/lib/data/experience";
import { Quote } from "lucide-react";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const current = testimonials[currentIndex];

  return (
    <div className="relative h-full bg-gradient-to-br from-charcoal via-charcoal/95 to-deep-black flex items-center justify-center p-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl"
        >
          {/* Quote Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <div className="p-4 bg-gradient-to-br from-ruby-500/20 to-amethyst-500/20 rounded-full">
              <Quote className="w-12 h-12 text-ruby-400" />
            </div>
          </motion.div>

          {/* Quote Text */}
          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-elegant text-3xl md:text-4xl lg:text-5xl text-silver-200 leading-relaxed mb-10"
          >
            <span className="relative">
              &ldquo;{current.quote}&rdquo;
              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-ruby-500/50 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </span>
          </motion.blockquote>

          {/* Author Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex items-center justify-center gap-6"
          >
            {current.image && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-ruby-500/50"
              >
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  className="object-cover"
                />
              </motion.div>
            )}

            <div className="text-left">
              <h4 className="font-display text-2xl font-bold">
                <span className="bg-gradient-to-r from-ruby-400 to-amethyst-400 bg-clip-text text-transparent">
                  {current.name}
                </span>
              </h4>
              <p className="font-sans text-sm text-silver-400 uppercase tracking-wider">
                {current.title}
              </p>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className="group relative"
              >
                <motion.div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-ruby-500 scale-125"
                      : "bg-silver-700 hover:bg-silver-600"
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
                {index === currentIndex && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -inset-2 rounded-full border-2 border-ruby-500/50"
                  />
                )}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Floating accent shapes */}
      <motion.div
        className="absolute top-20 left-20 w-32 h-32 rounded-full bg-ruby-500/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-amethyst-500/10 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
