"use client";

import React, { useState, useEffect } from "react";
import { useRegion } from "./RegionContext";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  const { details } = useRegion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const message = encodeURIComponent("Hi, I'd like a cleaning quote for my property.");
  const href = `https://wa.me/${details.phoneRaw}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus:outline-none cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
      }`}
      aria-label="Contact us on WhatsApp for a quick cleaning quote"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25"></span>
      <MessageCircle className="w-6 h-6 fill-white text-emerald-500 relative z-10" />
    </a>
  );
};
