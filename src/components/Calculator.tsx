"use client";

import { useState } from "react";
import { Calculator as CalcIcon, MessageSquare, Mail, Phone } from "lucide-react";

export default function Calculator() {
  const [eventType, setEventType] = useState("Wedding");
  const [otherDescription, setOtherDescription] = useState("");
  const [guestCount, setGuestCount] = useState(250);
  const [isEditingGuests, setIsEditingGuests] = useState(false);
  const [dietType, setDietType] = useState("non-veg"); // veg, non-veg

  // Special Add-ons
  const [liveCounters, setLiveCounters] = useState(false);
  const [dessertBar, setDessertBar] = useState(false);
  const [mocktailBar, setMocktailBar] = useState(false);
  const [premiumTable, setPremiumTable] = useState(false);
  const [waiters, setWaiters] = useState(false);

  const eventTypes = [
    "Wedding", "Reception", "Corporate Event", "Birthday Party", "Housewarming Ceremony", "Festival", "Family Gathering", "Other"
  ];

  // Lead capture redirects
  const getPrefilledMessage = () => {
    const addsList: string[] = [];
    if (liveCounters) addsList.push("Live Counters");
    if (dessertBar) addsList.push("Dessert Bar");
    if (mocktailBar) addsList.push("Mocktail Bar");
    if (premiumTable) addsList.push("Premium Table Setup");
    if (waiters) addsList.push("Service Waiters");

    const eventTypeStr = eventType === "Other" && otherDescription ? `Other (${otherDescription})` : eventType;

    return `Hi Lasya's Catering, I would like to request a quote for my upcoming event.
• Event Type: ${eventTypeStr}
• Guest Count: ${guestCount} Guests
• Food Choice: ${dietType === "veg" ? "Pure Vegetarian" : "Veg & Non-Vegetarian"}
• Requested Add-ons: ${addsList.length > 0 ? addsList.join(", ") : "None"}

Please contact me to finalize the menu selection. Thank you!`;
  };

  const handleWhatsAppInquiry = () => {
    const encodedText = encodeURIComponent(getPrefilledMessage());
    window.open(`https://wa.me/918919426431?text=${encodedText}`, "_blank");
  };

  const handleEmailInquiry = () => {
    const encodedText = encodeURIComponent(getPrefilledMessage());
    const eventTypeStr = eventType === "Other" && otherDescription ? `Other (${otherDescription})` : eventType;
    window.location.href = `mailto:lasyacateringandevents@gmail.com?subject=Catering Quote Request - ${eventTypeStr}&body=${encodedText}`;
  };

  return (
    <section id="calculator" className="py-20 md:py-24 bg-obsidian-950 relative border-t border-gold-accent/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.02)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Catering Quotation
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            Estimate Your Event Cost
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            Fill in your event details below. Our system will generate an instant budget calculation and set up a pre-configured quote request.
          </p>
        </div>

        {/* Form Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Block: Interactive Inputs */}
          <div className="lg:col-span-7 space-y-8 glassmorphism-card p-6 md:p-8 rounded-2xl border border-gold-accent/5">

            {/* 1. Event Type Selection */}
            <div className="space-y-3">
              <label className="text-xs font-sans text-gold-200 font-bold uppercase tracking-wider block">
                1. Select Event Type
              </label>
              <div className="flex flex-wrap gap-2">
                {eventTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setEventType(type)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-sans font-semibold transition-all duration-300 border ${eventType === type
                      ? "bg-gold-accent text-obsidian-900 border-gold-accent"
                      : "bg-obsidian-900 text-gold-200/70 border-gold-accent/5 hover:border-gold-accent/20"
                      }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {eventType === "Other" && (
                <div className="mt-3">
                  <input
                    type="text"
                    placeholder="Enter event description..."
                    value={otherDescription}
                    onChange={(e) => setOtherDescription(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-obsidian-900 text-gold-50 border border-gold-accent/20 focus:border-gold-accent focus:outline-none text-xs font-sans transition-all"
                  />
                </div>
              )}
            </div>

            {/* 2. Number of Guests */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-sans text-gold-200 font-bold uppercase tracking-wider">
                  2. Number of Guests
                </label>
                {isEditingGuests ? (
                  <input
                    type="number"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Math.max(0, Number(e.target.value)))}
                    onBlur={() => setIsEditingGuests(false)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setIsEditingGuests(false);
                      }
                    }}
                    className="w-24 px-2 py-1 rounded bg-obsidian-900 text-gold-accent text-right font-serif text-xl font-bold border border-gold-accent focus:outline-none"
                    autoFocus
                  />
                ) : (
                  <span
                    onClick={() => setIsEditingGuests(true)}
                    className="font-serif text-xl font-bold text-gold-accent cursor-pointer hover:underline decoration-gold-accent/40"
                  >
                    {guestCount} <span className="text-xs text-gold-200/50 font-sans cursor-pointer">guests</span>
                  </span>
                )}
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="25"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full h-1.5 bg-obsidian-900 rounded-lg appearance-none cursor-pointer accent-gold-accent border border-gold-accent/10"
              />
              <div className="flex justify-between text-[10px] font-sans text-gold-200/40 font-bold uppercase">
                <span>Min: 50</span>
                <span>Mid: 1000</span>
                <span>Max: 2000+</span>
              </div>
            </div>

            {/* 3. Diet selection */}
            <div className="space-y-3">
              <label className="text-xs font-sans text-gold-200 font-bold uppercase tracking-wider block">
                3. Catering Food Choice
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setDietType("veg")}
                  className={`py-3.5 rounded-xl border text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-2 ${dietType === "veg"
                    ? "bg-emerald-950/30 text-emerald-400 border-emerald-500/40"
                    : "bg-obsidian-900 text-gold-200/50 border-gold-accent/5 hover:border-gold-accent/20"
                    }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span>Vegetarian Only</span>
                </button>
                <button
                  onClick={() => setDietType("non-veg")}
                  className={`py-3.5 rounded-xl border text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-2 ${dietType === "non-veg"
                    ? "bg-red-950/20 text-red-400 border-red-950/40"
                    : "bg-obsidian-900 text-gold-200/50 border-gold-accent/5 hover:border-gold-accent/20"
                    }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span>Veg & Non-Veg</span>
                </button>
              </div>
            </div>

            {/* Menu Tier selector removed */}

            {/* 5. Special Add-ons Checkboxes */}
            <div className="space-y-4 pt-2">
              <label className="text-xs font-sans text-gold-200 font-bold uppercase tracking-wider block">
                5. Special Service Requirements (Add-ons)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { state: liveCounters, setState: setLiveCounters, label: "Live Food Counters" },
                  { state: dessertBar, setState: setDessertBar, label: "Dessert & Fruit Bar" },
                  { state: mocktailBar, setState: setMocktailBar, label: "Mocktail Welcome Drink" },
                  { state: premiumTable, setState: setPremiumTable, label: "Premium Floral Settings" },
                  { state: waiters, setState: setWaiters, label: "Service Waitstaff" }
                ].map((add, index) => (
                  <button
                    key={index}
                    onClick={() => add.setState(!add.state)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all duration-300 ${add.state
                      ? "bg-gold-accent/5 border-gold-accent/30 text-gold-50"
                      : "bg-obsidian-900 border-gold-accent/5 text-gold-200/50 hover:border-gold-accent/15"
                      }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${add.state ? "bg-gold-accent border-gold-accent text-obsidian-900" : "border-gold-accent/20"
                        }`}>
                        {add.state && <span className="text-[9px] font-bold">✓</span>}
                      </span>
                      <span className="text-xs font-sans font-semibold">{add.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Block: Instant Quotation Details */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="glassmorphism-card p-6 md:p-8 rounded-2xl border border-gold-accent/25 relative overflow-hidden shadow-2xl">
              {/* Gold luxury background sheen */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-accent/5 rounded-full filter blur-xl" />

              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 bg-gold-accent/10 rounded-xl border border-gold-accent/20">
                  <CalcIcon className="text-gold-accent w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-gold-50">Instant Quote Summary</h3>
                  <span className="text-[9px] font-sans text-gold-200/40 uppercase tracking-widest font-bold">
                    Lasya&apos;s Catering Estimator
                  </span>
                </div>
              </div>

              {/* Event Details Summary */}
              <div className="space-y-4 border-b border-gold-500/10 pb-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-sans text-gold-200/60 font-semibold">Event Type:</span>
                  <span className="font-sans text-xs text-gold-50 font-bold">
                    {eventType === "Other" && otherDescription ? `Other (${otherDescription})` : eventType}
                  </span>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-sans text-gold-200/60 font-semibold">Guest Count:</span>
                  <span className="font-sans text-xs text-gold-50 font-bold">{guestCount} Guests</span>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-sans text-gold-200/60 font-semibold">Food Choice:</span>
                  <span className="font-sans text-xs text-gold-50 font-bold">
                    {dietType === "veg" ? "Vegetarian Only" : "Veg & Non-Veg"}
                  </span>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-sans text-gold-200/60 font-semibold">Add-ons Selected:</span>
                  <span className="font-sans text-xs text-gold-50 font-bold">
                    {(() => {
                      const list = [];
                      if (liveCounters) list.push("Live Counters");
                      if (dessertBar) list.push("Dessert Bar");
                      if (mocktailBar) list.push("Mocktail Bar");
                      if (premiumTable) list.push("Floral Settings");
                      if (waiters) list.push("Waitstaff");
                      return list.length > 0 ? list.join(", ") : "None";
                    })()}
                  </span>
                </div>
              </div>

              {/* Direct Booking Actions */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleWhatsAppInquiry}
                  className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-xl font-sans text-xs font-bold tracking-[0.15em] uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 transition-transform duration-300 hover:scale-[1.02]"
                >
                  <MessageSquare size={14} />
                  <span>Send WhatsApp Inquiry</span>
                </button>

                <button
                  onClick={handleEmailInquiry}
                  className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-xl font-sans text-xs font-bold tracking-[0.15em] uppercase border border-gold-accent/30 text-gold-50 hover:bg-gold-accent/5 transition-all duration-300"
                >
                  <Mail size={14} className="text-gold-accent" />
                  <span>Inquire via Email</span>
                </button>
              </div>

            </div>

            {/* trust stamp */}
            <div className="p-4 rounded-xl bg-obsidian-900 border border-gold-accent/5 flex items-center space-x-3 text-left">
              <Phone size={15} className="text-gold-accent shrink-0 animate-bounce" />
              <div className="space-y-0.5">
                <span className="text-[10px] font-sans text-gold-200/50 uppercase tracking-wider block font-bold">
                  Prefer a Direct Call?
                </span>
                <a href="tel:+918919426431" className="text-xs font-sans text-gold-50 font-bold hover:text-gold-accent transition-colors">
                  Call Booking Support: +91 89194 26431
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
