"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  initials: string;
  rating: number;
  text: string;
  specificDetail?: boolean;
}

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      name: "Marcus Vance",
      role: "Operations Director",
      company: "Vance Tech Holdings (London)",
      initials: "MV",
      rating: 5,
      text: "Verdant cleaned our 40-desk Canary Wharf office before an urgent board visit with only 2 hours' notice. The team was exceptionally swift, quiet, and left our glass conference rooms completely streak-free.",
      specificDetail: true,
    },
    {
      name: "Fiona Sterling",
      role: "Estate Manager",
      company: "The Sterling Collection (Toronto)",
      initials: "FS",
      rating: 5,
      text: "We require white-glove property care for our high-end short-term rentals in Yorkville. Verdant's turnaround times are unbeatable. They handle staging and details to a hotel standard.",
    },
    {
      name: "Arthur Pendelton",
      role: "Facilities Head",
      company: "OmniCorp Retail (London)",
      initials: "AP",
      rating: 5,
      text: "Daily foot traffic in our Shoreditch boutique is intense. Verdant keeps our high-gloss floors looking like mirrors. Vetted staff and clear supervisor check-sheets give us peace of mind.",
    },
    {
      name: "Sarah Jenkins",
      role: "Homeowner",
      company: "Rosedale Manor (Toronto)",
      initials: "SJ",
      rating: 5,
      text: "Their weekly estate clean is meticulous. I appreciate the background checks and consistency — having the same trusted supervisor visit our house makes a massive difference.",
    },
    {
      name: "David Kim",
      role: "Project Manager",
      company: "Apex Builders Group (Toronto)",
      initials: "DK",
      rating: 5,
      text: "We hired Verdant for post-construction detailing on a 12,000 sq ft luxury penthouse handover. They eliminated every trace of drywall dust, paint residue, and caulk within 36 hours. Flawless.",
    },
    {
      name: "Clara Montrose",
      role: "Studio Lead",
      company: "Montrose Design House (London)",
      initials: "CM",
      rating: 5,
      text: "We have delicate custom brass fittings and artwork in our studio. The cleaning technicians are trained to treat our custom materials with specialized products. Highly recommended.",
    }
  ];

  const [activeIdx, setActiveIdx] = useState<number>(0);

  const handleNext = () => {
    setActiveIdx((activeIdx + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIdx((activeIdx - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-blue-50 rounded-full px-3.5 py-1 mb-4 border border-brand-blue-100">
            <Star className="w-3.5 h-3.5 text-brand-blue-500 fill-brand-blue-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">
              Client Reviews
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-slate-900 mb-6">
            Trusted by Elite Facilities & Estates
          </h2>
          <p className="text-base text-brand-slate-500 font-light max-w-xl mx-auto leading-relaxed">
            Read real feedback from office managers, property directors, and estate owners who demand absolute excellence.
          </p>
        </div>

        {/* Desktop Layout: Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-[2rem] border flex flex-col justify-between transition-all duration-300 relative shadow-diffuse hover:shadow-xl ${
                t.specificDetail
                  ? "bg-brand-blue-500 text-white border-brand-blue-500"
                  : "bg-white border-brand-blue-100/60"
              }`}
            >
              <Quote className={`absolute top-6 right-8 w-12 h-12 opacity-10 ${t.specificDetail ? "text-white" : "text-brand-blue-500"}`} />
              
              <div>
                {/* Stars */}
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 fill-current ${t.specificDetail ? "text-brand-accent-yellow" : "text-brand-blue-500"}`}
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className={`text-sm leading-relaxed mb-6 font-light ${t.specificDetail ? "text-white" : "text-brand-slate-500"}`}>
                  "{t.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className={`flex items-center space-x-3.5 border-t pt-5 ${t.specificDetail ? "border-white/20" : "border-brand-blue-50"}`}>
                <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-xs ${
                  t.specificDetail ? "bg-white text-brand-blue-500" : "bg-brand-blue-50 text-brand-blue-500"
                }`}>
                  {t.initials}
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${t.specificDetail ? "text-white" : "text-brand-slate-900"}`}>
                    {t.name}
                  </h4>
                  <p className={`text-[11px] ${t.specificDetail ? "text-brand-blue-100" : "text-brand-slate-400"}`}>
                    {t.role}, <span className="font-semibold">{t.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile/Tablet Layout: Active Slide + Controls */}
        <div className="lg:hidden flex flex-col items-center">
          <div className="w-full max-w-md bg-white border border-brand-blue-100/60 p-8 rounded-[2rem] shadow-diffuse relative min-h-[320px] flex flex-col justify-between">
            <Quote className="absolute top-6 right-8 w-12 h-12 opacity-10 text-brand-blue-500" />
            
            <div>
              {/* Stars */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonials[activeIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-blue-500 text-brand-blue-500" />
                ))}
              </div>

              <p className="text-sm text-brand-slate-500 leading-relaxed mb-6 font-light">
                "{testimonials[activeIdx].text}"
              </p>
            </div>

            {/* Author */}
            <div className="flex items-center space-x-3.5 border-t pt-5 border-brand-blue-50">
              <div className="w-11 h-11 rounded-full bg-brand-blue-50 text-brand-blue-500 flex items-center justify-center font-bold text-xs">
                {testimonials[activeIdx].initials}
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-slate-900">
                  {testimonials[activeIdx].name}
                </h4>
                <p className="text-[11px] text-brand-slate-400">
                  {testimonials[activeIdx].role}, <span className="font-semibold">{testimonials[activeIdx].company}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Controls indicators */}
          <div className="flex items-center space-x-4 mt-6">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full border border-brand-blue-100 bg-white hover:bg-brand-blue-50 transition-all"
            >
              <ChevronLeft className="w-4 h-4 text-brand-slate-900" />
            </button>
            <span className="text-xs font-semibold text-brand-slate-400">
              {activeIdx + 1} / {testimonials.length}
            </span>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full border border-brand-blue-100 bg-white hover:bg-brand-blue-50 transition-all"
            >
              <ChevronRight className="w-4 h-4 text-brand-slate-900" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
