"use client";

import { useState } from "react";
import { ArrowUp, MessageSquare, Star, X, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [event, setEvent] = useState("");
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !content) {
      alert("Name and review content are required.");
      return;
    }

    setSubmitting(true);
    setStatusMessage("");

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, event, rating, content }),
      });

      if (res.ok) {
        setStatusMessage("Thank you! Your review has been saved instantly.");
        setName("");
        setRole("");
        setEvent("");
        setRating(5);
        setContent("");
        
        // Dispatch window event so Reviews component knows to refresh
        window.dispatchEvent(new Event("review-submitted"));
        
        // Auto-close modal after 2 seconds
        setTimeout(() => {
          setIsReviewOpen(false);
          setStatusMessage("");
        }, 2200);
      } else {
        const err = await res.json();
        setStatusMessage(err.error || "Failed to submit review.");
      }
    } catch (err) {
      console.error("Error submitting review:", err);
      setStatusMessage("An error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-obsidian-950 border-t border-gold-accent/15 pt-20 pb-10 overflow-hidden rounded-b-2xl lg:rounded-b-3xl mt-20 md:mt-32">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-gold-accent/3 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gold-500/10">

          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <h3 className="font-serif text-xl font-bold tracking-[0.2em]">
              <span className="bg-gradient-to-r from-gold-100 via-gold-accent to-gold-700 bg-clip-text text-transparent">
                LASYA&apos;S CATERING
              </span>
            </h3>
            <p className="text-xs font-sans text-gold-200/50 leading-relaxed font-light max-w-sm">
              Vijayawada&apos;s premier award-winning luxury catering service, transforming traditional South Indian delicacies into grand dining celebrations for over a decade.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3.5 pt-2">
              {[
                {
                  icon: (
                    <svg className="w-3.5 h-3.5 fill-current text-gold-accent" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  ),
                  href: "https://instagram.com"
                },
                {
                  icon: (
                    <svg className="w-3.5 h-3.5 fill-current text-gold-accent" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  ),
                  href: "https://facebook.com"
                },
                {
                  icon: (
                    <svg className="w-3.5 h-3.5 fill-current text-gold-accent" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                  href: "https://twitter.com"
                },
                { icon: <MessageSquare size={15} />, href: "https://wa.me/918919426431" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-obsidian-900 border border-gold-accent/10 hover:border-gold-accent/40 text-gold-200 hover:text-gold-accent transition-all duration-300 hover:scale-105 flex items-center justify-center"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-gold-accent">
              Explore Services
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-gold-200/60 font-light">
              <li>
                <a href="#about" className="hover:text-gold-accent transition-colors">About Us</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-gold-accent transition-colors">Menu Catalog</a>
              </li>
              <li>
                <a href="#cart-builder" className="hover:text-gold-accent transition-colors">Plate Builder</a>
              </li>
              <li>
                <button
                  onClick={() => setIsReviewOpen(true)}
                  className="hover:text-gold-accent transition-colors text-left font-light bg-transparent border-none cursor-pointer p-0"
                >
                  Write a Review
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-gold-accent">
              Booking Office
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-gold-200/65 font-light">
              <li>
                <span className="block font-semibold text-gold-50">Vijayawada Desk:</span>
                <a href="tel:+918919426431" className="hover:text-gold-accent transition-colors">+91 89194 26431</a>
              </li>
              <li>
                <span className="block font-semibold text-gold-50">Support Email:</span>
                <a href="mailto:lasyacateringandevents@gmail.com" className="hover:text-gold-accent transition-colors">lasyacateringandevents@gmail.com</a>
              </li>
              <li>
                <span className="block font-semibold text-gold-50">Headquarters Address:</span>
                <a
                  href="https://www.google.com/maps/place/16%C2%B031'19.3%22N+80%C2%B038'48.1%22E/@16.522028,80.646694,17z/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed block hover:text-gold-accent transition-colors"
                >
                  Satyaranayana Puram, Vijayawada, Andhra Pradesh 520003
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-6">
          <div className="text-[10px] font-sans text-gold-200/40 uppercase tracking-[0.2em] font-medium text-center sm:text-left">
            &copy; {currentYear} Lasya&apos;s Catering. All Rights Reserved. Crafted for Culinary Grandeur.
          </div>

          {/* Scroll to Top Trigger */}
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-full border border-gold-accent/15 hover:border-gold-accent bg-obsidian-900 text-[10px] font-sans font-bold uppercase tracking-widest text-gold-200 hover:text-gold-accent hover:shadow-[0_0_10px_rgba(212,175,55,0.15)] transition-all duration-500 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp size={11} className="text-gold-accent" />
          </button>
        </div>

      </div>

      {/* Review Modal Form */}
      <AnimatePresence>
        {isReviewOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReviewOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-md bg-obsidian-900 border border-gold-accent/20 p-6 md:p-8 rounded-2xl relative shadow-2xl z-10"
            >
              <button
                onClick={() => setIsReviewOpen(false)}
                className="absolute top-4 right-4 text-gold-200/50 hover:text-gold-accent transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <h3 className="font-serif text-lg md:text-xl font-bold text-gold-50 mb-1">
                Write a Guest Review
              </h3>
              <p className="text-[10px] font-sans text-gold-200/40 uppercase tracking-widest font-bold mb-6">
                Share your catering experience
              </p>

              {statusMessage ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 bg-gold-accent/10 border border-gold-accent/35 rounded-full flex items-center justify-center mx-auto text-gold-accent">
                    <Check size={20} />
                  </div>
                  <p className="font-sans text-sm text-gold-50 font-bold">{statusMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  {/* Star Rating Selection */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                      Rating *
                    </label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="text-gold-200/40 hover:text-gold-accent transition-colors focus:outline-none"
                        >
                          <Star
                            size={20}
                            className={star <= rating ? "text-gold-accent fill-gold-accent" : "text-gold-200/20"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Satish Prasad"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-obsidian-950 border border-gold-accent/15 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40"
                    />
                  </div>

                  {/* Role / Event Type fields in a row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                        Your Role / Relation
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Father of Bride"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-obsidian-950 border border-gold-accent/15 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                        Event Type
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Wedding (500 Guests)"
                        value={event}
                        onChange={(e) => setEvent(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-obsidian-950 border border-gold-accent/15 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40"
                      />
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans text-gold-200/60 font-bold uppercase tracking-wider block">
                      Review Content *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your dining experience, service hospitality, and favorite dishes..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-obsidian-950 border border-gold-accent/15 text-xs text-gold-50 placeholder-gold-200/20 focus:outline-none focus:border-gold-accent/40 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl font-sans text-xs font-bold tracking-[0.15em] uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 transition-transform duration-300 hover:scale-[1.02] disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
