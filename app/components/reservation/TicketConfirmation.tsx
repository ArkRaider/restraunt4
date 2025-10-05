"use client";

import { motion } from "framer-motion";
import { Check, Download, Calendar, Users, Clock, Mail } from "lucide-react";
import { format } from "date-fns";
import { GlowButton } from "../ui/GlowButton";

interface TicketConfirmationProps {
  reservationData: {
    name: string;
    email: string;
    date: string;
    time: string;
    guests: string;
    confirmationNumber: string;
  };
  onClose: () => void;
}

export function TicketConfirmation({ reservationData, onClose }: TicketConfirmationProps) {
  const handleDownload = () => {
    // In a real app, this would generate a PDF
    console.log("Downloading ticket...");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative max-w-2xl mx-auto"
    >
      {/* Success Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="flex justify-center mb-8"
      >
        <div className="relative">
          <motion.div
            className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(80, 200, 120, 0.7)",
                "0 0 0 20px rgba(80, 200, 120, 0)",
              ],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <Check className="w-12 h-12 text-white" strokeWidth={3} />
          </motion.div>
        </div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-display text-4xl md:text-5xl font-bold text-center mb-4"
      >
        <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
          Reservation Confirmed!
        </span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="font-elegant text-xl text-silver-300 text-center mb-8"
      >
        Your table at Lumière Noir is reserved
      </motion.p>

      {/* Ticket */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative bg-gradient-to-br from-charcoal to-deep-black rounded-2xl p-8 border-2 border-gold-500/30 shadow-[0_0_50px_rgba(255,215,0,0.2)]"
      >
        {/* Ticket Header */}
        <div className="text-center mb-8 pb-8 border-b-2 border-dashed border-silver-700/30">
          <h3 className="font-display text-2xl font-bold">
            <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
              LUMIÈRE NOIR
            </span>
          </h3>
          <p className="font-elegant text-sm text-silver-500 mt-1">Fine Dining Gallery</p>
        </div>

        {/* Reservation Details */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gold-500/10 rounded-lg">
              <Users className="w-6 h-6 text-gold-400" />
            </div>
            <div>
              <p className="font-sans text-xs text-silver-500 uppercase tracking-wider">Guest Name</p>
              <p className="font-display text-lg text-silver-200">{reservationData.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-ruby-500/10 rounded-lg">
              <Calendar className="w-6 h-6 text-ruby-400" />
            </div>
            <div>
              <p className="font-sans text-xs text-silver-500 uppercase tracking-wider">Date</p>
              <p className="font-display text-lg text-silver-200">
                {format(new Date(reservationData.date), "MMMM dd, yyyy")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-sapphire-500/10 rounded-lg">
              <Clock className="w-6 h-6 text-sapphire-400" />
            </div>
            <div>
              <p className="font-sans text-xs text-silver-500 uppercase tracking-wider">Time</p>
              <p className="font-display text-lg text-silver-200">{reservationData.time}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-lg">
              <Users className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="font-sans text-xs text-silver-500 uppercase tracking-wider">Party Size</p>
              <p className="font-display text-lg text-silver-200">{reservationData.guests} Guests</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-amethyst-500/10 rounded-lg">
              <Mail className="w-6 h-6 text-amethyst-400" />
            </div>
            <div>
              <p className="font-sans text-xs text-silver-500 uppercase tracking-wider">Email</p>
              <p className="font-display text-lg text-silver-200">{reservationData.email}</p>
            </div>
          </div>
        </div>

        {/* Confirmation Number */}
        <div className="pt-8 border-t-2 border-dashed border-silver-700/30 text-center">
          <p className="font-sans text-xs text-silver-500 uppercase tracking-wider mb-2">
            Confirmation Number
          </p>
          <p className="font-display text-3xl font-bold">
            <span className="bg-gradient-to-r from-gold-400 via-ruby-400 to-amethyst-400 bg-clip-text text-transparent">
              {reservationData.confirmationNumber}
            </span>
          </p>
        </div>

        {/* Decorative Pattern */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--gold-400)_1px,_transparent_1px)] bg-[length:20px_20px]" />
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 mt-8"
      >
        <GlowButton
          variant="gold"
          size="lg"
          onClick={handleDownload}
          className="flex-1 group"
        >
          <span className="flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Download Ticket
          </span>
        </GlowButton>

        <GlowButton
          variant="sapphire"
          size="lg"
          onClick={onClose}
          className="flex-1"
        >
          Done
        </GlowButton>
      </motion.div>

      {/* Confetti Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: i % 4 === 0 ? "#FFD700" : i % 4 === 1 ? "#E0115F" : i % 4 === 2 ? "#50C878" : "#9966CC",
              left: `${Math.random() * 100}%`,
              top: "-10%",
            }}
            animate={{
              y: ["0vh", "100vh"],
              rotate: [0, 360],
              opacity: [1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 0.5,
              ease: "easeOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
