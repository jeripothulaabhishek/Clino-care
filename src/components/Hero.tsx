"use client";

import React from "react";
import { useRegion } from "./RegionContext";
import { ShieldCheck, Star, Clock, Sparkles, MessageCircle, Play } from "lucide-react";
import Image from "next/image";

export const Hero: React.FC = () => {
  const { details } = useRegion();

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden gradient-blue-bg">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-brand-blue-200/20 blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] rounded-full bg-brand-blue-100/30 blur-[150px] animate-float"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Micro-badge */}
            <div className="inline-flex items-center space-x-2 bg-brand-blue-100 border border-brand-blue-200/50 rounded-full px-4 py-1.5 animate-fade-in-up">
              <Sparkles className="w-3.5 h-3.5 text-brand-blue-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">
                We Are Clino Care
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-brand-slate-900 leading-[1.1] max-w-2xl">
              Feel Your Way For <span className="text-brand-blue-500">Freshness.</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-brand-slate-500 max-w-xl font-light leading-relaxed">
              Experience the epitome of cleanliness with Clino. We provide premium, high-trust cleaning services tailored to your exact needs, ensuring your workspaces shine with perfection.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
              <button
                onClick={() => handleScrollToSection("services")}
                className="w-full sm:w-auto shimmer-button inline-flex items-center justify-center px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-blue-500 hover:bg-brand-blue-600 text-white transition-all duration-300 shadow-lg shadow-brand-blue-500/20 cursor-pointer"
              >
                Our Services
              </button>
              
              <a
                href={`https://wa.me/${details.phoneRaw}?text=Hi%2C%20I'd%20like%20a%20cleaning%20quote%20for%20my%20property.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest bg-white border border-brand-blue-100 hover:border-brand-blue-300 text-brand-slate-700 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 mr-2 text-brand-blue-500 fill-brand-blue-100" />
                WhatsApp Quote
              </a>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-brand-blue-100 w-full max-w-md">
              <div className="bg-white p-5 rounded-2xl border border-brand-blue-100 shadow-diffuse text-center sm:text-left">
                <span className="block text-3xl font-bold text-brand-blue-500">800+</span>
                <span className="text-xs text-brand-slate-500 font-semibold uppercase tracking-wider">Happy Clients</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-brand-blue-100 shadow-diffuse text-center sm:text-left">
                <span className="block text-3xl font-bold text-brand-blue-500">500+</span>
                <span className="text-xs text-brand-slate-500 font-semibold uppercase tracking-wider">Spaces Cleaned</span>
              </div>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Background Blob decoration */}
            <div className="absolute inset-0 m-auto w-80 h-80 rounded-full bg-brand-blue-500/10 blur-3xl pointer-events-none"></div>
            
            <div className="relative w-full max-w-[420px] aspect-square rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl animate-float">
              <Image
                src="/hero-bucket.png"
                alt="Clino Premium Cleaning Supplies Bucket"
                fill
                priority
                className="object-cover"
                sizes="(max-w-768px) 100vw, 420px"
              />
            </div>

            {/* Small floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white border border-brand-blue-100 rounded-2xl p-4 shadow-xl flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded-xl bg-brand-blue-500 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-brand-slate-900">{details.badges.security}</span>
                <span className="block text-[10px] text-brand-slate-500 font-light">Fully Insured & Bonded</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
