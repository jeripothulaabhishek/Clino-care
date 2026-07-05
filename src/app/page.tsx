"use client";

import React, { useState } from "react";
import { RegionProvider } from "@/components/RegionContext";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { TrustSection } from "@/components/TrustSection";
import { Calculator } from "@/components/Calculator";
import { Testimonials } from "@/components/Testimonials";
import { InstagramGrid } from "@/components/InstagramGrid";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BookingFunnel } from "@/components/BookingFunnel";
import { BackToTop } from "@/components/BackToTop";


export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [prefilledData, setPrefilledData] = useState<{
    propertyType: string;
    size: number;
    sizeType: "rooms" | "sqft";
    frequency: string;
    addons: string[];
    estimatedPrice: number;
  } | null>(null);

  const handleBookQuote = (data: {
    propertyType: string;
    size: number;
    sizeType: "rooms" | "sqft";
    frequency: string;
    addons: string[];
    estimatedPrice: number;
  }) => {
    setPrefilledData(data);
    setBookingOpen(true);
  };

  return (
    <RegionProvider>
      <div className="min-h-screen flex flex-col">
        {/* Sticky Navigation */}
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <Hero />

          {/* Service Grid Section */}
          <Services />

          {/* Step-by-Step Blueprint */}
          <HowItWorks />

          {/* Vetting and Verification Badging */}
          <TrustSection />

          {/* Interactive Calculator Widget */}
          <Calculator onBookQuote={handleBookQuote} />

          {/* Client Testimonials */}
          <Testimonials />

          {/* Instagram Social Proof Grid */}
          <InstagramGrid />

          {/* Dynamic FAQ Accordions */}
          <FAQ />
        </main>

        {/* Dynamic Footer with Location/Postcode details */}
        <Footer />

        {/* floating WhatsApp floating action button */}
        <FloatingWhatsApp />

        {/* Back to top button */}
        <BackToTop />

        {/* Multi-Step Booking Funnel Dialog/Modal */}

        <BookingFunnel
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          prefilled={prefilledData}
        />
      </div>
    </RegionProvider>
  );
}
