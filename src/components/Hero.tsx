"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, Flame } from "lucide-react";
import ThreeBanquet from "./ThreeBanquet";
import { motion } from "framer-motion";

interface HeroProps {
  onScrollToCalculator: () => void;
  onScrollToMenu: () => void;
  setNavbarLogoVisible: (visible: boolean) => void;
}

export default function Hero({ onScrollToCalculator, onScrollToMenu, setNavbarLogoVisible }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      // Once the top of the hero starts scrolling out (scrollY > 100), we reveal the navbar logo
      const scrolled = window.scrollY > 120;
      setNavbarLogoVisible(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [setNavbarLogoVisible]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-center bg-obsidian-900 overflow-hidden pt-20 rounded-t-2xl lg:rounded-t-3xl"
    >
      {/* Dynamic Background Accents */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-gold-accent/5 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-emerald-900/10 filter blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#ffd700_1px,transparent_1px),linear-gradient(to_bottom,#ffd700_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* Main Grid Layout: Info Left, 3D Right */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 py-12 lg:py-20">
        
        {/* Left Column: Premium Copywriting & CTAs */}
        <div className="lg:col-span-6 flex flex-col space-y-6 text-center lg:text-left pt-6 lg:pt-0">
          
          {/* Micro Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center justify-center lg:justify-start space-x-2 text-[10px] md:text-xs tracking-[0.3em] font-sans font-bold text-gold-accent uppercase"
          >
            <Flame size={14} className="text-gold-accent animate-pulse" />
            <span>Award-Winning Culinary Artistry</span>
          </motion.div>

          {/* Luxury Large Central Brand Logo (Fades on scroll) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col space-y-2 select-none"
          >
            <h1 className="font-serif text-4xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.1]">
              <span className="block text-gold-50">Premium Catering</span>
              <span className="block bg-gradient-to-r from-gold-100 via-gold-accent to-gold-700 bg-clip-text text-transparent font-medium italic mt-2">
                For Every Celebration
              </span>
            </h1>
          </motion.div>

          {/* Subtext description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base text-gold-200 font-sans leading-relaxed max-w-lg mx-auto lg:mx-0 font-light"
          >
            Serving Vijayawada and surrounding regions with unforgettable South Indian gourmet cuisine, impeccable hospitality, and grand presentations for over 10 years.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <button
              onClick={onScrollToCalculator}
              className="w-full sm:w-auto px-8 py-4 rounded-full font-sans text-xs font-bold tracking-[0.2em] uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 hover:scale-[1.03] transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.35)]"
            >
              Get Instant Quote
            </button>
            <button
              onClick={onScrollToMenu}
              className="w-full sm:w-auto px-8 py-4 rounded-full font-sans text-xs font-bold tracking-[0.2em] uppercase border border-gold-accent/40 text-gold-50 hover:border-gold-accent hover:bg-gold-accent/5 transition-all duration-300"
            >
              Explore Menu
            </button>
          </motion.div>
        </div>

        {/* Right Column: 3D Banquet Canvas */}
        <div className="lg:col-span-6 w-full h-[400px] sm:h-[500px] lg:h-[650px] relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            <ThreeBanquet />
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 cursor-pointer z-10 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-gold-200">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-gold-accent" />
        </motion.div>
      </div>
    </section>
  );
}
