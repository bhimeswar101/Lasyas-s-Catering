"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { name: "All", id: "all" },
    { name: "Weddings", id: "weddings" },
    { name: "Receptions", id: "receptions" },
    { name: "Corporate", id: "corporate" },
    { name: "Housewarmings", id: "housewarming" },
    { name: "Festivals", id: "festivals" },
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Royal Andhra Wedding",
      category: "weddings",
      image: "/images/wedding_catering.png",
      description: "A grand traditional wedding feast featuring 32 authentic South Indian dishes served on banana leaves under luxury marigold setups."
    },
    {
      id: 2,
      title: "Elite Corporate Banquet",
      category: "corporate",
      image: "/images/corporate_catering.png",
      description: "Gourmet catering for 500 delegates with active food stations, fusion appetizers, and professional hospitality."
    },
    {
      id: 3,
      title: "Traditional Housewarming",
      category: "housewarming",
      image: "/images/festival_feast.png",
      description: "Authentic pullihora, payasam, and traditional sweets cooked using pure cow ghee to welcome positive energy."
    },
    {
      id: 4,
      title: "Grand Reception Dinner",
      category: "receptions",
      image: "/images/banquet_hero.png",
      description: "Elegant buffet displays, live dosa stations, and royal Hyderabadi Dum Biryani serving 800+ guests in Vijayawada."
    },
    {
      id: 5,
      title: "Sankranti Festival Feast",
      category: "festivals",
      image: "/images/festival_feast.png",
      description: "A rich harvest feast showcasing sweet pongal, traditional curries, and regional Andhra delicacies."
    },
    {
      id: 6,
      title: "Outdoor Fusion Reception",
      category: "receptions",
      image: "/images/wedding_catering.png",
      description: "Elegant sunset table arrangements, live mocktail bars, and modern Indian catering menus."
    }
  ];

  // Filtering items
  const filteredItems = activeTab === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeTab);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  return (
    <section id="gallery" className="py-32 bg-obsidian-900 relative">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold-accent/5 filter blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Visual Storytelling
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            Our Catering Gallery
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            Take a visual tour of our culinary craftsmanship, elegant banquet setups, and memorable moments created across Vijayawada.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-12">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 border ${
                activeTab === tab.id
                  ? "bg-gold-accent text-obsidian-900 border-gold-accent"
                  : "bg-obsidian-800/50 text-gold-200/70 border-gold-accent/10 hover:border-gold-accent/30 hover:text-gold-50"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Gallery Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3] glassmorphism-card border border-gold-accent/5 shadow-lg shadow-black/30"
                onClick={() => setLightboxIndex(index)}
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <span className="text-[9px] tracking-[0.2em] font-sans font-bold text-gold-accent uppercase mb-1.5 block">
                    {item.category.replace("-", " ")}
                  </span>
                  <h3 className="font-serif text-lg md:text-xl font-bold text-gold-50 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs font-sans text-gold-200/70 leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {item.description}
                  </p>
                </div>

                {/* Maximize Button */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-obsidian-900/80 border border-gold-accent/20 text-gold-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-90 group-hover:scale-100">
                  <Maximize2 size={13} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-obsidian-950/98 flex flex-col items-center justify-center p-4 md:p-8 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-gold-accent/20 bg-obsidian-900/80 text-gold-200 hover:text-gold-accent hover:border-gold-accent transition-all z-50"
            >
              <X size={20} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full border border-gold-accent/20 bg-obsidian-900/80 text-gold-200 hover:text-gold-accent hover:border-gold-accent transition-all z-50"
            >
              <ChevronLeft size={20} />
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full border border-gold-accent/20 bg-obsidian-900/80 text-gold-200 hover:text-gold-accent hover:border-gold-accent transition-all z-50"
            >
              <ChevronRight size={20} />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-4xl flex flex-col md:flex-row bg-obsidian-900 border border-gold-accent/15 rounded-2xl overflow-hidden shadow-2xl shadow-black/80"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Media Section */}
              <div className="w-full md:w-3/5 bg-black flex items-center justify-center aspect-[4/3] md:aspect-auto">
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Information Section */}
              <div className="w-full md:w-2/5 p-8 flex flex-col justify-center space-y-4">
                <span className="text-[10px] tracking-[0.22em] font-sans font-bold text-gold-accent uppercase">
                  {filteredItems[lightboxIndex].category.replace("-", " ")}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-bold text-gold-50">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <div className="w-12 h-[1px] bg-gold-500/20" />
                <p className="text-xs font-sans text-gold-200/80 leading-relaxed">
                  {filteredItems[lightboxIndex].description}
                </p>
                <div className="pt-4">
                  <a
                    href="#calculator"
                    onClick={() => {
                      setLightboxIndex(null);
                      const el = document.getElementById("calculator");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-block px-5 py-3 rounded-full text-[10px] font-sans font-bold tracking-widest uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900"
                  >
                    Inquire For This Setup
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
