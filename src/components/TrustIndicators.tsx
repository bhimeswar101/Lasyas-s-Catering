"use client";

import { useEffect, useState, useRef } from "react";
import { Award, Users, Utensils, Calendar } from "lucide-react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  value: number;
  duration?: number;
}

function Counter({ value, duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const stepTime = Math.max(Math.floor((duration * 1000) / end), 15);

    const timer = setInterval(() => {
      start += Math.ceil(end / 60); // Speed up increments for high numbers
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(start);
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, duration, inView]);

  return <span ref={ref}>{count}</span>;
}

export default function TrustIndicators() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 0.1 });

  const stats = [
    {
      icon: <Award className="text-gold-accent w-6 h-6" />,
      number: 10,
      suffix: "+",
      label: "Years Experience",
      description: "Crafting fine dining memories"
    },
    {
      icon: <Calendar className="text-gold-accent w-6 h-6" />,
      number: 500,
      suffix: "+",
      label: "Events Served",
      description: "Weddings, corporates & parties"
    },
    {
      icon: <Users className="text-gold-accent w-6 h-6" />,
      number: 1000,
      suffix: "+",
      label: "Happy Clients",
      description: "Trusting our culinary creations"
    },
    {
      icon: <Utensils className="text-gold-accent w-6 h-6" />,
      number: 100,
      suffix: "%",
      label: "Premium Ingredients",
      description: "Authentic spices & fresh produce"
    }
  ];

  return (
    <div className="relative py-20 bg-obsidian-950 border-y border-gold-accent/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(212,175,55,0.02)_0%,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div 
          ref={containerRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex flex-col items-center text-center space-y-3 p-4 rounded-2xl glassmorphism-card border border-gold-accent/5 backdrop-blur-sm"
            >
              <div className="p-3 bg-obsidian-900 border border-gold-accent/10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              
              <div className="flex flex-col space-y-1">
                <span className="font-serif text-3xl md:text-4xl font-extrabold text-gold-50 tracking-tight">
                  <Counter value={stat.number} />
                  <span className="text-gold-accent ml-0.5">{stat.suffix}</span>
                </span>
                
                <span className="font-sans text-xs tracking-wider text-gold-200 font-bold uppercase">
                  {stat.label}
                </span>
              </div>
              
              <span className="text-[11px] font-sans text-gold-200/50 leading-relaxed max-w-[150px]">
                {stat.description}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
