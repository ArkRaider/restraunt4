"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChefPortrait } from "../components/chefs/ChefPortrait";
import { ChefModal } from "../components/chefs/ChefModal";
import { chefs } from "@/lib/data/chefs";
import { GradientText } from "../components/ui/GradientText";
import { FloatingLights } from "../components/gallery/FloatingLights";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ChefsPage() {
  const [selectedChef, setSelectedChef] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-deep-black relative overflow-hidden">
      <FloatingLights />

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-silver-400 hover:text-gold-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-sans">Back to Home</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">
            <GradientText gradient="rainbow">
              Master Artisans
            </GradientText>
          </h1>
          <p className="font-elegant text-xl md:text-2xl text-silver-400 max-w-3xl mx-auto">
            Meet the visionary chefs behind our culinary masterpieces
          </p>
        </motion.div>

        {/* Chefs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {chefs.map((chef, index) => (
            <ChefPortrait
              key={chef.id}
              chef={chef}
              index={index}
              onClick={() => setSelectedChef(index)}
            />
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center max-w-3xl mx-auto"
        >
          <div className="p-8 rounded-2xl bg-charcoal/30 border border-gold-500/20">
            <h3 className="font-display text-2xl text-gold-400 mb-3">
              Join Our Culinary Team
            </h3>
            <p className="font-elegant text-silver-300 mb-6">
              We&apos;re always looking for passionate culinary artists to join our family.
              If you share our vision of pushing boundaries and creating unforgettable experiences,
              we&apos;d love to hear from you.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-gold-500 hover:bg-gold-600 text-black font-display font-bold rounded-lg transition-colors"
            >
              View Opportunities
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <ChefModal
        chef={selectedChef !== null ? chefs[selectedChef] : null}
        onClose={() => setSelectedChef(null)}
      />
    </main>
  );
}
