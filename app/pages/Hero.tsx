// "use client";

// import { motion } from "framer-motion";
// import { ArrowDown, GraduationCap } from "lucide-react";

// export default function Hero() {
//   return (
//     <section className="relative flex min-h-[calc(100vh-80px)] flex-col items-center justify-center overflow-hidden px-6 text-center md:px-12">
//       {/* Background Decorative Gradient Glows (Subtle, Modern) */}
//       <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-30 dark:opacity-20 pointer-events-none">
//         <div className="h-[400px] w-[600px] rounded-full bg-[#D4AF37] blur-[150px]" />
//       </div>

//       {/* Trust Badge */}
//       <motion.div
//         initial={{ opacity: 0, y: 15 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-500/20 bg-zinc-500/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]"
//       >
//         <GraduationCap className="h-4 w-4" />
//         Elite Education & Travel Consultants
//       </motion.div>

//       {/* Bold 3D Headline */}
//       <motion.h1
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.1 }}
//         className="max-w-4xl text-4xl font-extrabold tracking-tight md:text-7xl leading-tight"
//       >
//         Your Gateway to Global <br />
//         <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#C5A880] to-[#FFFFFF] dark:to-white">
//           Study & Success
//         </span>
//       </motion.h1>

//       {/* Spacious Supporting Copy */}
//       <motion.p
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.2 }}
//         className="mt-6 max-w-2xl text-base md:text-lg opacity-85 leading-relaxed font-light"
//       >
//         We streamline school admissions and visa processing for top
//         destinations. Join hundreds of students globally securing paths with
//         Pathfinders.
//       </motion.p>

//       {/* Interaction Buttons */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.3 }}
//         className="mt-10 flex flex-col sm:flex-row items-center gap-5"
//       >
//         <a
//           href="#destinations"
//           className="w-full sm:w-auto rounded-full bg-white text-black dark:bg-[#0B0B0F] dark:text-white border border-zinc-500/20 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:border-[#D4AF37] active:scale-95 shadow-sm"
//         >
//           Explore Destinations
//         </a>
//         <a
//           href="#consultation"
//           className="w-full sm:w-auto rounded-full bg-[#D4AF37] text-black px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[#C5A880] active:scale-95 shadow-md"
//         >
//           Book Consultation
//         </a>
//       </motion.div>

//       {/* Smooth Scroll indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: [0, 1, 0] }}
//         transition={{ repeat: Infinity, duration: 2, delay: 1 }}
//         className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
//       >
//         <ArrowDown className="h-5 w-5 text-[#D4AF37]" />
//       </motion.div>
//     </section>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, GraduationCap } from "lucide-react";

export default function Hero() {
  // Phrases to cycle through
  const words = ["Study & Success", "Visa & Travel", "Growth & Global Careers"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeWord = words[currentWordIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing out letters
        setCurrentText(activeWord.substring(0, currentText.length + 1));
        setTypingSpeed(100); // Steady typing speed

        if (currentText === activeWord) {
          // Pause at the end of the full word
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting letters
        setCurrentText(activeWord.substring(0, currentText.length - 1));
        setTypingSpeed(50); // Faster delete speed

        if (currentText === "") {
          setIsDeleting(false);
          // Move to next phrase in array
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section className="relative flex min-h-[calc(100vh-80px)] flex-col items-center justify-center overflow-hidden px-6 text-center md:px-12">
      {/* Background Decorative Gradient Glows (Subtle, Modern) */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-30 dark:opacity-20 pointer-events-none">
        <div className="h-[400px] w-[600px] rounded-full bg-[#D4AF37] blur-[150px]" />
      </div>

      {/* Trust Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-500/20 bg-zinc-500/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]"
      >
        <GraduationCap className="h-4 w-4" />
        Elite Education & Travel Consultants
      </motion.div>

      {/* Bold 3D Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="max-w-4xl text-4xl font-extrabold tracking-tight md:text-7xl leading-tight"
      >
        Your Gateway to Global <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#C5A880] to-[#FFFFFF] dark:to-white after:content-['|'] after:ml-0.5 after:animate-pulse after:text-[#D4AF37]">
          {currentText}
        </span>
      </motion.h1>

      {/* Spacious Supporting Copy */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-6 max-w-2xl text-base md:text-lg opacity-85 leading-relaxed font-light"
      >
        We streamline school admissions and visa processing for top
        destinations. Join hundreds of students globally securing paths with
        Pathfinders.
      </motion.p>

      {/* Interaction Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-10 flex flex-col sm:flex-row items-center gap-5"
      >
        <a
          href="#destinations"
          className="w-full sm:w-auto rounded-full bg-white text-black dark:bg-[#0B0B0F] dark:text-white border border-zinc-500/20 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:border-[#D4AF37] active:scale-95 shadow-sm"
        >
          Explore Destinations
        </a>
        <a
          href="#consultation"
          className="w-full sm:w-auto rounded-full bg-[#D4AF37] text-black px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[#C5A880] active:scale-95 shadow-md"
        >
          Book Consultation
        </a>
      </motion.div>

      {/* Smooth Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 2, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
      >
        <ArrowDown className="h-5 w-5 text-[#D4AF37]" />
      </motion.div>
    </section>
  );
}
