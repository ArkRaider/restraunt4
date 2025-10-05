"use client";

import { motion } from "framer-motion";
import { GradientText } from "../components/ui/GradientText";
import { GlowButton } from "../components/ui/GlowButton";
import { FloatingLights } from "../components/gallery/FloatingLights";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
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
          className="text-center mb-16"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">
            <GradientText gradient="rainbow">
              Get in Touch
            </GradientText>
          </h1>
          <p className="font-elegant text-xl md:text-2xl text-silver-400 max-w-3xl mx-auto">
            We'd love to hear from you. Reach out for reservations, inquiries, or collaborations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-charcoal/30 border-2 border-gold-500/20 rounded-2xl p-8">
              <h2 className="font-display text-3xl font-bold text-gold-400 mb-6">
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-sans text-sm text-silver-400 mb-2 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-charcoal/50 border-2 border-silver-700/30 rounded-lg px-4 py-3 text-silver-200 placeholder-silver-600 transition-all duration-300 focus:outline-none focus:border-gold-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-sans text-sm text-silver-400 mb-2 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-charcoal/50 border-2 border-silver-700/30 rounded-lg px-4 py-3 text-silver-200 placeholder-silver-600 transition-all duration-300 focus:outline-none focus:border-gold-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-sans text-sm text-silver-400 mb-2 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-charcoal/50 border-2 border-silver-700/30 rounded-lg px-4 py-3 text-silver-200 placeholder-silver-600 transition-all duration-300 focus:outline-none focus:border-gold-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-sans text-sm text-silver-400 mb-2 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full bg-charcoal/50 border-2 border-silver-700/30 rounded-lg px-4 py-3 text-silver-200 placeholder-silver-600 transition-all duration-300 focus:outline-none focus:border-gold-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                    required
                  />
                </div>

                <GlowButton type="submit" variant="gold" size="lg" className="w-full">
                  <span className="flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    Send Message
                  </span>
                </GlowButton>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 rounded-xl bg-charcoal/30 border border-gold-500/20">
                <div className="p-3 bg-gold-500/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-gold-400 mb-1">Location</h3>
                  <p className="font-sans text-silver-300">123 Culinary Boulevard</p>
                  <p className="font-sans text-silver-300">Arts District, New York, NY 10013</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-xl bg-charcoal/30 border border-ruby-500/20">
                <div className="p-3 bg-ruby-500/10 rounded-lg">
                  <Phone className="w-6 h-6 text-ruby-400" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-ruby-400 mb-1">Phone</h3>
                  <p className="font-sans text-silver-300">+1 (555) 123-4567</p>
                  <p className="font-sans text-silver-400 text-sm">Reservations & Inquiries</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-xl bg-charcoal/30 border border-sapphire-500/20">
                <div className="p-3 bg-sapphire-500/10 rounded-lg">
                  <Mail className="w-6 h-6 text-sapphire-400" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-sapphire-400 mb-1">Email</h3>
                  <p className="font-sans text-silver-300">reservations@lumierenoir.com</p>
                  <p className="font-sans text-silver-300">events@lumierenoir.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-xl bg-charcoal/30 border border-emerald-500/20">
                <div className="p-3 bg-emerald-500/10 rounded-lg">
                  <Clock className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-emerald-400 mb-1">Hours</h3>
                  <p className="font-sans text-silver-300">Tuesday - Sunday: 6:00 PM - 11:00 PM</p>
                  <p className="font-sans text-silver-400 text-sm">Closed Mondays</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative h-64 rounded-2xl overflow-hidden border-2 border-gold-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-deep-black flex items-center justify-center">
                <p className="font-display text-2xl text-silver-600">Interactive Map</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
