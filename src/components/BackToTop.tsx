"use client";

import React, { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-24 right-6 z-40 flex items-center justify-center bg-white border border-brand-blue-100 hover:border-brand-blue-300 text-brand-blue-500 rounded-full p-3.5 shadow-2xl transition-all duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus-visible:ring-offset-2 focus:outline-none cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
      }`}
      aria-label="Scroll to the top of the page"
    >
      <ChevronUp className="w-5 h-5 stroke-[2.5]" />
    </button>
  );
};
