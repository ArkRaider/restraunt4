"use client";

import { motion } from "framer-motion";
import { EventCard } from "../components/events/EventCard";
import { upcomingEvents } from "@/lib/data/events";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-black relative overflow-hidden pt-20">
      {/* Technical Grid Background */}
      <div className="fixed inset-0 grid-overlay pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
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
            <Calendar className="w-8 h-8 text-white/40" />
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white tracking-tight">
              Events
            </h1>
          </div>
          <p className="font-sans text-sm text-gray-400 max-w-2xl uppercase tracking-wider">
            Exclusive culinary experiences and limited engagements
          </p>
        </motion.div>

        {/* Events Grid - Equal Height Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 mb-20">
          {upcomingEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>

        {/* Newsletter Section - Minimal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="max-w-2xl mx-auto border border-white/10 p-12 bg-black"
        >
          <h3 className="font-display text-2xl text-white mb-3 tracking-tight">
            Stay Updated
          </h3>
          <p className="font-sans text-sm text-gray-400 mb-8">
            Subscribe for early access to upcoming events
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-4 py-3 bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white transition-colors font-sans text-sm"
            />
            <button className="px-8 py-3 bg-white text-black font-sans text-xs uppercase tracking-wider hover:bg-white/90 transition-colors">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
