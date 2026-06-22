"use client";

import { useRef } from "react";
import { Sparkles, Award, BadgeCheck, UtensilsCrossed } from "lucide-react";
import { motion, useInView } from "framer-motion";

export default function AboutUs() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });

  const milestones = [
    {
      icon: <Award className="text-gold-accent w-5 h-5" />,
      title: "Decade of Dedication",
      text: "Serving Vijayawada and surrounding Andhra districts since 2016, perfecting recipes passed down generations."
    },
    {
      icon: <UtensilsCrossed className="text-gold-accent w-5 h-5" />,
      title: "Gourmet Craftsmanship",
      text: "Authentic wood-fire preparations for traditional items and modern culinary arts for global fusion cuisines."
    },
    {
      icon: <BadgeCheck className="text-gold-accent w-5 h-5" />,
      title: "Unmatched Hygiene",
      text: "Strict compliance with international safety protocols. Certified kitchen infrastructure and trained personnel."
    }
  ];

  return (
    <section id="about" className="py-20 md:py-24 bg-obsidian-950 relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-emerald-900/5 filter blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Story Telling Image Banner */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative group"
          >
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-gold-accent/20 to-emerald-900/20 opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500" />
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] border border-gold-accent/10 shadow-2xl">
              <img
                src="/images/banquet_hero.png"
                alt="Lasya's Catering Heritage"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent opacity-80" />
              
              {/* Floating badge inside image */}
              <div className="absolute bottom-6 left-6 right-6 glassmorphism p-5 rounded-xl border border-gold-accent/20">
                <span className="font-serif italic text-gold-accent text-lg font-bold block mb-1">
                  &ldquo;A Culinary Tradition&rdquo;
                </span>
                <span className="text-[10px] font-sans text-gold-200/70 tracking-widest uppercase">
                  From traditional banquets to royal receptions
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Copy */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="space-y-3">
              <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase flex items-center gap-2">
                <Sparkles size={12} className="animate-spin-slow" />
                Our Heritage
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight leading-tight">
                Crafting Culinary Legacies in Vijayawada
              </h2>
              <div className="w-12 h-[1px] bg-gold-500/30 my-3" />
            </div>

            <p className="text-sm font-sans text-gold-200/80 leading-relaxed font-light">
              Lasya&apos;s Catering has proudly served Vijayawada and surrounding regions for over a decade, delivering memorable dining experiences through exceptional food quality, professional service, and micro-attention to details.
            </p>
            
            <p className="text-sm font-sans text-gold-200/80 leading-relaxed font-light">
              Under the culinary vision of our founder, we specialize in authentic Andhra and South Indian cuisines, serving traditional wedding banquets (*Kalyana Virundhu*), corporate functions, and modern celebrations with equivalent elegance. We merge centuries-old cooking techniques with state-of-the-art styling.
            </p>

            {/* Achievement Milestones list */}
            <div className="space-y-4 pt-4">
              {milestones.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                  className="flex gap-4 p-4 rounded-xl glassmorphism-card border border-gold-accent/5"
                >
                  <div className="p-2.5 h-10 w-10 bg-obsidian-900 border border-gold-accent/15 rounded-lg flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-sm font-bold text-gold-50 tracking-wide">
                      {item.title}
                    </h4>
                    <p className="text-xs font-sans text-gold-200/60 leading-relaxed font-light">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
          
        </div>
      </div>
    </section>
  );
}
