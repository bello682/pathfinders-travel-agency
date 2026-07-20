"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Star } from "lucide-react";

interface Destination {
  id: number;
  title: string;
  location: string;
  image: string;
  rating: number;
  price: string;
  duration: string;
  tag: string;
}

const destinations: Destination[] = [
  {
    id: 1,
    title: "The Maldives Archipelago",
    location: "Indian Ocean",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    price: "₦2,450,000",
    duration: "7 Days",
    tag: "Luxury Travel",
  },
  {
    id: 2,
    title: "Santorini Cliffside Escape",
    location: "Cyclades, Greece",
    image:
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    price: "₦1,850,000",
    duration: "5 Days",
    tag: "Romantic Getaway",
  },
  {
    id: 3,
    title: "Kyoto Heritage Tour",
    location: "Honshu, Japan",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    price: "₦2,100,000",
    duration: "8 Days",
    tag: "Cultural Tour",
  },
];

export default function Destinations() {
  return (
    <section
      id="destinations"
      className="py-24 transition-colors duration-500 bg-white dark:bg-[#0B0B0F]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Curated Escapes
            </span>
            <h2 className="mt-3 text-3xl font-black md:text-5xl tracking-tight text-[#0B0B0F] dark:text-white uppercase">
              Popular Destinations<span className="text-[#D4AF37]">.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Handpicked luxury packages crafted for those who value exclusive
            experiences and seamless travel itineraries.
          </p>
        </div>

        {/* Dynamic Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: destination.id * 0.1 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-500/10 bg-zinc-50/50 dark:bg-[#121217]/50 p-4 transition-all duration-300 hover:border-[#D4AF37]/30"
            >
              {/* Card Thumbnail Layout */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
                <img
                  src={destination.image}
                  alt={destination.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Float Badge Tag */}
                <span className="absolute top-4 left-4 rounded-full bg-white/95 dark:bg-[#0B0B0F]/95 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#0B0B0F] dark:text-white shadow-sm border border-zinc-500/10">
                  {destination.tag}
                </span>
              </div>

              {/* Card Meta details */}
              <div className="flex-1 py-6 px-2">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-medium">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {destination.location}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-zinc-800 dark:text-zinc-200">
                    <Star className="h-3.5 w-3.5 fill-[#D4AF37] stroke-[#D4AF37]" />
                    {destination.rating}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#0B0B0F] dark:text-white group-hover:text-[#D4AF37] transition-colors duration-300">
                  {destination.title}
                </h3>

                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-zinc-400">
                  <span>Duration</span>
                  <span className="text-[#0B0B0F] dark:text-zinc-200">
                    {destination.duration}
                  </span>
                </div>
              </div>

              {/* CTA Action Bar */}
              <div className="mt-auto border-t border-zinc-500/10 pt-4 pb-2 px-2 flex items-center justify-between">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-400 font-medium">
                    All-Inclusive
                  </span>
                  <span className="text-lg font-black text-[#0B0B0F] dark:text-white tracking-tight">
                    {destination.price}
                  </span>
                </div>
                <a
                  href="#consultation"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-500/20 bg-white dark:bg-zinc-900 text-[#0B0B0F] dark:text-white transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#0B0B0F] group-hover:border-[#D4AF37] active:scale-95"
                  aria-label={`Inquire about ${destination.title}`}
                >
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
