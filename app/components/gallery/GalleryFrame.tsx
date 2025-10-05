"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GalleryItem } from "@/lib/data/gallery";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface GalleryFrameProps {
  item: GalleryItem;
  index: number;
  onClick: () => void;
}

export function GalleryFrame({ item, index, onClick }: GalleryFrameProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      className="relative cursor-pointer group overflow-hidden bg-black aspect-[3/4]"
    >
      {/* Image */}
      <div className="relative w-full h-full">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 p-6 flex flex-col justify-between">
        {/* Top: Category */}
        <div className="flex justify-between items-start">
          <span className="font-sans text-xs text-white/60 uppercase tracking-wider">
            {item.category}
          </span>
          <motion.div
            className="w-8 h-8 border border-white/40 group-hover:border-white transition-colors flex items-center justify-center"
            whileHover={{ rotate: 45 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
          </motion.div>
        </div>

        {/* Bottom: Title and Info */}
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
            {item.title}
          </h3>
          <p className="font-sans text-xs text-gray-400 line-clamp-2 mb-3">
            {item.description}
          </p>

          {item.chef && (
            <p className="font-sans text-xs text-white/60 uppercase tracking-wider">
              {item.chef}
            </p>
          )}

          {/* Underline animation */}
          <motion.div
            className="h-px bg-white/40 group-hover:bg-white transition-colors mt-3"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{ transformOrigin: 'left' }}
          />
        </div>
      </div>

      {/* Technical Corner Accents */}
      <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex gap-1">
          <div className="w-3 h-px bg-white" />
          <div className="w-px h-3 bg-white -mt-3" />
        </div>
      </div>
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex gap-1 justify-end">
          <div className="w-px h-3 bg-white -mt-3" />
          <div className="w-3 h-px bg-white" />
        </div>
      </div>
    </motion.div>
  );
}
