"use client";

import { useState, useEffect } from "react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  role: string;
  event: string;
  rating: number;
  content: string;
  date: string;
}

export default function Reviews() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews");
        if (res.ok) {
          const data = await res.json();
          setTestimonials(data);
        }
      } catch (err) {
        console.error("Error fetching reviews:", err);
      }
    };

    fetchReviews();

    window.addEventListener("review-submitted", fetchReviews);
    return () => window.removeEventListener("review-submitted", fetchReviews);
  }, []);

  return (
    <section id="reviews" className="py-20 md:py-24 bg-obsidian-950 relative border-t border-gold-accent/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.02)_0%,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Guest Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            Client Success Stories
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            Read comments and feedback from our hosts who trusted us to design their milestone dining celebrations.
          </p>
        </div>

        {/* Testimonials List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch mb-16">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-5 md:p-6 rounded-2xl glassmorphism-card border border-gold-accent/5 backdrop-blur-sm flex flex-col justify-between space-y-4 hover:scale-[1.02]"
            >
              <div className="space-y-3">
                {/* Stars */}
                <div className="flex space-x-1">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} size={11} className="text-gold-accent fill-gold-accent" />
                  ))}
                </div>

                {/* Quote Icon */}
                <Quote size={18} className="text-gold-accent/25" />

                <p className="text-xs font-sans text-gold-200/80 leading-relaxed font-light italic">
                  &ldquo;{test.content}&rdquo;
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center justify-between border-t border-gold-500/10 pt-3.5">
                <div className="space-y-0.5">
                  <h4 className="font-serif text-sm font-bold text-gold-50">
                    {test.name}
                  </h4>
                  <span className="text-[9.5px] font-sans text-gold-200/50">
                    {test.role} • <span className="text-gold-accent/70">{test.event}</span>
                  </span>
                </div>
                <span className="text-[8.5px] font-sans text-gold-200/30 font-bold uppercase tracking-wider">
                  {test.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
