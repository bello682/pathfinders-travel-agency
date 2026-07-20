// "use client";

// import { useState } from "react";
// import { useTheme } from "./ThemeProvider";
// import { motion, AnimatePresence } from "framer-motion";
// import { Sun, Moon, ArrowUpRight, Menu, X } from "lucide-react";

// export default function Navbar() {
//   const { theme, toggleTheme } = useTheme();
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);

//   // Helper function to close menu when link is clicked
//   const handleLinkClick = () => setIsOpen(false);

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-zinc-500/10 backdrop-blur-md transition-colors duration-500">
//       <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-6 md:px-12">
//         {/* Brand Logo */}
//         <div className="flex items-center gap-2">
//           <span className="text-xl font-black tracking-widest uppercase">
//             Pathfinders<span className="text-[#D4AF37]">.</span>
//           </span>
//         </div>

//         {/* Desktop Navigation Link Menu */}
//         <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide opacity-90">
//           <a
//             href="#destinations"
//             className="transition-colors hover:text-[#D4AF37] duration-300"
//           >
//             Destinations
//           </a>
//           <a
//             href="#testimonials"
//             className="transition-colors hover:text-[#D4AF37] duration-300"
//           >
//             Testimonials
//           </a>
//           <a
//             href="#consultation"
//             className="transition-colors hover:text-[#D4AF37] duration-300"
//           >
//             Book Consultation
//           </a>
//         </nav>

//         {/* Actions (Toggle, CTA, and Burger Icon) */}
//         <div className="flex items-center gap-3 md:gap-4">
//           {/* Animated Sun/Moon Toggle */}
//           <button
//             onClick={toggleTheme}
//             className="p-2.5 rounded-full border border-zinc-500/20 hover:border-[#D4AF37]/50 transition-all duration-300 active:scale-90"
//             aria-label="Toggle Theme"
//           >
//             <motion.div
//               initial={{ rotate: 0, scale: 0.8 }}
//               animate={{ rotate: theme === "dark" ? 180 : 0, scale: 1 }}
//               transition={{ type: "spring", stiffness: 200, damping: 15 }}
//             >
//               {theme === "dark" ? (
//                 <Sun className="h-5 w-5 text-[#D4AF37]" />
//               ) : (
//                 <Moon className="h-5 w-5 text-[#0B0B0F]" />
//               )}
//             </motion.div>
//           </button>

//           {/* Consultation CTA (Hidden on small mobile, visible on tablet/sm upward) */}
//           <a
//             href="#consultation"
//             className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0B0B0F] transition-all duration-300 hover:bg-[#C5A880] active:scale-95"
//           >
//             Book Now
//             <ArrowUpRight className="h-4 w-4" />
//           </a>

//           {/* Mobile/Tablet Burger Menu Button */}
//           <button
//             onClick={toggleMenu}
//             className="p-2.5 rounded-full border border-zinc-500/20 md:hidden hover:border-[#D4AF37]/50 transition-all duration-300 active:scale-90"
//             aria-label="Toggle Menu"
//           >
//             {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile/Tablet Navigation Drawer */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "calc(100vh - 80px)" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.4, ease: "easeInOut" }}
//             className="absolute top-20 left-0 w-full md:hidden overflow-hidden z-40 backdrop-blur-xl bg-[#0B0B0F] dark:bg-[#0B0B0F] border-b border-zinc-500/10"
//           >
//             <div className="flex flex-col justify-between h-full px-8 py-12 border-t border-zinc-500/10">
//               {/* Top Section: Navigation Links */}
//               <nav className="flex flex-col gap-8 text-2xl font-semibold tracking-wide">
//                 <a
//                   href="#destinations"
//                   onClick={handleLinkClick}
//                   className="transition-colors hover:text-[#D4AF37] duration-300"
//                 >
//                   Destinations
//                 </a>
//                 <a
//                   href="#testimonials"
//                   onClick={handleLinkClick}
//                   className="transition-colors hover:text-[#D4AF37] duration-300"
//                 >
//                   Testimonials
//                 </a>
//                 <a
//                   href="#consultation"
//                   onClick={handleLinkClick}
//                   className="transition-colors hover:text-[#D4AF37] duration-300"
//                 >
//                   Book Consultation
//                 </a>
//               </nav>

//               {/* Bottom Section: Dedicated Mobile CTA */}
//               <div className="pt-6 border-t border-zinc-500/10 sm:hidden">
//                 <a
//                   href="#consultation"
//                   onClick={handleLinkClick}
//                   className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] py-4 text-base font-bold uppercase tracking-wider text-[#0B0B0F] transition-all duration-300 hover:bg-[#C5A880]"
//                 >
//                   Book Consultation
//                   <ArrowUpRight className="h-5 w-5" />
//                 </a>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

"use client";

import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const handleLinkClick = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-500/10 backdrop-blur-md transition-colors duration-500 bg-white/80 dark:bg-[#0B0B0F]/80 text-[#0B0B0F] dark:text-white">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-6 md:px-12">
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-black tracking-widest uppercase">
            Pathfinders<span className="text-[#D4AF37]">.</span>
          </span>
        </div>

        {/* Desktop Navigation Link Menu */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide opacity-90">
          <a
            href="#destinations"
            className="transition-colors hover:text-[#D4AF37] duration-300"
          >
            Destinations
          </a>
          <a
            href="#testimonials"
            className="transition-colors hover:text-[#D4AF37] duration-300"
          >
            Testimonials
          </a>
          <a
            href="#consultation"
            className="transition-colors hover:text-[#D4AF37] duration-300"
          >
            Book Consultation
          </a>
        </nav>

        {/* Actions (Toggle, CTA, and Burger Icon) */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Animated Sun/Moon Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-zinc-500/20 hover:border-[#D4AF37]/50 transition-all duration-300 active:scale-90"
            aria-label="Toggle Theme"
          >
            <motion.div
              initial={{ rotate: 0, scale: 0.8 }}
              animate={{ rotate: theme === "dark" ? 180 : 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-[#D4AF37]" />
              ) : (
                <Moon className="h-5 w-5 text-[#0B0B0F]" />
              )}
            </motion.div>
          </button>

          {/* Consultation CTA */}
          <a
            href="#consultation"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0B0B0F] transition-all duration-300 hover:bg-[#C5A880] active:scale-95"
          >
            Book Now
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {/* Mobile/Tablet Burger Menu Button */}
          <button
            onClick={toggleMenu}
            className="p-2.5 rounded-full border border-zinc-500/20 md:hidden hover:border-[#D4AF37]/50 transition-all duration-300 active:scale-90"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100vh - 80px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute top-20 left-0 w-full md:hidden overflow-hidden z-40 backdrop-blur-xl bg-white dark:bg-[#0B0B0F] border-b border-zinc-500/10"
          >
            <div className="flex flex-col justify-between h-full px-8 py-12 border-t border-zinc-500/10">
              {/* Top Section: Navigation Links */}
              <nav className="flex flex-col gap-8 text-2xl font-semibold tracking-wide text-[#0B0B0F] dark:text-white">
                <a
                  href="#destinations"
                  onClick={handleLinkClick}
                  className="transition-colors hover:text-[#D4AF37] duration-300"
                >
                  Destinations
                </a>
                <a
                  href="#testimonials"
                  onClick={handleLinkClick}
                  className="transition-colors hover:text-[#D4AF37] duration-300"
                >
                  Testimonials
                </a>
                <a
                  href="#consultation"
                  onClick={handleLinkClick}
                  className="transition-colors hover:text-[#D4AF37] duration-300"
                >
                  Book Consultation
                </a>
              </nav>

              {/* Bottom Section: Dedicated Mobile CTA */}
              <div className="pt-6 border-t border-zinc-500/10 sm:hidden">
                <a
                  href="#consultation"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] py-4 text-base font-bold uppercase tracking-wider text-[#0B0B0F] transition-all duration-300 hover:bg-[#C5A880]"
                >
                  Book Consultation
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
