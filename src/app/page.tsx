"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustIndicators from "@/components/TrustIndicators";
import AboutUs from "@/components/AboutUs";
import MenuSection, { MenuItem } from "@/components/MenuSection";
import Calculator from "@/components/Calculator";
import CartBuilder from "@/components/CartBuilder";
import Reviews from "@/components/Reviews";
import WhyChooseUs from "@/components/WhyChooseUs";
import BookingSection from "@/components/BookingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [navbarLogoVisible, setNavbarLogoVisible] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  // Cart item count sum
  const cartItemCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("/api/menu");
        if (res.ok) {
          const data = await res.json();
          setMenuItems(data);
        }
      } catch (err) {
        console.error("Error loading menu:", err);
      }
    };
    fetchMenu();
  }, []);

  const handleUpdateCart = (itemId: string, qty: number) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (qty <= 0) {
        delete newCart[itemId];
      } else {
        newCart[itemId] = qty;
      }
      return newCart;
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  // Scroll to section helpers
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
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
      {/* Structured SEO Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Lasya's Catering",
            "image": "https://lasyacatering.com/images/banquet_hero.png",
            "@id": "https://lasyacatering.com/#localbusiness",
            "url": "https://lasyacatering.com",
            "telephone": "+918919426431",
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Satyaranayana Puram",
              "addressLocality": "Vijayawada",
              "addressRegion": "Andhra Pradesh",
              "postalCode": "520003",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 16.522028,
              "longitude": 80.646694
            },
            "servesCuisine": [
              "South Indian",
              "Andhra Cuisine",
              "Hyderabadi Biryani",
              "Vegetarian"
            ],
            "areaServed": "Vijayawada and surrounding regions",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "580"
            }
          })
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is the starting price for catering services in Vijayawada?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Lasya's Catering offers packages starting from ₹350 per plate for our Silver Package. Gold Packages start from ₹550 per plate, and Platinum Royal options start from ₹850 per plate, depending on guest counts and custom dish selections."
                }
              },
              {
                "@type": "Question",
                "name": "Can we build a custom catering menu for our wedding?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes! Our custom Cart Builder allows hosts to select individual starters, rice dishes, chicken, mutton, desserts, and traditional South Indian specials to compile a fully tailored wedding feast quote."
                }
              },
              {
                "@type": "Question",
                "name": "Do you cater for vegetarian-only events in Vijayawada?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Absolutely. We provide strictly vegetarian catering for housewarming ceremonies, festivals, and traditional weddings, prepared with pure cow ghee and absolute adherence to traditional cooking protocols."
                }
              }
            ]
          })
        }}
      />

      {/* Cinematic Letters Preloader Screen */}
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Web Application Content */}
      {!loading && (
        <div className="relative flex-1 flex flex-col justify-between overflow-x-hidden">
          {/* Glassmorphic Header Menu */}
          <Navbar
            cartItemCount={cartItemCount}
            onOpenCart={() => scrollToSection("cart-builder")}
            logoVisible={navbarLogoVisible}
          />

          {/* Core Page Grid Section Elements */}
          <main className="flex-1 w-full flex flex-col gap-12 md:gap-20">
            <Hero
              onScrollToCalculator={() => scrollToSection("booking")}
              onScrollToMenu={() => scrollToSection("menu")}
              setNavbarLogoVisible={setNavbarLogoVisible}
            />
            
            <TrustIndicators />
            
            <AboutUs />
            
            <MenuSection 
              menuItems={menuItems}
            />
            
            <Calculator />
            
            <CartBuilder 
              cart={cart}
              onUpdateCart={handleUpdateCart}
              onClearCart={handleClearCart}
              menuItems={menuItems}
            />
            
            <Reviews />
            
            <WhyChooseUs />
            
            <BookingSection />
            
            <ContactSection />
          </main>

          {/* Footer Component */}
          <Footer />
        </div>
      )}
    </>
  );
}
