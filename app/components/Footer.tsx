"use client";

import { useState } from "react";
import { ArrowUpRight, Send, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-zinc-500/10 transition-colors duration-500 bg-white dark:bg-[#0B0B0F] text-[#0B0B0F] dark:text-white pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-zinc-500/10">
          {/* Column 1: Brand & Bio (Spans 4 columns on large screens) */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-2xl font-black tracking-widest uppercase">
              Pathfinders<span className="text-[#D4AF37]">.</span>
            </span>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-sm">
              Crafting curated journeys and bespoke travel itineraries for
              discerning adventurers who appreciate the art of wandering.
            </p>
            {/* Direct Contact Metadata */}
            <div className="space-y-3 pt-2 text-xs font-semibold text-zinc-400">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D4AF37]" />
                Lekki Phase 1, Lagos, Nigeria
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                +234 (0) 812 345 6789
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links (Spans 2 columns) */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#destinations"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  Destinations
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#consultation"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  Book Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Admin (Spans 2 columns) */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#privacy"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#careers"
                  className="text-zinc-500 dark:text-zinc-400 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Availability Box (Spans 4 columns) */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Concierge
            </h4>

            {/* Quick Contact Actions (No Backend Needed) */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:hello@pathfinders.com"
                className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-3 text-xs font-semibold tracking-wide text-[#0B0B0F] dark:text-white transition-all hover:border-[#D4AF37]/40 hover:bg-zinc-100 dark:hover:bg-zinc-900 w-full sm:w-auto"
              >
                <Mail className="h-4 w-4 text-[#D4AF37]" />
                Email Support
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-3 text-xs font-semibold tracking-wide text-[#0B0B0F] dark:text-white transition-all hover:border-[#D4AF37]/40 hover:bg-zinc-100 dark:hover:bg-zinc-900 w-full sm:w-auto"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                Call Concierge
              </a>
            </div>

            {/* Operational Status Box */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
              <div className="flex items-center gap-3 text-xs text-[#0B0B0F] dark:text-white">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
                <span className="font-medium">
                  Booking lines are currently open
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                Mon – Sat: 9:00 AM – 6:00 PM (GMT)
                <br />
                Response time for consultations is under 12 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
          <p>
            © {new Date().getFullYear()} Pathfinders Agency. All Rights
            Reserved.
          </p>

          {/* Social Coordinates */}
          <div className="flex items-center gap-6">
            <a
              href="#instagram"
              className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors duration-300"
            >
              Instagram <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#twitter"
              className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors duration-300"
            >
              Twitter <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#linkedin"
              className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors duration-300"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
