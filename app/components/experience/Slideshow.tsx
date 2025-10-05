"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ExperienceSlide } from "@/lib/data/experience";

interface SlideshowProps {
  slides: ExperienceSlide[];
}

export function Slideshow({ slides }: SlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[currentIndex];

  return (
    <div className="relative h-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="relative h-full"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={currentSlide.image}
              alt={currentSlide.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full flex flex-col justify-end p-12">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <motion.span
                className="inline-block px-4 py-1 bg-gold-500/20 border border-gold-500/50 rounded-full text-xs uppercase tracking-wider text-gold-400 mb-4"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {currentSlide.category}
              </motion.span>

              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent">
                  {currentSlide.title}
                </span>
              </h2>

              <p className="font-elegant text-xl md:text-2xl text-silver-300 max-w-2xl leading-relaxed">
                {currentSlide.description}
              </p>
            </motion.div>

            {/* Progress Indicators */}
            <div className="flex gap-2 mt-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className="group relative h-1 flex-1 bg-silver-800 rounded-full overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gold-400 to-gold-600"
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: index === currentIndex ? 1 : 0,
                    }}
                    transition={{
                      duration: index === currentIndex ? 5 : 0,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "left" }}
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Shimmer overlay on image */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.1), transparent)",
          }}
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 2,
          }}
        />
      </div>
    </div>
  );
}
