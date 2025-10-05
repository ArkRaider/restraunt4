"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { CurtainReveal } from "./components/welcome/CurtainReveal";
import { LoadingScreen } from "./components/LoadingScreen";
import { BackToTop } from "./components/BackToTop";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Star, Award, Clock, Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  const [showLoading, setShowLoading] = useState(true);
  const [showCurtain, setShowCurtain] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const handleLoadingComplete = () => {
    setShowLoading(false);
    const hasVisited = sessionStorage.getItem("hasVisited");
    if (!hasVisited) {
      setShowCurtain(true);
      sessionStorage.setItem("hasVisited", "true");
    }
  };

  const handleCurtainComplete = () => {
    setShowCurtain(false);
  };

  return (
    <div ref={containerRef} className="bg-black scanline-effect">
      {/* Scroll Progress Indicator */}
      {!showLoading && !showCurtain && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-white/20 z-50 origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      )}

      {/* Loading Screen */}
      {showLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Curtain Reveal (first time only) */}
      <AnimatePresence mode="wait">
        {showCurtain && !showLoading && (
          <CurtainReveal key="curtain" onComplete={handleCurtainComplete} />
        )}
      </AnimatePresence>

      {!showLoading && !showCurtain && (
        <>
          {/* Hero Section - Technical Minimalism */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Technical Grid Background */}
            <div className="absolute inset-0 grid-overlay" />

            {/* Subtle Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60" />

            {/* Floating Technical Lines */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-px bg-white/10"
                style={{
                  width: `${300 + i * 200}px`,
                  top: `${30 + i * 20}%`,
                  left: '50%',
                  transform: 'translateX(-50%)',
                }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  duration: 1.5,
                  delay: 0.5 + i * 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            ))}

            <motion.div
              style={{ opacity, scale }}
              className="relative z-10 text-center px-4 max-w-7xl"
            >
              {/* Logo/Title */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="inline-block mb-8"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h1 className="font-display text-7xl md:text-9xl lg:text-[12rem] font-bold tracking-tighter">
                    <span className="text-white relative inline-block">
                      LUMIÈRE
                      <motion.div
                        className="absolute -bottom-2 left-0 right-0 h-px bg-white"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </span>
                  </h1>
                  <h1 className="font-display text-7xl md:text-9xl lg:text-[12rem] font-bold tracking-tighter">
                    <span className="text-white">NOIR</span>
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-sans text-sm md:text-base text-gray-400 mb-12 uppercase tracking-[0.3em]"
                >
                  Culinary Excellence Refined
                </motion.p>

                {/* Awards - Minimal */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="flex items-center justify-center gap-12 mb-16"
                >
                  <div className="flex items-center gap-3 text-white/80">
                    <div className="flex gap-1">
                      {[...Array(3)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-white" />
                      ))}
                    </div>
                    <span className="font-sans text-xs uppercase tracking-wider">Michelin</span>
                  </div>
                  <div className="h-4 w-px bg-white/20" />
                  <div className="flex items-center gap-3 text-white/80">
                    <Award className="w-4 h-4" />
                    <span className="font-sans text-xs uppercase tracking-wider">World #7</span>
                  </div>
                </motion.div>

                {/* CTA Button - Technical */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  <Link href="/reserve">
                    <motion.button
                      className="group relative px-12 py-4 bg-white text-black font-sans text-sm uppercase tracking-wider overflow-hidden"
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
                      <span className="relative z-10 flex items-center gap-3 group-hover:text-white transition-colors">
                        Reserve Table
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Scroll Indicator - Enhanced */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="flex flex-col items-center gap-3 text-white/40 cursor-pointer group"
                  whileHover={{ scale: 1.1 }}
                  onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                >
                  <span className="font-sans text-xs uppercase tracking-widest group-hover:text-white transition-colors">Explore</span>
                  <div className="relative">
                    <ChevronDown className="w-5 h-5 group-hover:text-white transition-colors" />
                    <motion.div
                      className="absolute inset-0 border border-white/20 rounded-full"
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </section>

          {/* Featured Dishes - Technical Grid */}
          <section className="relative py-32 px-4 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="mb-20"
              >
                <h2 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
                  Masterpieces
                </h2>
                <p className="font-sans text-sm text-gray-400 max-w-2xl uppercase tracking-wider">
                  Each creation is a testament to precision and artistry
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
                {[
                  {
                    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
                    title: "Celestial Tartare",
                    number: "01",
                  },
                  {
                    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
                    title: "Ocean's Precision",
                    number: "02",
                  },
                  {
                    img: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800&q=80",
                    title: "Heritage",
                    number: "03",
                  },
                ].map((dish, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -8 }}
                    className="group relative overflow-hidden bg-black aspect-[3/4] cursor-pointer"
                  >
                    <div className="relative h-full">
                      <Image
                        src={dish.img}
                        alt={dish.title}
                        fill
                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

                      {/* Subtle scanline on hover */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{
                          background: 'linear-gradient(0deg, transparent 48%, rgba(255,255,255,0.05) 50%, transparent 52%)',
                          backgroundSize: '100% 4px',
                        }}
                      />

                      {/* Content Overlay */}
                      <div className="absolute inset-0 p-8 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="font-sans text-xs text-white/60 uppercase tracking-wider">
                            {dish.number}
                          </span>
                          <motion.div
                            className="w-8 h-8 border border-white/40 group-hover:border-white transition-colors"
                            whileHover={{ rotate: 90 }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>

                        <div>
                          <h3 className="font-display text-3xl font-bold text-white mb-2 tracking-tight">
                            {dish.title}
                          </h3>
                          <motion.div
                            className="h-px bg-white/40 group-hover:bg-white transition-colors"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 + 0.3, duration: 0.6 }}
                            style={{ transformOrigin: 'left' }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-16 text-center"
              >
                <Link href="/gallery">
                  <motion.button
                    className="group relative px-10 py-3 border border-white/20 text-white font-sans text-xs uppercase tracking-wider hover:border-white transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="flex items-center gap-2">
                      View Collection
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </section>

          {/* Stats Section - Enhanced */}
          <section className="relative py-32 px-4 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
                {[
                  { icon: Star, label: "Michelin Stars", value: "3" },
                  { icon: Award, label: "World Ranking", value: "#7" },
                  { icon: Clock, label: "Est.", value: "2018" },
                  { icon: Sparkles, label: "Creations", value: "50+" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    className="relative p-12 bg-black text-center group hover:bg-white/5 transition-all cursor-pointer overflow-hidden"
                  >
                    {/* Hover border effect */}
                    <motion.div
                      className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-colors"
                      initial={false}
                    />

                    <motion.div
                      className="relative z-10"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <stat.icon className="w-6 h-6 text-white/40 mx-auto mb-6 group-hover:text-white transition-colors duration-300" />
                      <p className="font-sans text-xs text-gray-500 uppercase tracking-widest mb-3 group-hover:text-gray-300 transition-colors">
                        {stat.label}
                      </p>
                      <p className="font-display text-4xl text-white font-bold">{stat.value}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Navigation Grid */}
          <section className="relative py-32 px-4 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-20"
              >
                <h2 className="font-display text-5xl md:text-7xl font-bold text-white tracking-tight">
                  Explore
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
                {[
                  { href: "/menu", label: "Menu", number: "01" },
                  { href: "/chefs", label: "Chefs", number: "02" },
                  { href: "/events", label: "Events", number: "03" },
                  { href: "/vip", label: "VIP", number: "04" },
                  { href: "/reserve", label: "Reserve", number: "05" },
                  { href: "/contact", label: "Contact", number: "06" },
                ].map((link, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.6 }}
                  >
                    <Link href={link.href}>
                      <motion.div
                        whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                        className="group p-12 bg-black border-0 transition-all text-left relative overflow-hidden"
                      >
                        {/* Animated underline */}
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-px bg-white"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                          style={{ transformOrigin: 'left' }}
                        />

                        <div className="flex justify-between items-start mb-8">
                          <span className="font-sans text-xs text-white/40 uppercase tracking-wider group-hover:text-white transition-colors">
                            {link.number}
                          </span>
                          <motion.div
                            whileHover={{ x: 4, y: -4 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                          </motion.div>
                        </div>

                        <motion.h3
                          className="font-display text-4xl font-bold text-white tracking-tight"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          {link.label}
                        </motion.h3>
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Footer - Minimal */}
          <footer className="relative py-20 px-4 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                  <h3 className="font-display text-3xl font-bold text-white tracking-tight mb-2">
                    LUMIÈRE NOIR
                  </h3>
                  <p className="font-sans text-xs text-gray-500 uppercase tracking-wider">
                    Est. 2018
                  </p>
                </div>
                <div className="text-center md:text-right">
                  <p className="font-sans text-xs text-gray-500 uppercase tracking-wider">
                    © 2025 All Rights Reserved
                  </p>
                </div>
              </div>
            </div>
          </footer>

          {/* Back to Top Button */}
          <BackToTop />
        </>
      )}
    </div>
  );
}
