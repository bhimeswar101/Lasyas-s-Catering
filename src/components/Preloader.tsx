"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [lettersReveal, setLettersReveal] = useState(false);
  const [soundReady, setSoundReady] = useState(false);

  const brandName = "LASYA'S CATERING";
  
  useEffect(() => {
    // Stage 1: Trigger letter animations
    const timer1 = setTimeout(() => {
      setLettersReveal(true);
    }, 400);

    // Stage 2: Signal completion to parent
    const timer2 = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  // Containers for staggered child letters
  const containerVars = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const letterVars = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as const, // Custom luxury easing
      },
    },
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian-900 select-none overflow-hidden">
      {/* Abstract luxury backdrop elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Main Brand Text Reveal */}
      <motion.div
        variants={containerVars}
        initial="hidden"
        animate={lettersReveal ? "visible" : "hidden"}
        className="flex flex-wrap items-center justify-center px-4"
      >
        {brandName.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={letterVars}
            className={`font-serif text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-[0.2em] md:tracking-[0.3em] ${
              char === " " ? "mr-4 md:mr-8" : "bg-gradient-to-r from-gold-100 via-gold-accent to-gold-700 bg-clip-text text-transparent"
            }`}
          >
            {char}
          </motion.span>
        ))}
      </motion.div>

      {/* Cinematic subtitle details */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: lettersReveal ? 0.7 : 0 }}
        transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
        className="mt-8 flex flex-col items-center text-center space-y-1.5"
      >
        <span className="text-[10px] md:text-xs tracking-[0.4em] font-sans font-medium text-gold-200 uppercase">
          Vijayawada, Andhra Pradesh
        </span>
        <div className="w-12 h-[1px] bg-gold-500/30 my-1" />
        <span className="text-[9px] md:text-[10px] tracking-[0.6em] font-sans text-gold-accent/70 uppercase">
          Est. 2016
        </span>
      </motion.div>

      {/* Soft sound-ready indicator (structural placeholder for ambient interactions) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: lettersReveal ? 0.4 : 0 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 text-[9px] tracking-[0.2em] font-sans text-gold-200/50 uppercase cursor-pointer hover:text-gold-accent transition-colors flex items-center gap-2"
        onClick={() => setSoundReady(!soundReady)}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-gold-accent/70 block animate-ping" />
        {soundReady ? "Sound Enabled" : "Sound Enabled (Auto-Ready)"}
      </motion.div>
    </div>
  );
}
