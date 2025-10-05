"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GradientText } from "../components/ui/GradientText";
import { GlowButton } from "../components/ui/GlowButton";
import { FloatingLights } from "../components/gallery/FloatingLights";
import { Lock, Unlock, Eye, Star, Crown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function VIPPage() {
  const [password, setPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === "lumiere") {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <main className="min-h-screen bg-deep-black relative overflow-hidden flex items-center justify-center p-4">
      <FloatingLights />

      <div className="relative z-10 w-full max-w-6xl">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.div
              key="locked"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              {/* Lock Icon */}
              <motion.div
                className="flex justify-center mb-8"
                animate={{
                  rotate: error ? [0, -10, 10, -10, 10, 0] : 0,
                }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative">
                  <motion.div
                    className="p-8 bg-gradient-to-br from-gold-500/20 to-amethyst-500/20 rounded-full border-2 border-gold-500/30"
                    animate={{
                      boxShadow: error
                        ? ["0 0 0 0 rgba(224,17,95,0.7)", "0 0 0 20px rgba(224,17,95,0)"]
                        : ["0 0 0 0 rgba(255,215,0,0.7)", "0 0 0 20px rgba(255,215,0,0)"],
                    }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Lock className="w-16 h-16 text-gold-400" />
                  </motion.div>
                </div>
              </motion.div>

              <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">
                <GradientText gradient="rainbow">
                  VIP Lounge
                </GradientText>
              </h1>

              <p className="font-elegant text-xl md:text-2xl text-silver-400 mb-8 max-w-2xl mx-auto">
                An exclusive sanctuary for our most discerning guests
              </p>

              {/* Password Form */}
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <motion.div
                  animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter VIP Access Code"
                    className="w-full bg-charcoal/50 border-2 border-gold-500/30 rounded-lg px-6 py-4 text-silver-200 placeholder-silver-600 text-center font-display text-lg transition-all duration-300 focus:outline-none focus:border-gold-500 focus:shadow-[0_0_30px_rgba(255,215,0,0.3)] mb-4"
                  />
                </motion.div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-ruby-400 font-sans text-sm mb-4"
                  >
                    Invalid access code. Please try again.
                  </motion.p>
                )}

                <GlowButton type="submit" variant="gold" size="lg" className="w-full">
                  <span className="flex items-center justify-center gap-2">
                    <Unlock className="w-5 h-5" />
                    Unlock VIP Access
                  </span>
                </GlowButton>

                <p className="font-sans text-xs text-silver-600 mt-6">
                  Hint: The name that illuminates darkness
                </p>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-12"
            >
              {/* Success Message */}
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                className="text-center mb-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="flex justify-center mb-6"
                >
                  <div className="p-6 bg-gradient-to-br from-emerald-500/20 to-gold-500/20 rounded-full">
                    <Crown className="w-16 h-16 text-gold-400" />
                  </div>
                </motion.div>

                <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">
                  <GradientText gradient="gold">
                    Welcome to the VIP Lounge
                  </GradientText>
                </h1>
                <p className="font-elegant text-xl text-silver-300">
                  Exclusive experiences await
                </p>
              </motion.div>

              {/* VIP Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-charcoal/80 to-deep-black/80 border-2 border-gold-500/20 p-8 hover:border-gold-500/50 transition-all"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-3xl" />
                  <Eye className="w-12 h-12 text-gold-400 mb-4" />
                  <h3 className="font-display text-2xl font-bold text-gold-400 mb-3">
                    Virtual Kitchen Tour
                  </h3>
                  <p className="font-sans text-silver-400 mb-4">
                    Experience a 360° immersive tour of our state-of-the-art culinary laboratory
                  </p>
                  <GlowButton variant="gold" size="sm">
                    Start Tour
                  </GlowButton>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-charcoal/80 to-deep-black/80 border-2 border-ruby-500/20 p-8 hover:border-ruby-500/50 transition-all"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-ruby-500/10 rounded-full blur-3xl" />
                  <Star className="w-12 h-12 text-ruby-400 mb-4" />
                  <h3 className="font-display text-2xl font-bold text-ruby-400 mb-3">
                    Chef's Table Experience
                  </h3>
                  <p className="font-sans text-silver-400 mb-4">
                    Book an intimate 6-seat dinner prepared personally by our Executive Chef
                  </p>
                  <Link href="/reserve">
                    <GlowButton variant="ruby" size="sm">
                      Reserve Now
                    </GlowButton>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-charcoal/80 to-deep-black/80 border-2 border-amethyst-500/20 p-8 hover:border-amethyst-500/50 transition-all"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amethyst-500/10 rounded-full blur-3xl" />
                  <Crown className="w-12 h-12 text-amethyst-400 mb-4" />
                  <h3 className="font-display text-2xl font-bold text-amethyst-400 mb-3">
                    Secret Menu Collection
                  </h3>
                  <p className="font-sans text-silver-400 mb-4">
                    Access our exclusive off-menu creations and seasonal experiments
                  </p>
                  <GlowButton variant="amethyst" size="sm">
                    View Menu
                  </GlowButton>
                </motion.div>
              </div>

              {/* Secret Menu Preview */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="relative rounded-2xl overflow-hidden border-2 border-gold-500/30"
              >
                <div className="grid md:grid-cols-2">
                  <div className="relative h-64 md:h-auto">
                    <Image
                      src="https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=1200&q=80"
                      alt="Secret dish"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8 bg-gradient-to-br from-charcoal to-deep-black flex flex-col justify-center">
                    <h3 className="font-display text-3xl font-bold mb-4">
                      <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                        The Forbidden Truffle
                      </span>
                    </h3>
                    <p className="font-elegant text-silver-300 mb-4">
                      A legendary dish featuring rare Alba white truffles, 100-year-old balsamic, and gold leaf.
                      Only 3 servings per month.
                    </p>
                    <p className="font-display text-2xl text-gold-400 mb-6">$1,500</p>
                    <Link href="/reserve">
                      <GlowButton variant="gold" size="lg">
                        Request Availability
                      </GlowButton>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
