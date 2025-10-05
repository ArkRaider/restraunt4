"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Event } from "@/lib/data/events";
import { CountdownTimer } from "./CountdownTimer";
import { Calendar, Users, ArrowRight } from "lucide-react";
import { format } from "date-fns";

interface EventCardProps {
  event: Event;
  index: number;
}

export function EventCard({ event, index }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.01 }}
      className="group relative bg-black h-full flex flex-col"
    >
      {/* Image Section - Fixed Height */}
      <div className="relative h-64 overflow-hidden bg-black">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
      </div>

      {/* Content Section - Flexible Height */}
      <div className="flex-1 flex flex-col p-8">
        {/* Event Meta */}
        <div className="flex items-center gap-6 mb-6 text-xs">
          <div className="flex items-center gap-2 text-white/60">
            <Calendar className="w-4 h-4" />
            <span className="font-sans uppercase tracking-wider">{format(event.date, "MMM dd, yyyy")}</span>
          </div>
          {event.limited && (
            <div className="flex items-center gap-2 text-white/60">
              <Users className="w-4 h-4" />
              <span className="font-sans uppercase tracking-wider">{event.limited} seats</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display text-3xl font-bold text-white mb-4 tracking-tight">
          {event.title}
        </h3>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-4" />

        {/* Description */}
        <p className="font-sans text-sm text-gray-400 leading-relaxed mb-4 flex-1">
          {event.description}
        </p>

        {/* Chef */}
        {event.chef && (
          <p className="font-sans text-xs text-white/40 uppercase tracking-wider mb-6">
            with {event.chef}
          </p>
        )}

        {/* Countdown */}
        <div className="mb-6">
          <CountdownTimer targetDate={event.date} colorTheme={event.colorTheme} />
        </div>

        {/* CTA Button */}
        <motion.button
          className="w-full px-6 py-3 bg-white text-black font-sans text-xs uppercase tracking-wider transition-all group/btn relative overflow-hidden"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="absolute inset-0 bg-black"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
            style={{ transformOrigin: 'left' }}
          />
          <span className="relative z-10 flex items-center justify-center gap-2 group-hover/btn:text-white transition-colors">
            Reserve Seat
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </span>
        </motion.button>
      </div>

      {/* Technical Corner Accents on Hover */}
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
