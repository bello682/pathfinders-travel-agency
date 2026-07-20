"use client";

import Navbar from "./components/Navbar";
import { useTheme } from "./components/ThemeProvider";
import { Sun, Moon } from "lucide-react";
import Hero from "./pages/Hero";
import Destinations from "./pages/Destinations";
import Consultation from "./pages/Consultation";
import Testimonials from "./pages/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar />
      <Hero />
      <Destinations />
      <Consultation />
      <Testimonials />
      <Footer />
      {/* We will build the Catalog, Testimonials, and Form sections next */}
    </>
  );
}
