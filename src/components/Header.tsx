"use client";

import React, { useState, useEffect } from "react";
import { useRegion } from "./RegionContext";
import { Menu, X, Phone, Globe, ChevronRight, Sparkles } from "lucide-react";

export const Header: React.FC = () => {
  const { region, setRegion, details } = useRegion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Detect scrolled state
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll Spy Observer
  useEffect(() => {
    const sections = ["services", "how-it-works", "quote-calculator", "testimonials", "faq"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -40% 0px" } // trigger in the middle of the viewport
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const navLinks = [
    { name: "Services", href: "#services", id: "services" },
    { name: "How It Works", href: "#how-it-works", id: "how-it-works" },
    { name: "Quote Estimator", href: "#quote-calculator", id: "quote-calculator" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
    { name: "FAQ", href: "#faq", id: "faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "glass-header shadow-md py-3"
          : "bg-brand-blue-50/90 md:bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center space-x-2 group focus-visible:ring-2 focus-visible:ring-brand-blue-500 rounded-lg focus:outline-none"
            aria-label="Clino Care Homepage"
          >
            <div className="w-8 h-8 rounded-lg bg-brand-blue-500 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4 fill-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-slate-900 flex items-center">
              Clino<span className="text-brand-blue-500 font-light ml-0.5 text-xs tracking-wider uppercase">Care</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8" aria-label="Global Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand-blue-500 rounded px-1.5 py-0.5 focus:outline-none ${
                  activeSection === link.id
                    ? "text-brand-blue-500"
                    : "text-brand-slate-700 hover:text-brand-blue-500"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions (Region Selector + Phone + CTA) */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Region Selector */}
            <div
              className="flex items-center bg-white border border-brand-blue-100 rounded-full p-0.5"
              role="group"
              aria-label="Select service region"
            >
              <button
                onClick={() => setRegion("london")}
                className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                  region === "london"
                    ? "bg-brand-blue-500 text-white shadow-sm"
                    : "text-brand-slate-500 hover:text-brand-blue-500"
                }`}
                aria-label="Switch region to London, UK"
              >
                🇬🇧 LDN
              </button>
              <button
                onClick={() => setRegion("toronto")}
                className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                  region === "toronto"
                    ? "bg-brand-blue-500 text-white shadow-sm"
                    : "text-brand-slate-500 hover:text-brand-blue-500"
                }`}
                aria-label="Switch region to Toronto & GTA, Canada"
              >
                🇨🇦 YTO
              </button>
            </div>

            {/* Telephone */}
            <a
              href={`tel:${details.phoneRaw}`}
              className="flex items-center text-sm font-bold text-brand-blue-500 hover:text-brand-blue-600 focus-visible:ring-2 focus-visible:ring-brand-blue-500 rounded-lg px-2 py-0.5 focus:outline-none transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              <span>{details.phone}</span>
            </a>

            {/* Instant Quote Button */}
            <a
              href="#quote-calculator"
              className="shimmer-button inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-blue-500 hover:bg-brand-blue-600 text-white transition-all duration-300 shadow-md hover:shadow-brand-blue-500/20 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none"
            >
              Get Instant Quote
            </a>
          </div>

          {/* Mobile Menu & Region Button */}
          <div className="flex items-center lg:hidden space-x-4">
            {/* Mobile Region Quick Toggle */}
            <button
              onClick={() => setRegion(region === "london" ? "toronto" : "london")}
              className="flex items-center text-xs font-bold text-brand-blue-500 border border-brand-blue-100 rounded-full px-2.5 py-1 bg-white focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none"
              aria-label={`Current location: ${region === "london" ? "London" : "Toronto"}. Click to toggle location.`}
            >
              <Globe className="w-3.5 h-3.5 mr-1" />
              {region === "london" ? "🇬🇧 LDN" : "🇨🇦 YTO"}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-slate-900 hover:text-brand-blue-500 focus-visible:ring-2 focus-visible:ring-brand-blue-500 rounded p-1 focus:outline-none transition-colors"
              aria-label={mobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-brand-blue-100 shadow-2xl backdrop-blur-xl animate-fade-in-up">
          <nav className="px-4 pt-4 pb-6 space-y-4" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-base font-semibold py-2 border-b border-brand-slate-100 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                  activeSection === link.id ? "text-brand-blue-500" : "text-brand-slate-700 hover:text-brand-blue-500"
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Mobile Contact info */}
            <div className="pt-4 space-y-4">
              <a
                href={`tel:${details.phoneRaw}`}
                className="flex items-center text-base font-bold text-brand-blue-500 hover:text-brand-blue-600 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none"
              >
                <Phone className="w-5 h-5 mr-3" />
                <span>{details.phone}</span>
              </a>

              {/* Quick Region Switcher in Menu */}
              <div className="flex items-center justify-between border border-brand-blue-100 rounded-2xl p-3.5 bg-brand-blue-50">
                <span className="text-sm font-semibold text-brand-slate-500">Serving Location:</span>
                <div className="flex bg-white rounded-lg p-0.5 border border-brand-blue-100" role="group" aria-label="Select mobile region">
                  <button
                    onClick={() => setRegion("london")}
                    className={`px-3 py-1 rounded-md text-xs font-semibold focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                      region === "london" ? "bg-brand-blue-500 text-white" : "text-brand-slate-500"
                    }`}
                    aria-label="Switch mobile region to London"
                  >
                    London
                  </button>
                  <button
                    onClick={() => setRegion("toronto")}
                    className={`px-3 py-1 rounded-md text-xs font-semibold focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                      region === "toronto" ? "bg-brand-blue-500 text-white" : "text-brand-slate-500"
                    }`}
                    aria-label="Switch mobile region to Toronto"
                  >
                    Toronto
                  </button>
                </div>
              </div>

              <a
                href="#quote-calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest bg-brand-blue-500 text-white shadow-lg shadow-brand-blue-500/20 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none"
              >
                Get Instant Quote
                <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
