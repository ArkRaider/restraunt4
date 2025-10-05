"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MenuCard } from "../components/menu/MenuCard";
import { GalleryModal } from "../components/gallery/GalleryModal";
import { menuItems, menuCategories } from "@/lib/data/menu";
import { GradientText } from "../components/ui/GradientText";
import { FloatingLights } from "../components/gallery/FloatingLights";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type CategoryKey = keyof typeof menuCategories;

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | "all">("all");
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const handleNext = () => {
    if (selectedItem !== null) {
      const currentFilteredIndex = selectedItem;
      const nextIndex = (currentFilteredIndex + 1) % filteredItems.length;
      setSelectedItem(nextIndex);
    }
  };

  const handlePrevious = () => {
    if (selectedItem !== null) {
      const currentFilteredIndex = selectedItem;
      const prevIndex = (currentFilteredIndex - 1 + filteredItems.length) % filteredItems.length;
      setSelectedItem(prevIndex);
    }
  };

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
          className="text-center mb-12"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">
            <GradientText gradient="rainbow">
              Artistic Menu
            </GradientText>
          </h1>
          <p className="font-elegant text-xl md:text-2xl text-silver-400 max-w-3xl mx-auto">
            Each dish is a collectible masterpiece, crafted to inspire and delight
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "px-6 py-2 rounded-full font-display transition-all duration-300",
              selectedCategory === "all"
                ? "bg-gold-500 text-black shadow-[0_0_30px_rgba(255,215,0,0.5)]"
                : "bg-charcoal/50 text-silver-400 border border-silver-700/30 hover:border-gold-500/50"
            )}
          >
            All Items
          </button>

          {Object.entries(menuCategories).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key as CategoryKey)}
              className={cn(
                "px-6 py-2 rounded-full font-display transition-all duration-300",
                selectedCategory === key
                  ? "bg-gold-500 text-black shadow-[0_0_30px_rgba(255,215,0,0.5)]"
                  : "bg-charcoal/50 text-silver-400 border border-silver-700/30 hover:border-gold-500/50"
              )}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
          >
            {filteredItems.map((item, index) => (
              <MenuCard
                key={item.id}
                item={item}
                index={index}
                onClick={() => setSelectedItem(index)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="font-elegant text-xl text-silver-500">
              No items found in this category
            </p>
          </motion.div>
        )}

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          <div className="p-6 rounded-xl bg-charcoal/30 border border-gold-500/20 text-center">
            <h3 className="font-display text-xl text-gold-400 mb-2">Tasting Menu</h3>
            <p className="font-sans text-silver-400 text-sm">
              7-course journey through our masterpieces
            </p>
            <p className="font-display text-2xl text-gold-500 mt-2">$250</p>
          </div>

          <div className="p-6 rounded-xl bg-charcoal/30 border border-ruby-500/20 text-center">
            <h3 className="font-display text-xl text-ruby-400 mb-2">Wine Pairing</h3>
            <p className="font-sans text-silver-400 text-sm">
              Sommelier-curated wines for each course
            </p>
            <p className="font-display text-2xl text-ruby-500 mt-2">+$150</p>
          </div>

          <div className="p-6 rounded-xl bg-charcoal/30 border border-sapphire-500/20 text-center">
            <h3 className="font-display text-xl text-sapphire-400 mb-2">Chef's Table</h3>
            <p className="font-sans text-silver-400 text-sm">
              Private experience with behind-the-scenes access
            </p>
            <p className="font-display text-2xl text-sapphire-500 mt-2">$500</p>
          </div>
        </motion.div>
      </div>

      {/* Modal - Reuse Gallery Modal for dish details */}
      {selectedItem !== null && (
        <GalleryModal
          item={
            {
              ...filteredItems[selectedItem],
              title: filteredItems[selectedItem].name,
              category: "dish" as const,
            } as any
          }
          onClose={() => setSelectedItem(null)}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      )}
    </main>
  );
}
