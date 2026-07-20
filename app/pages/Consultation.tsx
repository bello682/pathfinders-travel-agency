"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  User,
  Mail,
  Phone,
  Plane,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

type PackageType = "luxury" | "romantic" | "cultural" | "custom";

interface FormData {
  name: string;
  email: string;
  phone: string;
  packageType: PackageType;
  date: string;
  message: string;
}

export default function Consultation() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    packageType: "luxury",
    date: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const getPackageDetails = (type: PackageType) => {
    switch (type) {
      case "luxury":
        return { name: "Luxury Archipelago Tour", price: "From ₦2,450,000" };
      case "romantic":
        return { name: "Romantic Cliffside Escape", price: "From ₦1,850,000" };
      case "cultural":
        return { name: "Cultural Heritage Journey", price: "From ₦2,100,000" };
      case "custom":
        return { name: "Bespoke Tailored Itinerary", price: "Custom Pricing" };
    }
  };

  return (
    <section
      id="consultation"
      className="py-24 transition-colors duration-500 bg-zinc-50 dark:bg-[#0E0E12] border-t border-zinc-500/10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Headline and Interactive Package Preview */}
          <div className="lg:col-span-5 flex flex-col h-full justify-between gap-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                Begin Your Journey
              </span>
              <h2 className="mt-3 text-3xl font-black md:text-5xl tracking-tight text-[#0B0B0F] dark:text-white uppercase leading-none">
                Book a Consultation<span className="text-[#D4AF37]">.</span>
              </h2>
              <p className="mt-6 text-sm md:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Connect with our premier travel consultants to tailor your
                bespoke itinerary. We will handle every detail of your
                reservation seamlessly.
              </p>
            </div>

            {/* Dynamic visual preview of the selected travel tier */}
            <div className="rounded-3xl border border-zinc-500/10 bg-white dark:bg-[#121217] p-6 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                Selected Package Tier
              </span>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-[#0B0B0F] dark:text-white">
                    {getPackageDetails(formData.packageType).name}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#D4AF37]">
                    {getPackageDetails(formData.packageType).price}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Plane className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form Container */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-zinc-500/10 bg-white dark:bg-[#121217] p-8 md:p-10 shadow-sm">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="booking-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name Input */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-zinc-300">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                          <input
                            type="text"
                            required
                            placeholder="e.g. Tayo Adebayo"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 py-3.5 pl-11 pr-4 text-sm text-[#0B0B0F] dark:text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
                          />
                        </div>
                      </div>

                      {/* Email Input */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-zinc-300">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                          <input
                            type="email"
                            required
                            placeholder="tayo@example.com"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 py-3.5 pl-11 pr-4 text-sm text-[#0B0B0F] dark:text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Phone Input */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-zinc-300">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                          <input
                            type="tel"
                            required
                            placeholder="+234..."
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 py-3.5 pl-11 pr-4 text-sm text-[#0B0B0F] dark:text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
                          />
                        </div>
                      </div>

                      {/* Date Field */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-zinc-300">
                          Target Travel Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                          <input
                            type="date"
                            required
                            value={formData.date}
                            onChange={(e) =>
                              setFormData({ ...formData, date: e.target.value })
                            }
                            className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 py-3.5 pl-11 pr-4 text-sm text-[#0B0B0F] dark:text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Tier Dropdown */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-zinc-300">
                        Select Experience Tier
                      </label>
                      <select
                        value={formData.packageType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            packageType: e.target.value as PackageType,
                          })
                        }
                        className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 py-3.5 px-4 text-sm text-[#0B0B0F] dark:text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 appearance-none cursor-pointer"
                      >
                        <option value="luxury">
                          Luxury Archipelago Tour (₦2,450,000)
                        </option>
                        <option value="romantic">
                          Romantic Cliffside Escape (₦1,850,000)
                        </option>
                        <option value="cultural">
                          Cultural Heritage Journey (₦2,100,000)
                        </option>
                        <option value="custom">
                          Bespoke Tailored Itinerary (Custom)
                        </option>
                      </select>
                    </div>

                    {/* Message Details */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-zinc-300">
                        Additional Requirements
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Detail any dietary requirements, room upgrades, or extra layover plans here..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 py-3.5 px-4 text-sm text-[#0B0B0F] dark:text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D4AF37] py-4 text-sm font-bold uppercase tracking-wider text-[#0B0B0F] transition-all duration-300 hover:bg-[#C5A880] disabled:opacity-50 active:scale-[0.98]"
                    >
                      {isSubmitting ? (
                        <span>Reserving Slot...</span>
                      ) : (
                        <>
                          <span>Submit Booking Details</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="rounded-full bg-emerald-500/10 p-4 text-emerald-500 dark:text-emerald-400">
                      <CheckCircle2 className="h-12 w-12" />
                    </div>
                    <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#0B0B0F] dark:text-white">
                      Inquiry Received
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
                      Thank you,{" "}
                      <span className="font-semibold text-[#0B0B0F] dark:text-white">
                        {formData.name}
                      </span>
                      . A private travel designer will reach out via{" "}
                      <span className="font-semibold text-[#0B0B0F] dark:text-white">
                        {formData.email}
                      </span>{" "}
                      within the next 2 hours.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          packageType: "luxury",
                          date: "",
                          message: "",
                        });
                      }}
                      className="mt-8 text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:underline"
                    >
                      Submit Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
