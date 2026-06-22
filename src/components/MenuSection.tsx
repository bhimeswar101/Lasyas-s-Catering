"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  isVeg: boolean;
  image: string;
  popular?: boolean;
}

interface MenuSectionProps {
  menuItems: MenuItem[];
}

export default function MenuSection({ menuItems }: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [vegOnly, setVegOnly] = useState(false);

  const categories = [
    { id: "all", name: "All Items" },
    { id: "starters", name: "Starters" },
    { id: "rice", name: "Rice & Biryani" },
    { id: "chicken", name: "Chicken Specials" },
    { id: "mutton", name: "Mutton Specials" },
    { id: "fish", name: "Fish & Seafood" },
    { id: "vegetarian", name: "Vegetarian" },
    { id: "specials", name: "South Indian Specials" },
    { id: "drinks", name: "Drinks" },
    { id: "desserts", name: "Desserts" },
  ];

  // Filtering Logic
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesVeg = !vegOnly || item.isVeg;
    return matchesSearch && matchesCategory && matchesVeg;
  });

  const menuCategories = categories.filter((cat) => cat.id !== "all");

  const renderItem = (item: MenuItem) => (
    <div
      key={item.id}
      className="flex items-center py-3.5 border-b border-gold-500/5 group hover:border-gold-accent/15 transition-all duration-300"
    >
      {/* Veg/Non-Veg Dot Indicator */}
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 mr-3 ${item.isVeg ? "bg-emerald-400" : "bg-red-500"}`} />
      <h3 className="font-serif text-sm md:text-base font-medium text-gold-50 group-hover:text-gold-accent transition-colors">
        {item.name}
      </h3>
    </div>
  );

  return (
    <section id="menu" className="py-20 md:py-24 bg-obsidian-950 relative border-t border-gold-accent/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.02)_0%,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Catering Menu
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            Discover Our Cuisine
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            Browse our detailed collection of culinary items. Build your custom event quote using the Cart Builder or Bookings section below.
          </p>
        </div>

        {/* Filter Controls (Search + Veg Toggle) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 w-full">
          {/* Live Search Input */}
          <div className="relative w-full max-w-md">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-200/40" />
            <input
              type="text"
              placeholder="Search dishes (e.g. Biryani, Dosa, Paneer...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-6 py-3.5 rounded-full font-sans text-xs bg-obsidian-900 border border-gold-accent/10 focus:border-gold-accent/40 text-gold-50 placeholder-gold-200/30 focus:outline-none focus:ring-1 focus:ring-gold-accent/40 transition-all duration-300"
            />
          </div>

          {/* Veg Only Switch */}
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center space-x-2.5 px-6 py-3.5 rounded-full border text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 shrink-0 ${
              vegOnly
                ? "bg-emerald-900/20 text-emerald-300 border-emerald-500/40"
                : "bg-obsidian-900 text-gold-200/70 border-gold-accent/10 hover:border-gold-accent/30"
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${vegOnly ? "bg-emerald-400 animate-pulse" : "bg-gold-500/30"}`} />
            <span>Veg Only Dishes</span>
          </button>
        </div>

        {/* Category Carousel (Horizontal Scroll on Mobile) */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-12 scrollbar-thin scrollbar-thumb-gold-900/30 scrollbar-track-transparent no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-5 py-3 rounded-full text-[10px] font-sans font-bold tracking-widest uppercase transition-all duration-300 border ${
                selectedCategory === cat.id
                  ? "bg-gold-accent text-obsidian-900 border-gold-accent"
                  : "bg-obsidian-900 text-gold-200/60 border-gold-accent/5 hover:border-gold-accent/20"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Food Items List divided by categories */}
        <div className="space-y-16">
          {selectedCategory === "all" ? (
            menuCategories.map((cat) => {
              const itemsInCategory = filteredItems.filter((item) => item.category === cat.id);
              if (itemsInCategory.length === 0) return null;

              return (
                <motion.div
                  layout
                  key={cat.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-5"
                >
                  <h3 className="font-serif text-lg md:text-xl font-bold text-gold-accent border-b border-gold-500/10 pb-2.5 uppercase tracking-widest">
                    {cat.name}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-1">
                    {itemsInCategory.map(renderItem)}
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-5"
            >
              <h3 className="font-serif text-lg md:text-xl font-bold text-gold-accent border-b border-gold-500/10 pb-2.5 uppercase tracking-widest">
                {categories.find((c) => c.id === selectedCategory)?.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-1">
                {filteredItems.map(renderItem)}
              </div>
            </motion.div>
          )}
        </div>

        {/* Empty state visual */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="font-serif text-gold-200/60 text-lg">No dishes matching your filter.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setVegOnly(false);
              }}
              className="mt-4 inline-block px-5 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-widest bg-gold-accent text-obsidian-900"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
