"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface Package {
  name: string;
  price: string;
  badge?: string;
  capacity: string;
  events: string;
  dishes: string[];
  features: string[];
  glow?: boolean;
}

export default function Packages() {
  const packages: Package[] = [
    {
      name: "Silver Package",
      price: "₹350",
      capacity: "100 - 300 Guests",
      events: "Birthdays, Festivals, Small Gatherings",
      dishes: ["1 Starter", "1 Traditional Sweet", "Bagara/Plain Rice", "Sambhar & Rasam", "3 Veg Curries", "Curd & Appadams"],
      features: [
        "Standard buffet setup",
        "Traditional presentation",
        "Basic dining service staff",
        "Disposable premium plates",
      ]
    },
    {
      name: "Gold Package",
      price: "₹550",
      badge: "Most Popular",
      capacity: "250 - 800 Guests",
      events: "Engagements, Housewarmings, Corporate Dinners",
      dishes: ["2 Starters", "2 Premium Sweets", "Veg Biryani / Pulav", "1 Non-Veg / Special Veg Dish", "Paneer/Mushroom Curry", "Live Dosa / Jalebi Counter"],
      features: [
        "Premium glassmorphic buffet setup",
        "Uniformed waiters & catering supervisors",
        "Premium melamine cutlery & glassware",
        "Interactive live food counters",
        "Custom menu consultation"
      ],
      glow: true
    },
    {
      name: "Platinum Royal",
      price: "₹850",
      capacity: "500+ Guests",
      events: "Weddings, Grand Receptions, VIP Galas",
      dishes: ["4 Starters (Veg & Non-Veg)", "3 Elite Desserts", "Hyderabadi Chicken Biryani", "Nellore Mutton Curry", "Live Tandoor & Chaat Counters", "Mocktail & Elaneer Bar"],
      features: [
        "Royal brass & silver chafing setup",
        "VIP dedicated table service",
        "High-end bone china tableware",
        "Multi-cuisine active live counters",
        "Floral & theme buffet decoration",
        "Dedicated guest relation managers"
      ]
    }
  ];

  const comparisonFeatures = [
    { name: "Live Counter Options", silver: "1 Counter", gold: "2 Counters", platinum: "Unlimited" },
    { name: "Service Staff Ratio", silver: "1 per 40 guests", gold: "1 per 25 guests", platinum: "1 per 15 guests + VIP Table" },
    { name: "Tableware", silver: "High-grade Biodegradable", gold: "Melamine & Glassware", platinum: "Royal Bone China & Brass Chafing" },
    { name: "Setup Decorations", silver: "Standard Buffet Canopy", gold: "Premium Theme Canopy", platinum: "Luxury Floral Buffet Design" },
    { name: "Mocktail Bar", silver: "✕", gold: "1 Welcome Drink", platinum: "Custom Mocktail & Coconut Bar" },
    { name: "Menu Customization", silver: "Limited", gold: "Flexible", platinum: "100% Fully Tailored" }
  ];

  return (
    <section id="packages" className="py-32 bg-obsidian-900 relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold-accent/5 filter blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Catering Packages
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            Curated Culinary Tiers
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            Choose from our pre-configured luxury menus, or customize every element to match the grandeur of your celebration.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20 items-stretch">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`relative rounded-2xl flex flex-col justify-between p-6 md:p-6.5 glassmorphism-card border ${
                pkg.glow 
                  ? "border-gold-accent/40 shadow-[0_15px_40px_-10px_rgba(212,175,55,0.18)] lg:-translate-y-4" 
                  : "border-gold-accent/10"
              }`}
            >
              {pkg.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-sans font-bold uppercase tracking-widest bg-gold-accent text-obsidian-900 shadow-lg shadow-gold-accent/20">
                  {pkg.badge}
                </span>
              )}

              <div className="space-y-4.5">
                <div>
                  <h3 className="font-serif text-xl font-bold text-gold-50">
                    {pkg.name}
                  </h3>
                  <p className="text-[10px] font-sans text-gold-200/40 mt-1 uppercase tracking-wider">
                    {pkg.events}
                  </p>
                </div>

                <div className="flex items-baseline space-x-1 border-y border-gold-500/10 py-3.5">
                  <span className="text-xl md:text-2xl font-serif font-extrabold text-gold-accent">
                    {pkg.price}
                  </span>
                  <span className="text-[10px] font-sans text-gold-200/50">
                    / plate onwards
                  </span>
                  <span className="text-[10px] font-sans text-gold-accent font-semibold ml-auto uppercase tracking-wider">
                    {pkg.capacity}
                  </span>
                </div>

                {/* Popular Dishes Preview */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-sans text-gold-200 font-bold uppercase tracking-wider">
                    Menu Preview
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {pkg.dishes.map((dish, i) => (
                      <span key={i} className="text-[9px] font-sans bg-obsidian-950/80 text-gold-100 border border-gold-accent/10 px-2 py-0.5 rounded-full">
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 pt-1">
                  <h4 className="text-[10px] font-sans text-gold-200 font-bold uppercase tracking-wider">
                    Service Features
                  </h4>
                  <ul className="space-y-2">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2 text-[11px] font-sans text-gold-200/70">
                        <Check size={12} className="text-gold-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Package CTA */}
              <div className="pt-6">
                <a
                  href="#booking"
                  className={`block w-full text-center py-3 rounded-xl text-[10px] font-sans font-bold tracking-widest uppercase transition-all duration-300 ${
                    pkg.glow
                      ? "bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 hover:shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                      : "border border-gold-accent/30 text-gold-accent hover:border-gold-accent hover:bg-gold-accent/5"
                  }`}
                >
                  Select Package
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="hidden md:block">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="font-serif text-xl font-bold text-gold-50">
              Detailed Feature Comparison
            </h3>
            <p className="text-[11px] font-sans text-gold-200/50 uppercase tracking-widest mt-1">
              Analyze all service specs side by side
            </p>
          </div>

          <div className="glassmorphism-card rounded-2xl overflow-hidden border border-gold-accent/10">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-obsidian-950 border-b border-gold-accent/10 text-xs font-sans font-bold uppercase tracking-widest text-gold-accent">
                  <th className="p-6 w-2/5">Catering Features</th>
                  <th className="p-6">Silver</th>
                  <th className="p-6">Gold</th>
                  <th className="p-6">Platinum Royal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-500/5 text-xs font-sans text-gold-200/80">
                {comparisonFeatures.map((row, index) => (
                  <tr key={index} className="hover:bg-obsidian-950/30 transition-colors">
                    <td className="p-6 font-medium text-gold-50">{row.name}</td>
                    <td className="p-6 text-gold-200/60">{row.silver}</td>
                    <td className="p-6 font-semibold text-gold-accent">{row.gold}</td>
                    <td className="p-6 text-gold-100">{row.platinum}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
