"use client";

import { useState } from "react";
import { ShoppingBag, Plus, Minus, MessageSquare, Mail, Calendar as DateIcon, Users } from "lucide-react";
import confetti from "canvas-confetti";
import { MenuItem } from "./MenuSection";

interface CartBuilderProps {
  cart: { [key: string]: number };
  onUpdateCart: (itemId: string, qty: number) => void;
  onClearCart: () => void;
  menuItems: MenuItem[];
}

export default function CartBuilder({ cart, onUpdateCart, onClearCart, menuItems }: CartBuilderProps) {
  const [guestCount, setGuestCount] = useState(150);
  const [eventDate, setEventDate] = useState("");
  const [eventType, setEventType] = useState("Wedding");
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [isMakingPlate, setIsMakingPlate] = useState(false);
  const [activePlateCategory, setActivePlateCategory] = useState("Starters");

  const menuItemsList = menuItems.reduce((acc, item) => {
    // Normalize category tags for the interactive tabs
    let categoryName = "Starters";
    const catId = String(item.category || "").toLowerCase().trim();
    if (catId === "rice") categoryName = "Rice";
    else if (catId === "chicken") categoryName = "Chicken Specials";
    else if (catId === "mutton") categoryName = "Mutton Specials";
    else if (catId === "fish") categoryName = "Fish Specials";
    else if (catId === "vegetarian") categoryName = "Vegetarian";
    else if (catId === "specials") categoryName = "South Indian Specials";
    else if (catId === "drinks") categoryName = "Drinks";
    else if (catId === "desserts") categoryName = "Desserts";

    acc[item.id] = {
      name: item.name,
      category: categoryName,
      isVeg: item.isVeg
    };
    return acc;
  }, {} as { [key: string]: { name: string; category: string; isVeg: boolean } });

  const plateCategories = [
    { id: "Starters", name: "Starters" },
    { id: "Rice", name: "Rice & Biryani" },
    { id: "Chicken Specials", name: "Chicken Specials" },
    { id: "Mutton Specials", name: "Mutton Specials" },
    { id: "Fish Specials", name: "Fish Specials" },
    { id: "Vegetarian", name: "Vegetarian" },
    { id: "South Indian Specials", name: "South Indian Specials" },
    { id: "Drinks", name: "Drinks" },
    { id: "Desserts", name: "Sweet" }
  ];

  const selectedItems = Object.keys(cart).filter(id => cart[id] > 0);

  // Recommendations builder (no prices)
  const getRecommendations = () => {
    const recs: string[] = [];
    const categoriesSelected = selectedItems.map(id => menuItemsList[id]?.category);

    const hasStarters = categoriesSelected.includes("Starters");
    const hasDessert = categoriesSelected.includes("Desserts");
    const hasDrinks = categoriesSelected.includes("Drinks");

    if (!hasStarters) {
      recs.push("💡 Tip: Consider adding a Starter to welcome your guests.");
    }
    if (!hasDessert) {
      recs.push("💡 Tip: A celebration is incomplete without sweets! Add a Sweet/Dessert item.");
    }
    if (!hasDrinks) {
      recs.push("💡 Tip: Add a signature welcome drink to complete the plate.");
    }

    return recs;
  };

  // Prefilled Message Formatter
  const getCartInquiryText = () => {
    const dateFormatted = eventDate ? new Date(eventDate).toLocaleDateString() : "TBD";
    const dishesList = selectedItems.map(id => {
      const item = menuItemsList[id];
      return `  - ${item.name} (${item.isVeg ? "Veg" : "Non-Veg"})`;
    }).join("\n");

    return `Hi Lasya's Catering, I have built a custom plate for my event!

• Client Name: ${userName || "Valued Guest"}
• Phone: ${userPhone || "TBD"}
• Event Type: ${eventType}
• Guest Count: ${guestCount} Guests
• Event Date: ${dateFormatted}

• Plate Items Selected:
${dishesList}

Please review my plate selection and contact me. Thank you!`;
  };

  const handleWhatsAppCheckout = () => {
    if (!userName || !userPhone) {
      alert("Please fill in your Name and Phone Number to send the inquiry.");
      return;
    }
    
    // Confetti effect on successful plate inquiry
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#d4af37", "#fcf9f2", "#1e5e3a"]
    });

    const encodedText = encodeURIComponent(getCartInquiryText());
    window.open(`https://wa.me/918919426431?text=${encodedText}`, "_blank");
  };

  const handleEmailCheckout = () => {
    if (!userName || !userPhone) {
      alert("Please fill in your Name and Phone Number to send the inquiry.");
      return;
    }

    const encodedText = encodeURIComponent(getCartInquiryText());
    window.location.href = `mailto:lasyacateringandevents@gmail.com?subject=Custom Plate Inquiry - ${eventType}&body=${encodedText}`;
  };

  return (
    <section id="cart-builder" className="py-20 md:py-24 bg-obsidian-900 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-accent/3 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Plate Builder
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            MAKE YOUR PLATE
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            Select food categories, choose dishes, review your selections, and send your plate inquiry directly to our desk.
          </p>
        </div>

        {selectedItems.length === 0 && !isMakingPlate ? (
          /* Empty State */
          <div className="max-w-md mx-auto text-center p-12 rounded-2xl glassmorphism-card border border-gold-accent/5 backdrop-blur-sm space-y-6">
            <div className="p-4 bg-obsidian-950/80 border border-gold-accent/15 w-fit mx-auto rounded-full">
              <ShoppingBag size={28} className="text-gold-accent" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-lg font-bold text-gold-50">Your plate is Empty</h3>
              <p className="text-xs font-sans text-gold-200/50 leading-relaxed">
                Choose from our traditional Andhra specialties, starters, biryanis, and sweets to compile your custom plate.
              </p>
            </div>
            <button
              onClick={() => setIsMakingPlate(true)}
              className="px-6 py-3.5 rounded-full text-xs font-sans font-bold tracking-widest uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 transition-transform duration-300 hover:scale-[1.02]"
            >
              make plate
            </button>
          </div>
        ) : (
          /* Active Plate Builder Workspace */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Plate Maker OR Selections List */}
            <div className="lg:col-span-7 space-y-6">
              
              {isMakingPlate ? (
                /* Plate Maker Form */
                <div className="glassmorphism-card p-6 md:p-8 rounded-2xl border border-gold-accent/25 space-y-6">
                  <div className="border-b border-gold-500/10 pb-4 flex justify-between items-center">
                    <h3 className="font-serif text-base font-bold text-gold-50 uppercase tracking-widest">
                      Make Your Plate
                    </h3>
                    <button
                      onClick={() => setIsMakingPlate(false)}
                      className="text-xs font-sans font-bold text-gold-accent hover:text-gold-100 transition-colors uppercase tracking-wider"
                    >
                      done
                    </button>
                  </div>

                  {/* Category Buttons List */}
                  <div className="flex flex-wrap gap-2">
                    {plateCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActivePlateCategory(cat.id)}
                        className={`px-3.5 py-2 rounded-full text-[10px] font-sans font-bold tracking-widest uppercase transition-all duration-300 border ${
                          activePlateCategory === cat.id
                            ? "bg-gold-accent text-obsidian-900 border-gold-accent"
                            : "bg-obsidian-950 text-gold-200/60 border-gold-accent/10 hover:border-gold-accent/25"
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>

                  {/* List of items inside active category */}
                  <div className="divide-y divide-gold-500/5 max-h-[300px] overflow-y-auto pr-2">
                    {Object.keys(menuItemsList)
                      .filter((id) => menuItemsList[id].category === activePlateCategory)
                      .map((id) => {
                        const item = menuItemsList[id];
                        const added = (cart[id] || 0) > 0;
                        return (
                          <div
                            key={id}
                            className="py-3 flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center space-x-2.5">
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${item.isVeg ? "bg-emerald-400" : "bg-red-500"}`} />
                              <span className="font-serif text-sm font-bold text-gold-50">{item.name}</span>
                            </div>
                            <button
                              onClick={() => onUpdateCart(id, added ? 0 : 1)}
                              className={`px-4 py-2 rounded-lg text-[10px] font-sans font-bold uppercase tracking-widest transition-all ${
                                added
                                  ? "bg-emerald-950/30 text-emerald-400 border border-emerald-500/40"
                                  : "bg-gold-accent text-obsidian-900"
                              }`}
                            >
                              {added ? "Added ✓" : "add"}
                            </button>
                          </div>
                        );
                      })}
                  </div>

                  {/* Done button */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => setIsMakingPlate(false)}
                      className="px-6 py-3 rounded-xl text-xs font-sans font-bold tracking-widest uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 transition-transform duration-300 hover:scale-[1.02]"
                    >
                      done
                    </button>
                  </div>
                </div>
              ) : (
                /* Selected Items Summary List */
                <div className="glassmorphism-card p-6 md:p-8 rounded-2xl border border-gold-accent/5 space-y-6">
                  <div className="flex justify-between items-center border-b border-gold-500/10 pb-4">
                    <h3 className="font-serif text-base font-bold text-gold-50 flex items-center gap-2">
                      <span>Selected Plate Items</span>
                      <span className="text-xs font-sans font-normal text-gold-200/50">
                        ({selectedItems.length} items chosen)
                      </span>
                    </h3>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setIsMakingPlate(true)}
                        className="text-xs font-sans font-bold text-gold-accent hover:text-gold-100 transition-colors uppercase tracking-wider"
                      >
                        Modify Plate
                      </button>
                      <button
                        onClick={onClearCart}
                        className="text-xs font-sans font-bold text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>

                  {/* Items Stack */}
                  <div className="divide-y divide-gold-500/5 max-h-[350px] overflow-y-auto pr-2">
                    {selectedItems.map((id) => {
                      const item = menuItemsList[id];
                      const qty = cart[id];
                      if (!item) return null;

                      return (
                        <div key={id} className="py-4 flex items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? "bg-emerald-400" : "bg-red-500"}`} />
                              <h4 className="font-serif text-sm font-bold text-gold-50">{item.name}</h4>
                            </div>
                            <span className="text-[10px] font-sans text-gold-accent/60 uppercase tracking-widest font-bold">
                              {item.category}
                            </span>
                          </div>

                          {/* Adjuster */}
                          <div className="flex items-center space-x-3.5 bg-obsidian-950 border border-gold-accent/10 rounded-xl px-2.5 py-1.5 shrink-0">
                            <button
                              onClick={() => onUpdateCart(id, qty - 1)}
                              className="text-gold-200 hover:text-gold-accent transition-colors"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="font-sans text-[11px] font-bold text-gold-50 min-w-[30px] text-center">
                              {qty}
                            </span>
                            <button
                              onClick={() => onUpdateCart(id, qty + 1)}
                              className="text-gold-200 hover:text-gold-accent transition-colors"
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Plate Composition Chef Tips */}
              {getRecommendations().length > 0 && (
                <div className="p-6 rounded-2xl bg-obsidian-950 border border-gold-accent/5 space-y-3">
                  <h4 className="text-xs font-sans text-gold-accent font-bold uppercase tracking-widest">
                    Plate Composition Chef Tips
                  </h4>
                  <div className="space-y-2.5">
                    {getRecommendations().map((tip, idx) => (
                      <p key={idx} className="text-xs font-sans text-gold-200/80 leading-relaxed font-light">
                        {tip}
                      </p>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Inquiry Details Form */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="glassmorphism-card p-6 md:p-8 rounded-2xl border border-gold-accent/25 space-y-6">
                
                <h3 className="font-serif text-base font-bold text-gold-50 border-b border-gold-500/10 pb-4">
                  CATERING INQUIRY FORM
                </h3>

                {/* Form fields */}
                <div className="space-y-4">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                      WhatsApp/Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 99999 99999"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40"
                    />
                  </div>

                  {/* Guest count & Event Date Row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                        Guests *
                      </label>
                      <div className="relative">
                        <Users size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-200/30" />
                        <input
                          type="number"
                          value={guestCount}
                          onChange={(e) => setGuestCount(Math.max(10, Number(e.target.value)))}
                          className="w-full pl-8 pr-3 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 focus:outline-none focus:border-gold-accent/40 font-semibold"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                        Event Date
                      </label>
                      <div className="relative">
                        <DateIcon size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-200/30" />
                        <input
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full pl-8 pr-3 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 focus:outline-none focus:border-gold-accent/40 font-semibold"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Event Type selector */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                      Event Category
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 focus:outline-none focus:border-gold-accent/40 font-semibold appearance-none bg-[radial-gradient(circle_at_right_20px_center,#d4af37_4px,transparent_5px)]"
                    >
                      <option value="Wedding" className="bg-obsidian-950 text-gold-50">Wedding Feast</option>
                      <option value="Reception" className="bg-obsidian-950 text-gold-50">Marriage Reception</option>
                      <option value="Corporate Event" className="bg-obsidian-950 text-gold-50">Corporate Banquet</option>
                      <option value="Birthday Party" className="bg-obsidian-950 text-gold-50">Birthday Catering</option>
                      <option value="Housewarming Ceremony" className="bg-obsidian-950 text-gold-50">Housewarming Ceremony</option>
                      <option value="Festival" className="bg-obsidian-950 text-gold-50">Festival Celebration</option>
                      <option value="Family Gathering" className="bg-obsidian-950 text-gold-50">Family Gathering</option>
                    </select>
                  </div>

                </div>

                {/* Subtotals display (No prices) */}
                <div className="space-y-3 border-t border-gold-500/10 pt-4 font-sans text-xs">
                  <div className="flex justify-between items-baseline">
                    <span className="text-gold-200/60 font-semibold">Total Items Selected:</span>
                    <span className="text-gold-50 font-bold">{selectedItems.length} Items</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-gold-200/60 font-semibold">Total Guest Count:</span>
                    <span className="text-gold-50 font-bold">{guestCount} Guests</span>
                  </div>
                </div>

                {/* Checkout Submissions */}
                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-xl font-sans text-xs font-bold tracking-[0.15em] uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <MessageSquare size={14} />
                    <span>Send WhatsApp Inquiry</span>
                  </button>

                  <button
                    onClick={handleEmailCheckout}
                    className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-xl font-sans text-xs font-bold tracking-[0.15em] uppercase border border-gold-accent/30 text-gold-50 hover:bg-gold-accent/5 transition-all duration-300"
                  >
                    <Mail size={14} className="text-gold-accent" />
                    <span>Send Email Inquiry</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
