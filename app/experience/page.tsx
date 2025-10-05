"use client";

import { motion } from "framer-motion";
import { Slideshow } from "../components/experience/Slideshow";
import { TestimonialCarousel } from "../components/experience/TestimonialCarousel";
import { experienceSlides, testimonials } from "@/lib/data/experience";
import { GradientText } from "../components/ui/GradientText";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-deep-black">
      {/* Header */}
      <div className="relative z-10 px-8 py-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-silver-400 hover:text-gold-400 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-sans">Back to Home</span>
        </Link>
      </div>

      {/* Title Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8 px-4"
      >
        <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
          <GradientText gradient="rainbow">
            The Experience
          </GradientText>
        </h1>
        <p className="font-elegant text-lg md:text-xl text-silver-400 max-w-2xl mx-auto">
          A visual journey through our culinary artistry and the voices of those who&apos;ve experienced it
        </p>
      </motion.div>

      {/* Split Screen Layout */}
      <div className="grid lg:grid-cols-2 min-h-[calc(100vh-200px)]">
        {/* Left Panel - Slideshow */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-[50vh] lg:h-auto"
        >
          <Slideshow slides={experienceSlides} />
        </motion.div>

        {/* Right Panel - Testimonials */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[50vh] lg:h-auto"
        >
          <TestimonialCarousel testimonials={testimonials} />
        </motion.div>
      </div>

      {/* Divider Line */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent hidden lg:block" />
    </main>
  );
}
