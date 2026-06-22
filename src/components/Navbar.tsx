"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
  logoVisible: boolean; // Managed by hero scroll trigger
}

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Menu", id: "menu" },
  { name: "Cart Builder", id: "cart-builder" },
  { name: "Booking", id: "booking" },
  { name: "Contact", id: "contact" },
];

export default function Navbar({ cartItemCount, onOpenCart, logoVisible }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll Spy to set active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-10% 0px -70% 0px" }
    );

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Updated offset for floating navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed left-5 sm:left-8 lg:left-14 right-5 sm:right-8 lg:right-14 z-50 mx-auto max-w-7xl rounded-full border transition-all duration-500 ease-in-out glassmorphism hover:border-gold-accent/35 hover:scale-[1.005] hover:shadow-[0_12px_40px_rgba(212,175,55,0.12)] ${scrolled
          ? "top-5 sm:top-8 lg:top-12 py-3 border-gold-accent/25 shadow-2xl shadow-black/60"
          : "top-8 sm:top-10 lg:top-16 py-5 border-gold-accent/10 shadow-lg shadow-black/20"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Logo - Fades in based on Hero Scroll Trigger */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "home")}
            className="flex items-center space-x-2 select-none group"
          >
            <span
              className={`font-serif text-lg md:text-xl font-bold tracking-[0.2em] transition-all duration-500 ${logoVisible || scrolled
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-4 pointer-events-none"
                }`}
            >
              <span className="bg-gradient-to-r from-gold-100 via-gold-accent to-gold-700 bg-clip-text text-transparent">
                LASYA&apos;S
              </span>
              <span className="text-gold-200/50 font-sans text-xs tracking-widest ml-2 uppercase font-light hidden sm:inline-block">
                Catering
              </span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-16">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`font-sans text-xs tracking-[0.15em] uppercase transition-all duration-300 relative py-1 hover:text-gold-accent ${activeSection === link.id
                  ? "text-gold-accent font-medium"
                  : "text-gold-50/70"
                  }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Cart Icon & CTA Button */}
          <div className="flex items-center space-x-6 md:space-x-8">
            {/* Quick Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full border border-gold-500/10 hover:border-gold-accent/40 bg-obsidian-800/80 text-gold-50 transition-all duration-300 hover:scale-105"
              aria-label="Open Cart Builder"
            >
              <ShoppingBag size={17} className="text-gold-accent" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gold-accent text-obsidian-900 font-sans text-[10px] font-bold flex items-center justify-center border border-obsidian-900 animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Desktop Request Quote Button */}
            <a
              href="#booking"
              onClick={(e) => handleLinkClick(e, "booking")}
              className="hidden sm:inline-block px-5 py-2.5 rounded-full text-xs font-sans font-bold tracking-widest uppercase border border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-obsidian-900 transition-all duration-500 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]"
            >
              Request Quote
            </a>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gold-50 focus:outline-none hover:text-gold-accent transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-obsidian-900/98 pt-28 px-8 flex flex-col justify-between pb-12 lg:hidden backdrop-blur-lg"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`font-serif text-2xl tracking-wide transition-all ${activeSection === link.id
                    ? "text-gold-accent pl-2 border-l-2 border-gold-accent"
                    : "text-gold-50/70 hover:text-gold-accent"
                    }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex flex-col space-y-4">
              <a
                href="#booking"
                onClick={(e) => handleLinkClick(e, "booking")}
                className="w-full text-center px-6 py-4 rounded-xl font-sans font-bold tracking-widest uppercase bg-gradient-to-r from-gold-accent to-gold-600 text-obsidian-900 transition-all duration-300"
              >
                Send Enquiry
              </a>
              <div className="text-center text-[10px] font-sans text-gold-200/40 uppercase tracking-[0.2em]">
                Vijayawada • South Indian Luxury Catering
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
