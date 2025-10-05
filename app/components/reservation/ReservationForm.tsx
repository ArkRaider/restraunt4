"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Clock, Mail, User, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlowButton } from "../ui/GlowButton";

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

interface ReservationFormProps {
  onSubmit: (data: FormData) => void;
}

export function ReservationForm({ onSubmit }: ReservationFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClasses = "w-full bg-charcoal/50 border-2 border-silver-700/30 rounded-lg px-4 py-3 text-silver-200 placeholder-silver-600 transition-all duration-300 focus:outline-none focus:border-gold-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.3)]";

  const fields = [
    { name: "name", label: "Full Name", type: "text", icon: User, placeholder: "John Doe" },
    { name: "email", label: "Email", type: "email", icon: Mail, placeholder: "john@example.com" },
    { name: "phone", label: "Phone", type: "tel", icon: Phone, placeholder: "+1 (555) 123-4567" },
    { name: "date", label: "Date", type: "date", icon: Calendar },
    { name: "time", label: "Time", type: "time", icon: Clock },
    { name: "guests", label: "Number of Guests", type: "number", icon: Users, min: 1, max: 20 },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fields.map((field, index) => {
          const Icon = field.icon;
          const isFocused = focusedField === field.name;

          return (
            <motion.div
              key={field.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <label className="block font-sans text-sm text-silver-400 mb-2 uppercase tracking-wider">
                {field.label}
              </label>

              <motion.div
                className="relative"
                animate={{
                  scale: isFocused ? 1.02 : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                {/* Spotlight effect on focus */}
                <AnimatePresence>
                  {isFocused && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute -inset-2 bg-gradient-to-r from-gold-500/20 via-gold-400/20 to-gold-500/20 blur-xl rounded-lg"
                    />
                  )}
                </AnimatePresence>

                <div className="relative flex items-center">
                  <Icon className={cn(
                    "absolute left-3 w-5 h-5 transition-colors duration-300",
                    isFocused ? "text-gold-400" : "text-silver-600"
                  )} />

                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name as keyof FormData]}
                    onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                    onFocus={() => setFocusedField(field.name)}
                    onBlur={() => setFocusedField(null)}
                    placeholder={field.placeholder}
                    min={field.min}
                    max={field.max}
                    className={cn(inputClasses, "pl-12")}
                    required
                  />
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Special Requests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="relative"
      >
        <label className="block font-sans text-sm text-silver-400 mb-2 uppercase tracking-wider">
          Special Requests (Optional)
        </label>

        <motion.div
          animate={{
            scale: focusedField === "specialRequests" ? 1.02 : 1,
          }}
        >
          <AnimatePresence>
            {focusedField === "specialRequests" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute -inset-2 bg-gradient-to-r from-gold-500/20 via-gold-400/20 to-gold-500/20 blur-xl rounded-lg"
              />
            )}
          </AnimatePresence>

          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
            onFocus={() => setFocusedField("specialRequests")}
            onBlur={() => setFocusedField(null)}
            placeholder="Dietary restrictions, celebration details, seating preferences..."
            rows={4}
            className={inputClasses}
          />
        </motion.div>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <GlowButton type="submit" variant="gold" size="xl" className="w-full">
          Confirm Reservation
        </GlowButton>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-ruby-500/5 rounded-full blur-3xl" />
    </form>
  );
}
