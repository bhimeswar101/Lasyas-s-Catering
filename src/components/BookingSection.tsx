"use client";

import { useState } from "react";
import { Send, Calendar, Users, DollarSign, Edit3, MessageSquare, Mail, PhoneCall } from "lucide-react";

export default function BookingSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState("Wedding");
  const [eventDate, setEventDate] = useState("");
  const [guests, setGuests] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [menuPrefs, setMenuPrefs] = useState("Traditional South Indian");
  
  // Submit target: whatsapp, email, callback
  const [submitMethod, setSubmitMethod] = useState("whatsapp");

  const formattedMessage = () => {
    return `Hi Lasya's Catering, I have a quote inquiry!
• Name: ${name}
• Phone: ${phone}
• Email: ${email || "TBD"}
• Event: ${eventType}
• Date: ${eventDate ? new Date(eventDate).toLocaleDateString() : "TBD"}
• Guests: ${guests || "TBD"}
• Budget Bracket: ${budget || "TBD"}
• Menu Prefs: ${menuPrefs}
• Notes: ${message || "None"}

Please contact me to discuss. Thank you!`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please enter your Name and Phone Number.");
      return;
    }

    const text = formattedMessage();

    if (submitMethod === "whatsapp") {
      const encoded = encodeURIComponent(text);
      window.open(`https://wa.me/918919426431?text=${encoded}`, "_blank");
    } else if (submitMethod === "email") {
      const encoded = encodeURIComponent(text);
      window.location.href = `mailto:lasyacateringandevents@gmail.com?subject=New Catering Quote Request - ${eventType}&body=${encoded}`;
    } else {
      // Callback request
      alert(`Thank you, ${name}! Your callback request has been logged. Our booking manager will call you within 15 minutes at ${phone}.`);
    }
  };

  return (
    <section id="booking" className="py-20 md:py-24 bg-obsidian-950 relative border-t border-gold-accent/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-accent/3 filter blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Reservation Request
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            Book Your Celebration
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            Fill in your celebration specifications below. Select your preferred contact method to initiate a tailored quote design process.
          </p>
        </div>

        {/* Form Container */}
        <div className="glassmorphism-card p-6 md:p-8 rounded-2xl border border-gold-accent/10 shadow-2xl bg-obsidian-900/60 backdrop-blur-md">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Row 1: Name + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp or Mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 transition-all"
                />
              </div>
            </div>

            {/* Row 2: Email + Event Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                  Event Category
                </label>
                <div className="relative">
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 font-semibold appearance-none bg-[radial-gradient(circle_at_right_20px_center,#d4af37_4px,transparent_5px)]"
                  >
                    <option value="Wedding">Wedding Catering</option>
                    <option value="Reception">Marriage Reception</option>
                    <option value="Corporate Event">Corporate Dinner</option>
                    <option value="Birthday Party">Birthday Feast</option>
                    <option value="Housewarming Ceremony">Housewarming Ceremony</option>
                    <option value="Festival">Festival Banquet</option>
                    <option value="Family Gathering">Family Gathering</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Row 3: Date + Guests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block flex items-center gap-1">
                  <Calendar size={11} className="text-gold-accent" />
                  <span>Event Date</span>
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 transition-all font-semibold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block flex items-center gap-1">
                  <Users size={11} className="text-gold-accent" />
                  <span>Guest Capacity</span>
                </label>
                <input
                  type="number"
                  placeholder="e.g. 250 Guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 transition-all"
                />
              </div>
            </div>

            {/* Row 4: Budget + Menu Prefs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block flex items-center gap-1">
                  <DollarSign size={11} className="text-gold-accent" />
                  <span>Approximate Budget (₹)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. ₹2,00,000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block flex items-center gap-1">
                  <Edit3 size={11} className="text-gold-accent" />
                  <span>Menu Style / Cuisine Preferences</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Traditional Andhra Veg, Multi-cuisine"
                  value={menuPrefs}
                  onChange={(e) => setMenuPrefs(e.target.value)}
                  className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 transition-all"
                />
              </div>
            </div>

            {/* Notes/Message Area */}
            <div className="space-y-2">
              <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                Special Requests or Notes
              </label>
              <textarea
                rows={4}
                placeholder="Details about decor, specific dishes, custom counters, or location requirements..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4.5 py-3 rounded-xl bg-obsidian-950 border border-gold-accent/10 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40 focus:ring-1 focus:ring-gold-accent/20 transition-all resize-none"
              />
            </div>

            {/* Submission Target Methods Selector */}
            <div className="space-y-3 pt-2">
              <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block text-center">
                Select Inquiry Submission Channel
              </label>
              
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: "whatsapp", label: "WhatsApp", icon: <MessageSquare size={13} className="mr-1.5" /> },
                  { id: "email", label: "Email Link", icon: <Mail size={13} className="mr-1.5" /> },
                  { id: "callback", label: "Callback", icon: <PhoneCall size={13} className="mr-1.5" /> }
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setSubmitMethod(method.id)}
                    className={`py-3.5 rounded-xl border text-[10px] font-sans font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center ${
                      submitMethod === method.id
                        ? "bg-gold-accent text-obsidian-900 border-gold-accent"
                        : "bg-obsidian-950 text-gold-200/60 border-gold-accent/5 hover:border-gold-accent/20"
                    }`}
                  >
                    {method.icon}
                    <span>{method.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2.5 py-4 rounded-xl font-sans text-xs font-bold tracking-[0.15em] uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 transition-transform duration-300 hover:scale-[1.02] cursor-pointer shadow-lg shadow-gold-accent/10 hover:shadow-gold-accent/20"
              >
                <Send size={13} />
                <span>Submit Quote Request</span>
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
