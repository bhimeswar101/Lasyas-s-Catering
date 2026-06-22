"use client";

import { Leaf, Award, ChefHat, Clock, Sparkles, Receipt, HandHelping } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const items = [
    {
      icon: <Leaf className="text-gold-accent w-6 h-6" />,
      title: "Fresh Ingredients",
      desc: "We source our vegetables daily and grind our own proprietary spices to deliver traditional authentic taste."
    },
    {
      icon: <Award className="text-gold-accent w-6 h-6" />,
      title: "Experienced Team",
      desc: "Over 10 years of experience managing banquets, cooking with passion, and handling large-scale events."
    },
    {
      icon: <ChefHat className="text-gold-accent w-6 h-6" />,
      title: "Custom Menus",
      desc: "We tailor every single menu item to match your guest preferences, food tolerances, and budget requirements."
    },
    {
      icon: <Clock className="text-gold-accent w-6 h-6" />,
      title: "On-Time Service",
      desc: "Punctuality is our guarantee. Food is cooked fresh, transported safely, and served hot at the exact minute."
    },
    {
      icon: <Sparkles className="text-gold-accent w-6 h-6" />,
      title: "Professional Presentation",
      desc: "Elegant traditional setups with brass containers, banana leaf aesthetics, and clean premium linen."
    },
    {
      icon: <Receipt className="text-gold-accent w-6 h-6" />,
      title: "Affordable Packages",
      desc: "Luxury hospitality made accessible. Clear pricing structures with no hidden taxes or fees."
    },
    {
      icon: <HandHelping className="text-gold-accent w-6 h-6" />,
      title: "Premium Hospitality",
      desc: "Our waitstaff are well-trained, polite, and ensure your guests are served with genuine warmth."
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-obsidian-950 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-emerald-900/5 filter blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Catering Advantages
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            Why Choose Lasya&apos;s Catering
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            We don&apos;t just serve food; we craft complete hospitality experiences that will keep your guests talking for years.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-9 items-stretch">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`p-4.5 sm:p-5 rounded-2xl glassmorphism-card border border-gold-accent/5 backdrop-blur-sm flex flex-col space-y-3 justify-between hover:scale-[1.02] ${
                idx === items.length - 1 ? "md:col-span-2 lg:col-span-3 xl:col-span-1 border-emerald-900/20 bg-emerald-950/5" : ""
              }`}
            >
              <div className="space-y-3">
                <div className="p-2.5 bg-obsidian-900 border border-gold-accent/10 rounded-xl flex items-center justify-center w-fit">
                  {item.icon}
                </div>
                
                <h3 className="font-serif text-sm font-bold text-gold-50 tracking-wide">
                  {item.title}
                </h3>
                
                <p className="text-[11px] font-sans text-gold-200/60 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              {/* Accent micro-link indicator */}
              <div className="pt-2 text-[9px] font-sans text-gold-accent/40 uppercase tracking-widest font-bold select-none group-hover:text-gold-accent/80 transition-colors">
                Quality Standard • Verified
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
