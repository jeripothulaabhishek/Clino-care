"use client";

import React from "react";
import { useRegion } from "./RegionContext";
import { Sparkles, Building2, Store, Home, Key, HardHat, Check } from "lucide-react";

export const Services: React.FC = () => {
  const { details } = useRegion();

  const services = [
    {
      id: "office",
      name: "Corporate & Office Care",
      icon: Building2,
      desc: "Impeccable workplace hygiene designed to enhance employee wellness and impress visiting clients. Out-of-hours shifts available.",
      rateType: "hourly",
      rateValue: details.baseRates.office,
      features: [
        "Desk, monitor & workstation sanitization",
        "Conference room & reception styling",
        "Safe chemical selection (non-toxic)",
        "Waste sorting & electronic dusting",
      ],
      tag: "Best Seller"
    },
    {
      id: "retail",
      name: "Luxury Retail & Showrooms",
      icon: Store,
      desc: "Flawless glass storefronts, detailed surface polishing, and high-frequency touchpoint sanitizing for retail experiences.",
      rateType: "hourly",
      rateValue: details.baseRates.retail,
      features: [
        "Streak-free glass & mirror treatment",
        "High-gloss floor polishing & buffing",
        "Bespoke layout protection protocols",
        "Eco-conscious air deodorization",
      ],
      tag: "High Trust"
    },
    {
      id: "residential",
      name: "Premium Estate Residential",
      icon: Home,
      desc: "Exceptional home care for luxury apartments and estates. Thorough dusting, linen changes, and meticulous kitchen detailing.",
      rateType: "base",
      rateValue: details.baseRates.residential,
      features: [
        "Deep kitchen & bathroom disinfection",
        "Bespoke dusting (fine art safe)",
        "Premium bedding & staging details",
        "Deep vacuuming & upholstery care",
      ]
    },
    {
      id: "airbnb",
      name: "Airbnb & Short-Term Rental",
      icon: Key,
      desc: "Stunning hospitality turnovers designed to protect and enhance 5-star ratings. Swift same-day check-in readiness.",
      rateType: "base",
      rateValue: details.baseRates.airbnb,
      features: [
        "Damage reporting & lockbox checks",
        "Amenity restocking & placement",
        "Fast 4-hour standard turnover windows",
        "Hotel-standard sheet & towel styling",
      ]
    },
    {
      id: "postConstruction",
      name: "Post-Construction Clean",
      icon: HardHat,
      desc: "Rigorous detail cleaning to remove post-renovation plaster, paint splatters, sawdust, and residue before handover.",
      rateType: "base",
      rateValue: details.baseRates.postConstruction,
      features: [
        "Sawdust, paint & caulk residue removal",
        "Cabinet, drawer & HVAC vent cleaning",
        "Heavy window & tracks deep cleanup",
        "Full safety equipment protocols",
      ],
      tag: "Heavy Detail"
    }
  ];

  const handleSelectService = (serviceId: string) => {
    const element = document.getElementById("quote-calculator");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    const event = new CustomEvent("select-service", { detail: { serviceId } });
    window.dispatchEvent(event);
  };

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-blue-50 rounded-full px-3.5 py-1 mb-4 border border-brand-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-brand-blue-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">
              Our Services
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-slate-900 mb-6">
            Choose Your Perfect Clean
          </h2>
          <p className="text-base text-brand-slate-500 font-light leading-relaxed">
            Explore our range of meticulously curated cleaning packages designed to meet your unique business and estate requirements.
          </p>
        </div>

        {/* Grid of Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between p-8 bg-white border border-brand-blue-100/60 rounded-[2rem] shadow-diffuse hover:shadow-xl shadow-diffuse-hover transition-all duration-300"
              >
                <div>
                  {/* Top Bar inside card */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-brand-blue-50 text-brand-blue-500 rounded-2xl group-hover:bg-brand-blue-500 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    {service.tag && (
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-brand-blue-100 text-brand-blue-600 px-2.5 py-1 rounded-full">
                        {service.tag}
                      </span>
                    )}
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-xl font-bold text-brand-slate-900 mb-3 group-hover:text-brand-blue-500 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-brand-slate-500 font-light leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  {/* Features Checklist */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start text-xs text-brand-slate-600 font-light">
                        <Check className="w-4 h-4 text-brand-blue-500 mr-2 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing & CTA */}
                <div className="pt-6 border-t border-brand-blue-50/50">
                  <div className="flex items-baseline justify-between mb-5">
                    <span className="text-xs text-brand-slate-400 uppercase tracking-wider font-semibold">
                      Est. Starting
                    </span>
                    <span className="text-2xl font-bold text-brand-blue-500">
                      {details.currency}
                      {service.rateValue}
                      <span className="text-xs font-normal text-brand-slate-400">
                        {service.rateType === "hourly" ? "/hr" : " starting"}
                      </span>
                    </span>
                  </div>
                  <button
                    onClick={() => handleSelectService(service.id)}
                    className="w-full inline-flex items-center justify-center px-4 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-blue-50 text-brand-blue-600 border border-brand-blue-100 hover:bg-brand-blue-500 hover:text-white hover:border-brand-blue-500 transition-all duration-300 cursor-pointer shadow-sm"
                  >
                    Select & Estimate
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
