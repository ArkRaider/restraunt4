"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ReservationForm } from "../components/reservation/ReservationForm";
import { TicketConfirmation } from "../components/reservation/TicketConfirmation";
import { GradientText } from "../components/ui/GradientText";
import { FloatingLights } from "../components/gallery/FloatingLights";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

export default function ReservePage() {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [reservationData, setReservationData] = useState<FormData | null>(null);

  const handleSubmit = (data: FormData) => {
    // Generate confirmation number
    const confirmationNumber = `LN${Date.now().toString().slice(-8).toUpperCase()}`;

    setReservationData({
      ...data,
      confirmationNumber,
    } as any);
    setIsConfirmed(true);
  };

  const handleClose = () => {
    setIsConfirmed(false);
    setReservationData(null);
  };

  return (
    <main className="min-h-screen bg-deep-black relative overflow-hidden">
      <FloatingLights />

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        {!isConfirmed && (
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-silver-400 hover:text-gold-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-sans">Back to Home</span>
          </Link>
        )}

        <AnimatePresence mode="wait">
          {!isConfirmed ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto"
            >
              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
              >
                <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">
                  <GradientText gradient="rainbow">
                    Reserve Your Table
                  </GradientText>
                </h1>
                <p className="font-elegant text-xl md:text-2xl text-silver-400 max-w-2xl mx-auto">
                  Secure your seat for an unforgettable culinary journey
                </p>
              </motion.div>

              {/* Reservation Sculpture */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative"
              >
                <div className="relative bg-gradient-to-br from-charcoal/50 to-deep-black/50 backdrop-blur-xl rounded-3xl p-8 md:p-12 border-2 border-gold-500/20 shadow-[0_0_100px_rgba(255,215,0,0.1)]">
                  {/* Decorative corners */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-l-4 border-t-4 border-gold-400" />
                  <div className="absolute top-0 right-0 w-12 h-12 border-r-4 border-t-4 border-gold-400" />
                  <div className="absolute bottom-0 left-0 w-12 h-12 border-l-4 border-b-4 border-gold-400" />
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-r-4 border-b-4 border-gold-400" />

                  <ReservationForm onSubmit={handleSubmit} />
                </div>

                {/* Rotating geometric shapes */}
                <motion.div
                  className="absolute -top-20 -right-20 w-40 h-40 border-4 border-ruby-500/20"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                  }}
                />

                <motion.div
                  className="absolute -bottom-20 -left-20 w-32 h-32 border-4 border-sapphire-500/20 rounded-full"
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </motion.div>

              {/* Info Cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
              >
                <div className="p-6 rounded-xl bg-charcoal/30 border border-gold-500/20 text-center">
                  <h3 className="font-display text-xl text-gold-400 mb-2">Opening Hours</h3>
                  <p className="font-sans text-silver-400 text-sm">Tue-Sun: 6:00 PM - 11:00 PM</p>
                  <p className="font-sans text-silver-500 text-xs mt-1">Closed Mondays</p>
                </div>

                <div className="p-6 rounded-xl bg-charcoal/30 border border-ruby-500/20 text-center">
                  <h3 className="font-display text-xl text-ruby-400 mb-2">Dress Code</h3>
                  <p className="font-sans text-silver-400 text-sm">Smart Casual to Formal</p>
                  <p className="font-sans text-silver-500 text-xs mt-1">Jackets appreciated</p>
                </div>

                <div className="p-6 rounded-xl bg-charcoal/30 border border-sapphire-500/20 text-center">
                  <h3 className="font-display text-xl text-sapphire-400 mb-2">Cancellation</h3>
                  <p className="font-sans text-silver-400 text-sm">24 hours notice required</p>
                  <p className="font-sans text-silver-500 text-xs mt-1">No-show fee applies</p>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[80vh] flex items-center justify-center p-4"
            >
              {reservationData && (
                <TicketConfirmation
                  reservationData={reservationData as any}
                  onClose={handleClose}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
