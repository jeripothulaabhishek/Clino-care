"use client";

import React from "react";
import { Calculator, Award, Star, ArrowRight } from "lucide-react";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Configure & Estimate",
      desc: "Use our interactive pricing engine below to detail your property size, frequency, and additional needs. Receive a live, transparent quote immediately.",
      icon: Calculator,
    },
    {
      num: "02",
      title: "Tailored Vetted Match",
      desc: "Our automated dispatch assigns a dedicated cleaning supervisor matched specifically to your sector (e.g. corporate workstations vs. luxury retail).",
      icon: Award,
    },
    {
      num: "03",
      title: "Clean, Verify & Guarantee",
      desc: "Your facility is detailed. Every clean undergoes a supervisor check-off. If you are unsatisfied, we re-clean within 24 hours — free of charge.",
      icon: Star,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-brand-blue-50 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-blue-200/25 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-600 mb-2 block">
            Operation Blueprint
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-slate-900 mb-6">
            Our Care Delivery Protocol
          </h2>
          <p className="text-base text-brand-slate-500 font-light max-w-xl mx-auto leading-relaxed">
            We have modernized commercial property care. No paper logs, no mysterious billings. Only pure, structured operations.
          </p>
        </div>

        {/* Timeline Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-[2.2rem] left-[15%] right-[15%] h-[2px] bg-brand-blue-100 z-0"></div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left group">
                {/* Step Circle */}
                <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-white border border-brand-blue-100 text-brand-blue-500 shadow-diffuse mb-6 group-hover:bg-brand-blue-500 group-hover:text-white transition-colors duration-500">
                  <Icon className="w-6 h-6" />
                  
                  {/* Floating Number */}
                  <span className="absolute -top-4 -right-4 text-3xl font-bold italic text-brand-blue-200/40 group-hover:text-white/10 select-none transition-colors duration-500">
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-brand-slate-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-slate-500 font-light leading-relaxed mb-6 max-w-sm">
                  {step.desc}
                </p>

                {/* Inline link */}
                {idx < 2 && (
                  <div className="hidden lg:flex items-center text-xs font-bold text-brand-blue-500 hover:text-brand-blue-600 transition-colors">
                    <span>Move to Step {idx + 2}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 animate-pulse" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
