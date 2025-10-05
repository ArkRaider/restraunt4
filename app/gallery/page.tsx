"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GalleryFrame } from "../components/gallery/GalleryFrame";
import { GalleryModal } from "../components/gallery/GalleryModal";
import { galleryItems } from "@/lib/data/gallery";
import Link from "next/link";
import { ArrowLeft, Grid3x3 } from "lucide-react";

export default function GalleryPage() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const handleNext = () => {
    if (selectedItem !== null) {
      setSelectedItem((selectedItem + 1) % galleryItems.length);
    }
  };

  const handlePrevious = () => {
    if (selectedItem !== null) {
      setSelectedItem((selectedItem - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <main className="min-h-screen bg-black relative overflow-hidden pt-20">
      {/* Technical Grid Background */}
      <div className="fixed inset-0 grid-overlay pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-sans text-xs uppercase tracking-wider">Back</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <Grid3x3 className="w-8 h-8 text-white/40" />
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white tracking-tight">
              Gallery
            </h1>
          </div>
          <p className="font-sans text-sm text-gray-400 max-w-2xl uppercase tracking-wider">
            A curated collection of culinary precision
          </p>
        </motion.div>

        {/* Gallery Grid - Technical Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {galleryItems.map((item, index) => (
            <GalleryFrame
              key={item.id}
              item={item}
              index={index}
              onClick={() => setSelectedItem(index)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <GalleryModal
        item={selectedItem !== null ? galleryItems[selectedItem] : null}
        onClose={() => setSelectedItem(null)}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </main>
  );
}
