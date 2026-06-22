import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Lasya's Catering | Luxury Catering Services in Vijayawada",
  description: "Award-winning luxury catering services in Vijayawada. Delivering premium South Indian culinary experiences for weddings, corporate events, housewarming, and family celebrations for over 10 years.",
  keywords: [
    "Best Catering Service in Vijayawada",
    "Wedding Catering Vijayawada",
    "Birthday Catering Vijayawada",
    "South Indian Catering Vijayawada",
    "Corporate Catering Vijayawada",
    "Andhra Catering Services"
  ],
  openGraph: {
    title: "Lasya's Catering | Luxury Catering Services in Vijayawada",
    description: "Vijayawada's premier luxury catering service. Discover culinary artistry, premium 3D banquet design, and custom menus for your special occasions.",
    url: "https://lasyacatering.com",
    siteName: "Lasya's Catering",
    type: "website",
  },
  alternates: {
    canonical: "/",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-obsidian-950 text-gold-50 selection:bg-gold-accent selection:text-obsidian-900">
        <SmoothScroll />
        <div className="flex-1 flex flex-col bg-obsidian-900 border border-gold-accent/15 rounded-2xl lg:rounded-3xl relative">
          {children}
        </div>
      </body>
    </html>
  );
}
