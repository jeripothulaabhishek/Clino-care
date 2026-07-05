"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { useRegion } from "./RegionContext";

interface FAQItem {
  q: string;
  a: string;
}

export const FAQ: React.FC = () => {
  const { details } = useRegion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      q: "Are your cleaning professionals insured and background-checked?",
      a: `Absolutely. Security and client trust are our absolute priorities. 100% of our staff undergo strict vetting processes. In the UK, this is the Disclosure & Barring Service (DBS check); in Canada, it is a detailed Police Background Check. Additionally, we carry ${details.badges.insured} public liability protection to secure your estate.`
    },
    {
      q: "Do you provide your own cleaning supplies and heavy equipment?",
      a: "Yes, we arrive fully equipped. We utilize premium commercial vacuums (with HEPA filtration), micro-fiber glass detailing fabrics, and sustainable cleaning agents. If your facility requires specific organic formulations or specialized finishes (like brass or oiled wood care), we customize our inventory accordingly."
    },
    {
      q: "What is included in a corporate office clean?",
      a: "Our standard office care protocol covers desk sanitization, dusting of computers/monitors, trash emptying & recycling sorting, conference room presentation detailing, sanitization of communal kitchenettes, bathroom disinfection, and detailed vacuuming/mopping. Custom requirements can be configured."
    },
    {
      q: "What is your cancellation and rescheduling policy?",
      a: "We ask for a minimum of 24 hours' notice for rescheduling or cancellations to allow us to optimize our crew dispatch. Bookings cancelled with less than 24 hours' notice are subject to a nominal late fee to compensate our dedicated technicians for their scheduled slot."
    },
    {
      q: "Do you support same-day or last-minute availability?",
      a: "We maintain a flexible rapid-dispatch squad to accommodate urgent requests. If you need a facility detailed before an important investor board meeting or checkout turnover, contact our operations desk on WhatsApp directly and we will do our best to book you in."
    },
    {
      q: "What locations and postcodes/neighborhoods do you cover?",
      a: `We serve key zones across both regions. In the UK, we cover ${details.coverageAreas.slice(0, 5).join(", ")}, and surrounding postcodes. In Canada, we cover ${details.coverageAreas.slice(0, 5).join(", ")}, and surrounding postal districts. Check our footer for the full regional breakdown.`
    }
  ];

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-blue-50 rounded-full px-3.5 py-1 mb-4 border border-brand-blue-100">
            <HelpCircle className="w-3.5 h-3.5 text-brand-blue-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">
              Inquiries
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-slate-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-brand-slate-505 font-light leading-relaxed max-w-xl mx-auto">
            Got questions about vetting, products, or scheduling? Here is how we ensure seamless operations.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border border-brand-blue-100/60 rounded-2xl overflow-hidden bg-brand-blue-50/20 shadow-diffuse transition-all duration-300"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-brand-slate-900 pr-4">
                    {faq.q}
                  </span>
                  <div className={`p-1.5 rounded-lg border transition-all ${
                    isOpen ? "bg-brand-blue-500 text-white border-brand-blue-500" : "border-brand-blue-200 text-brand-blue-500"
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated content panel */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[250px] opacity-100 border-t border-brand-blue-100/40" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="p-6 text-xs sm:text-sm text-brand-slate-500 font-light leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
