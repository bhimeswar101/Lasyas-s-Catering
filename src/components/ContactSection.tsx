"use client";

import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";

export default function ContactSection() {
  const contactCards = [
    {
      icon: <Phone size={18} className="text-gold-accent" />,
      label: "Direct Booking Desk",
      value: "+91 89194 26431",
      subText: "Call our coordinator directly",
      href: "tel:+918919426431"
    },
    {
      icon: <MessageSquare size={18} className="text-gold-accent" />,
      label: "WhatsApp Chat Support",
      value: "Chat on WhatsApp",
      subText: "Instant answers to menu inquiries",
      href: "https://wa.me/918919426431"
    },
    {
      icon: <Mail size={18} className="text-gold-accent" />,
      label: "Catering Email Office",
      value: "lasyacateringandevents@gmail.com",
      subText: "Send RFP documents & inquiries",
      href: "mailto:lasyacateringandevents@gmail.com"
    }
  ];

  return (
    <section id="contact" className="py-20 md:py-24 bg-obsidian-900 relative">
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-gold-accent/5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold text-gold-accent uppercase block">
            Catering Coordinates
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gold-50 tracking-tight">
            Connect With Our Office
          </h2>
          <div className="w-12 h-[1px] bg-gold-500/30 mx-auto my-3" />
          <p className="text-sm font-sans text-gold-200/75 leading-relaxed">
            Reach out via phone, WhatsApp, email, or visit our central booking lobby in Vijayawada.
          </p>
        </div>

        {/* Contact Spacing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* Left Block: Cards & Hours */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">

            {/* Quick Contacts Stack */}
            <div className="space-y-4.5">
              {contactCards.map((card, idx) => (
                <a
                  key={idx}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : "_self"}
                  rel="noreferrer"
                  className="flex items-center space-x-4 p-5 rounded-xl glassmorphism-card border border-gold-accent/5 hover:border-gold-accent/35 hover:scale-[1.01] transition-all duration-300"
                >
                  <div className="p-3.5 bg-obsidian-950 border border-gold-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    {card.icon}
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-sans text-gold-200/50 uppercase tracking-widest block font-bold">
                      {card.label}
                    </span>
                    <span className="text-sm font-sans text-gold-50 font-bold block hover:text-gold-accent transition-colors">
                      {card.value}
                    </span>
                    <span className="text-[10px] font-sans text-gold-200/40 block font-light">
                      {card.subText}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Office Info & Business Hours */}
            <div className="p-6 rounded-2xl bg-obsidian-950/80 border border-gold-accent/10 space-y-5">
              <a
                href="https://www.google.com/maps/place/16%C2%B031'19.3%22N+80%C2%B038'48.1%22E/@16.522028,80.646694,17z/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-3.5 text-xs font-sans text-gold-200/80 hover:text-gold-accent transition-colors group/address"
              >
                <MapPin size={20} className="text-gold-accent shrink-0 mt-0.5 group-hover/address:scale-110 transition-transform" />
                <div className="space-y-1">
                  <span className="font-bold text-gold-50 uppercase tracking-wider block text-[10px] group-hover/address:text-gold-accent transition-colors">Office Address</span>
                  <span className="font-light leading-relaxed block">
                    Lasya&apos;s Catering, Satyaranayana Puram, Vijayawada, Andhra Pradesh - 520003
                  </span>
                </div>
              </a>

              <div className="flex items-start space-x-3.5 text-xs font-sans text-gold-200/80 border-t border-gold-500/5 pt-4">
                <Clock size={20} className="text-gold-accent shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-gold-50 uppercase tracking-wider block text-[10px]">Catering Office Hours</span>
                  <span className="font-light block">Monday – Sunday: 08:00 AM – 10:00 PM</span>
                  <span className="text-[10px] text-emerald-400 font-semibold block animate-pulse mt-0.5">● Dispatching Service Orders Daily</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Block: Wide Google Map Embed */}
          <a
            href="https://www.google.com/maps/place/16%C2%B031'19.3%22N+80%C2%B038'48.1%22E/@16.522028,80.646694,17z/"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-6 rounded-2xl overflow-hidden border border-gold-accent/10 shadow-2xl relative bg-obsidian-950 min-h-[350px] block group"
          >
            <iframe
              src="https://maps.google.com/maps?q=16.522028,80.646694&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.25)", minHeight: "350px", pointerEvents: "none" }}
              allowFullScreen
              loading="lazy"
              title="Lasya's Catering Google Map Location"
            />
            {/* Visual overlay with instructions on hover */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center pointer-events-none text-gold-50 backdrop-blur-[2px]">
              <MapPin className="text-gold-accent mb-2 animate-bounce" size={32} />
              <span className="text-sm font-semibold tracking-wider uppercase font-sans">Open in Google Maps</span>
              <span className="text-xs text-gold-200/70 font-sans mt-1">16°31&apos;19.3&quot;N 80°38&apos;48.1&quot;E</span>
            </div>
          </a>

        </div>

      </div>
    </section>
  );
}
