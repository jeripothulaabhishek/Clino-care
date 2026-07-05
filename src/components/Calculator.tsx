"use client";

import React, { useState, useEffect } from "react";
import { useRegion } from "./RegionContext";
import { Calculator as CalcIcon, ShieldCheck, ChevronRight, Check } from "lucide-react";

interface CalculatorProps {
  onBookQuote: (data: {
    propertyType: string;
    size: number;
    sizeType: "rooms" | "sqft";
    frequency: string;
    addons: string[];
    estimatedPrice: number;
  }) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ onBookQuote }) => {
  const { details } = useRegion();

  const [propertyType, setPropertyType] = useState<string>("office");
  const [sizeRooms, setSizeRooms] = useState<number>(3);
  const [sizeSqFt, setSizeSqFt] = useState<number>(2500);
  const [frequency, setFrequency] = useState<string>("weekly");
  const [addons, setAddons] = useState<string[]>([]);
  const [price, setPrice] = useState<number>(0);

  useEffect(() => {
    const handleServiceSelect = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.serviceId) {
        setPropertyType(customEvent.detail.serviceId);
      }
    };
    window.addEventListener("select-service", handleServiceSelect);
    return () => window.removeEventListener("select-service", handleServiceSelect);
  }, []);

  const addonRates: Record<string, { name: string; price: number }> = {
    windows: { name: "Interior & Exterior Windows", price: propertyType === "office" ? 75 : 45 },
    carpets: { name: "Deep Carpet Steam Wash", price: propertyType === "office" ? 110 : 75 },
    deepclean: { name: "Detailed Deep Clean Vibe", price: propertyType === "office" ? 130 : 85 },
    ovenfridge: { name: "Oven & Fridge Interior Care", price: 35 }
  };

  useEffect(() => {
    let base = 0;
    const rates = details.baseRates;

    if (propertyType === "office" || propertyType === "retail") {
      const ratePerHour = propertyType === "office" ? rates.office : rates.retail;
      const estimatedHours = Math.max(2, Math.ceil((sizeSqFt / 1000) * 2));
      base = ratePerHour * estimatedHours;
    } else if (propertyType === "residential") {
      base = rates.residential + (sizeRooms - 1) * 30;
    } else if (propertyType === "airbnb") {
      base = rates.airbnb + (sizeRooms - 1) * 25;
    } else if (propertyType === "postConstruction") {
      base = rates.postConstruction + Math.max(0, (sizeSqFt - 1000) * 0.12);
    }

    let frequencyMultiplier = 1.0;
    if (frequency === "weekly") frequencyMultiplier = 0.80;
    else if (frequency === "bi-weekly") frequencyMultiplier = 0.85;
    else if (frequency === "monthly") frequencyMultiplier = 0.90;
    
    let subtotal = base * frequencyMultiplier;

    addons.forEach((addonId) => {
      if (addonRates[addonId]) {
        subtotal += addonRates[addonId].price;
      }
    });

    setPrice(Math.round(subtotal));
  }, [propertyType, sizeRooms, sizeSqFt, frequency, addons, details]);

  const toggleAddon = (id: string) => {
    if (addons.includes(id)) {
      setAddons(addons.filter((item) => item !== id));
    } else {
      setAddons([...addons, id]);
    }
  };

  const handleBook = () => {
    onBookQuote({
      propertyType,
      size: propertyType === "residential" || propertyType === "airbnb" ? sizeRooms : sizeSqFt,
      sizeType: propertyType === "residential" || propertyType === "airbnb" ? "rooms" : "sqft",
      frequency,
      addons,
      estimatedPrice: price
    });
  };

  return (
    <section id="quote-calculator" className="py-24 relative overflow-hidden bg-brand-blue-50/40">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-brand-blue-200/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-brand-blue-100/20 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-blue-50 rounded-full px-3.5 py-1 mb-4 border border-brand-blue-100">
            <CalcIcon className="w-3.5 h-3.5 text-brand-blue-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">
              Live Estimator
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-slate-900 mb-6">
            Transparent Pricing in <span className="text-brand-blue-500">Real-Time.</span>
          </h2>
          <p className="text-base text-brand-slate-505 font-light max-w-2xl mx-auto leading-relaxed">
            Adjust the sliders to size your property and choose your cleaning cadence. Select add-ons for high-detail areas. No credit card required.
          </p>
        </div>

        {/* Calculator Widget Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-8 space-y-8 bg-white border border-brand-blue-100 rounded-[2rem] p-8 sm:p-10 shadow-diffuse">
            
            {/* Step 1: Property Type */}
            <div>
              <span id="property-type-label" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-4">
                Step 1: Choose Property Vibe
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3" role="radiogroup" aria-labelledby="property-type-label">
                {[
                  { id: "office", label: "Office" },
                  { id: "retail", label: "Retail" },
                  { id: "residential", label: "Residential" },
                  { id: "airbnb", label: "Airbnb" },
                  { id: "postConstruction", label: "Post-Con" }
                ].map((type) => {
                  const isSelected = propertyType === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => {
                        setPropertyType(type.id);
                        setAddons([]);
                      }}
                      className={`py-3.5 px-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                        isSelected
                          ? "bg-brand-blue-500 border-brand-blue-500 text-white shadow-md shadow-brand-blue-500/10"
                          : "bg-brand-blue-50/50 border-brand-blue-100 text-brand-slate-600 hover:border-brand-blue-500/20"
                      }`}
                      role="radio"
                      aria-checked={isSelected}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Size Slider */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <label htmlFor="size-slider" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500">
                  Step 2: Property Scale
                </label>
                <span className="text-base font-bold text-brand-blue-500 bg-brand-blue-50 border border-brand-blue-100 rounded-xl px-3 py-1">
                  {propertyType === "residential" || propertyType === "airbnb" ? (
                    `${sizeRooms} Rooms`
                  ) : (
                    `${sizeSqFt.toLocaleString()} Sq Ft`
                  )}
                </span>
              </div>

              {propertyType === "residential" || propertyType === "airbnb" ? (
                <div className="space-y-2">
                  <input
                    id="size-slider"
                    type="range"
                    min="1"
                    max="10"
                    value={sizeRooms}
                    onChange={(e) => setSizeRooms(parseInt(e.target.value))}
                    className="w-full h-2 bg-brand-blue-100 rounded-lg appearance-none cursor-pointer accent-brand-blue-500 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none"
                    aria-label="Property size in rooms"
                  />
                  <div className="flex justify-between text-[10px] text-brand-slate-400 font-bold tracking-widest uppercase">
                    <span>1 Room</span>
                    <span>5 Rooms</span>
                    <span>10 Rooms</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <input
                    id="size-slider"
                    type="range"
                    min="500"
                    max="15000"
                    step="500"
                    value={sizeSqFt}
                    onChange={(e) => setSizeSqFt(parseInt(e.target.value))}
                    className="w-full h-2 bg-brand-blue-100 rounded-lg appearance-none cursor-pointer accent-brand-blue-500 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none"
                    aria-label="Property size in square feet"
                  />
                  <div className="flex justify-between text-[10px] text-brand-slate-400 font-bold tracking-widest uppercase">
                    <span>500 Sq Ft</span>
                    <span>7,500 Sq Ft</span>
                    <span>15,000+ Sq Ft</span>
                  </div>
                </div>
              )}
            </div>

            {/* Step 3: Frequency */}
            <div>
              <span id="frequency-label" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-4">
                Step 3: Frequency & Care Cadence
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" role="radiogroup" aria-labelledby="frequency-label">
                {[
                  { id: "one-time", label: "One-Time", discount: "Base Rate" },
                  { id: "weekly", label: "Weekly Clean", discount: "20% Discount" },
                  { id: "bi-weekly", label: "Bi-Weekly", discount: "15% Discount" },
                  { id: "monthly", label: "Monthly Care", discount: "10% Discount" }
                ].map((freq) => {
                  const isSelected = frequency === freq.id;
                  return (
                    <button
                      key={freq.id}
                      onClick={() => setFrequency(freq.id)}
                      className={`py-3 px-2.5 rounded-2xl text-center transition-all duration-300 border focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                        isSelected
                          ? "bg-brand-blue-500 border-brand-blue-500 text-white shadow-md"
                          : "bg-brand-blue-50/50 border-brand-blue-100 text-brand-slate-600 hover:border-brand-blue-500/20"
                      }`}
                      role="radio"
                      aria-checked={isSelected}
                    >
                      <div className="text-xs font-bold uppercase tracking-wider">{freq.label}</div>
                      <div className={`text-[10px] mt-0.5 ${isSelected ? "text-white/80 font-semibold" : "text-brand-blue-500"}`}>
                        {freq.discount}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Add-ons */}
            <div>
              <span id="addons-label" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-4">
                Step 4: Specialized Add-Ons (Optional)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="group" aria-labelledby="addons-label">
                {Object.entries(addonRates).map(([id, addon]) => {
                  const isSelected = addons.includes(id);
                  return (
                    <button
                      key={id}
                      onClick={() => toggleAddon(id)}
                      className={`flex items-center justify-between p-4 rounded-2xl text-left border transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                        isSelected
                          ? "bg-brand-blue-50 border-brand-blue-500 text-brand-blue-600 font-bold"
                          : "bg-brand-blue-50/30 border-brand-blue-100/60 text-brand-slate-600 hover:border-brand-blue-500/20"
                      }`}
                      aria-pressed={isSelected}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                          isSelected ? "bg-brand-blue-500 border-brand-blue-500 text-white" : "border-brand-blue-200"
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-xs font-semibold">{addon.name}</span>
                      </div>
                      <span className="text-xs font-bold text-brand-blue-500">
                        +{details.currency}{addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dynamic Quote Output Sticky Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="bg-brand-blue-500 text-white rounded-[2rem] p-8 border border-brand-blue-600 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-accent-yellow text-brand-slate-900 font-bold text-[9px] uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">
                Guaranteed Estimate
              </div>

              <div className="mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue-100 block mb-1">
                  Estimated Pricing
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl sm:text-5xl font-bold text-white">
                    {details.currency}{price.toLocaleString()}
                  </span>
                  <span className="text-xs text-brand-blue-100 font-light tracking-wide">
                    / {frequency === "one-time" ? "service" : frequency === "weekly" ? "week" : frequency === "bi-weekly" ? "2-weeks" : "month"}
                  </span>
                </div>
              </div>

              <div className="border-t border-white/20 pt-6 pb-6 space-y-4 text-xs font-light text-brand-blue-100">
                <div className="flex justify-between">
                  <span>Vibe Type:</span>
                  <span className="font-bold text-white capitalize">{propertyType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Scope Dimensions:</span>
                  <span className="font-bold text-white">
                    {propertyType === "residential" || propertyType === "airbnb"
                      ? `${sizeRooms} Rooms`
                      : `${sizeSqFt.toLocaleString()} Sq Ft`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Cadence Structure:</span>
                  <span className="font-bold text-brand-accent-yellow uppercase tracking-wider">
                    {frequency.replace("-", " ")}
                  </span>
                </div>
                {addons.length > 0 && (
                  <div className="flex justify-between">
                    <span>Add-ons:</span>
                    <span className="font-bold text-white">{addons.length} selected</span>
                  </div>
                )}
              </div>

              <div className="flex items-start space-x-2.5 bg-brand-blue-600/50 border border-white/10 rounded-xl p-3 mb-6">
                <ShieldCheck className="w-5 h-5 text-brand-accent-yellow shrink-0 mt-0.5" />
                <p className="text-[10px] leading-relaxed text-brand-blue-50 font-light">
                  Includes full public liability protection, background-checked staff, and our 24h client satisfaction guarantee.
                </p>
              </div>

              <button
                onClick={handleBook}
                className="w-full shimmer-button inline-flex items-center justify-center px-6 py-4 rounded-full text-xs font-bold uppercase tracking-widest bg-white hover:bg-brand-blue-50 text-brand-blue-600 transition-all duration-300 shadow-xl focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus-visible:ring-offset-2 focus:outline-none cursor-pointer"
              >
                Book This Quote
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
