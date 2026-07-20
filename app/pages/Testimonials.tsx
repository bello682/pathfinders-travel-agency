"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Amara Okezie",
    role: "Art Curator",
    location: "Lagos, Nigeria",
    quote:
      "Pathfinders curated an absolutely flawless honeymoon for us in the Maldives. From the private seaplane transfers to the bespoke sandbank dinners, every single detail was handled with precision. I didn't have to lift a finger.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 2,
    name: "Tunde Eluyemi",
    role: "Tech Entrepreneur",
    location: "London, UK",
    quote:
      "The team’s cultural heritage tour of Kyoto was mind-blowing. Having a local private historian guide us through ancient temples away from the crowds made all the difference. Genuine luxury service.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 3,
    name: "Chioma & Ken",
    role: "Real Estate Developers",
    location: "Abuja, Nigeria",
    quote:
      "We've used several concierge travel agencies in the past, but Pathfinders operates on another level. Their 24/7 support while we were in Greece was outstanding when we wanted to make last-minute yacht charter adjustments.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 transition-colors duration-500 bg-white dark:bg-[#0B0B0F]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
            Trusted by Discriminating Travelers
          </span>
          <h2 className="mt-3 text-3xl font-black md:text-5xl tracking-tight text-[#0B0B0F] dark:text-white uppercase">
            Guest Experiences<span className="text-[#D4AF37]">.</span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Read stories from our community of global adventurers who trusted
            Pathfinders to elevate their journeys into lifelong memories.
          </p>
        </div>

        {/* Staggered Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-500/10 bg-zinc-50/50 dark:bg-[#121217]/50 p-8 transition-all duration-300 hover:border-[#D4AF37]/30"
            >
              {/* Top Quote Icon */}
              <div className="absolute top-6 right-8 text-zinc-200 dark:text-zinc-800/40 pointer-events-none">
                <Quote className="h-12 w-12 transform rotate-180" />
              </div>

              {/* Star Rating Display */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#D4AF37] stroke-[#D4AF37]"
                  />
                ))}
              </div>

              {/* The Review Paragraph */}
              <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed mb-8 italic relative z-10">
                "{item.quote}"
              </p>

              {/* Author Info Block */}
              <div className="flex items-center gap-4 border-t border-zinc-500/10 pt-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-sm font-black text-[#0B0B0F] dark:text-white tracking-wide">
                    {item.name}
                  </h4>
                  <p className="text-xs text-zinc-400 font-medium">
                    {item.role} •{" "}
                    <span className="text-[#D4AF37]/80">{item.location}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
