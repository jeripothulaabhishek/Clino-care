"use client";

import React from "react";
import { useRegion } from "./RegionContext";
import { Shield, Sparkles, CheckCircle, RefreshCw, Award, HeartHandshake } from "lucide-react";

export const TrustSection: React.FC = () => {
  const { details, region } = useRegion();

  const trustItems = [
    {
      icon: Shield,
      title: "Comprehensive Liability",
      desc: `Protected by ${details.badges.insured} covering structural and item damages.`
    },
    {
      icon: Award,
      title: details.badges.security,
      desc: details.badges.securityDesc
    },
    {
      icon: RefreshCw,
      title: "24-Hour Signature Guarantee",
      desc: "Not entirely happy with our detailing? We return and re-clean for free within 24 hours."
    },
    {
      icon: CheckCircle,
      title: "Active Quality Supervisors",
      desc: "Every clean is overseen and verified by a dedicated quality assurance supervisor."
    },
    {
      icon: Sparkles,
      title: "Luxury Grade Formulas",
      desc: "We use non-toxic, eco-certified agents safe for high-frequency offices and estates."
    },
    {
      icon: HeartHandshake,
      title: details.badges.bonded,
      desc: "Fully bonded cleaning professionals with contractual confidentiality clauses."
    }
  ];

  const clients = region === "london" 
    ? ["The Shard", "Canary Wharf Tower", "Broadgate Circle", "The Gherkin"]
    : ["Brookfield Place", "One Yonge Estate", "CN Tower Offices", "Bay Street Towers"];

  return (
    <section className="py-24 bg-white relative border-t border-brand-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 bg-brand-blue-50 rounded-full px-3.5 py-1 mb-4 border border-brand-blue-100">
            <Shield className="w-3.5 h-3.5 text-brand-blue-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">
              Vetting & Protection
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-slate-900 mb-6">
            Institutional Trust. Vetted Operations.
          </h2>
          <p className="text-base text-brand-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
            We handle property assets for corporations, luxury hotels, and private estates. We back our performance with a contractually bound protection framework.
          </p>
        </div>

        {/* 6-Grid Trust framework */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-[2rem] bg-brand-blue-50/30 border border-brand-blue-100/60 flex flex-col items-start hover:border-brand-blue-500/30 hover:bg-white hover:shadow-diffuse transition-all duration-300"
              >
                <div className="p-3 bg-brand-blue-50 text-brand-blue-500 rounded-2xl mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-brand-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate-500 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Gray Client Logos Bar */}
        <div className="border-t border-brand-blue-50 pt-16">
          <h4 className="text-center text-[10px] font-bold uppercase tracking-widest text-brand-slate-400 mb-10">
            Trusted inside premium properties & headquarters
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-20">
            {clients.map((client, idx) => (
              <div
                key={idx}
                className="text-lg sm:text-xl font-semibold tracking-wider text-brand-slate-400 opacity-60 hover:opacity-100 hover:text-brand-blue-500 transition-all duration-300 cursor-default select-none"
              >
                {client}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
