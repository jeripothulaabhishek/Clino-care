"use client";

import React from "react";
import { useRegion } from "./RegionContext";
import { Phone, Mail, Clock, MapPin, Sparkles, MessageCircle } from "lucide-react";

export const Footer: React.FC = () => {
  const { details, region, setRegion } = useRegion();

  const offices = {
    london: {
      address: "40 Bank St, Canary Wharf, London, E14 5NR",
      hours: "Mon-Sat: 07:00 - 22:00 | Sun: 09:00 - 18:00"
    },
    toronto: {
      address: "161 Bay St, Financial District, Toronto, ON M5J 2S1",
      hours: "Mon-Sat: 07:00 - 22:00 | Sun: 09:00 - 18:00"
    }
  };

  const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );

  return (
    <footer className="bg-white border-t border-brand-blue-100 pt-0 relative overflow-hidden text-brand-slate-700">
      
      {/* Call For A Free Quote Premium Banner (matching screenshot bottom section) */}
      <div className="bg-brand-blue-500 text-white py-10 px-4 sm:px-6 lg:px-8 mb-16 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold">Call For A Free Quote</h3>
            <p className="text-xs text-brand-blue-100 font-light max-w-md">
              Need immediate advice or same-day commercial turnovers? Our dispatcher is available 12 hours a day.
            </p>
          </div>
          <a
            href={`tel:${details.phoneRaw}`}
            className="flex items-center space-x-4 bg-white hover:bg-brand-blue-50 text-brand-blue-600 rounded-2xl px-6 py-4.5 shadow-md shadow-brand-blue-600/10 transition-all duration-300 font-bold"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-blue-100 flex items-center justify-center text-brand-blue-500">
              <Phone className="w-5 h-5 fill-brand-blue-200 text-brand-blue-500" />
            </div>
            <div className="text-left">
              <span className="block text-[10px] text-brand-slate-500 uppercase tracking-widest">Call Center</span>
              <span className="block text-sm sm:text-base">{details.phone}</span>
            </div>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-brand-blue-50">
          
          {/* Col 1: Brand & Region Switch */}
          <div className="space-y-6">
            <span className="text-xl font-bold tracking-tight text-brand-slate-900 flex items-center">
              Clino<span className="text-brand-blue-500 font-light ml-0.5 text-xs tracking-wider uppercase">Care</span>
            </span>
            <p className="text-xs text-brand-slate-500 font-light leading-relaxed">
              Bespoke, commercial-grade property care and high-trust residential turnovers. Vetted staff, insured systems, and guaranteed satisfaction.
            </p>
            
            {/* Quick region toggle in footer */}
            <div className="flex bg-brand-blue-50 border border-brand-blue-100 rounded-lg p-1 max-w-[190px]">
              <button
                onClick={() => setRegion("london")}
                className={`flex-1 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  region === "london" ? "bg-brand-blue-500 text-white" : "text-brand-slate-500 hover:text-brand-blue-500"
                }`}
              >
                London
              </button>
              <button
                onClick={() => setRegion("toronto")}
                className={`flex-1 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  region === "toronto" ? "bg-brand-blue-500 text-white" : "text-brand-slate-500 hover:text-brand-blue-500"
                }`}
              >
                Toronto
              </button>
            </div>
          </div>

          {/* Col 2: covered districts */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-slate-950 mb-6 flex items-center">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-brand-blue-500" />
              Coverage Districts
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-light text-brand-slate-500">
              {details.coverageAreas.map((area, idx) => (
                <li key={idx} className="flex items-center space-x-1.5">
                  <span className="w-1 h-1 bg-brand-blue-500 rounded-full"></span>
                  <span className="truncate">{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Hours & Office */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-slate-950 mb-4 flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1.5 text-brand-blue-500" />
                Working Hours
              </h4>
              <p className="text-xs font-light text-brand-slate-500">
                {offices[region].hours}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-slate-950 mb-4 flex items-center">
                <MapPin className="w-3.5 h-3.5 mr-1.5 text-brand-blue-500" />
                Office HQ
              </h4>
              <p className="text-xs font-light text-brand-slate-500 leading-relaxed">
                {offices[region].address}
              </p>
            </div>
          </div>

          {/* Col 4: Contact & Socials */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-slate-950 mb-6">
              Connect With Us
            </h4>
            
            <div className="space-y-3.5">
              <a
                href={`tel:${details.phoneRaw}`}
                className="flex items-center text-xs font-light text-brand-slate-500 hover:text-brand-blue-500 transition-colors"
              >
                <Phone className="w-4 h-4 mr-3 text-brand-blue-500" />
                {details.phone}
              </a>
              <a
                href={`mailto:${details.email}`}
                className="flex items-center text-xs font-light text-brand-slate-500 hover:text-brand-blue-500 transition-colors"
              >
                <Mail className="w-4 h-4 mr-3 text-brand-blue-500" />
                {details.email}
              </a>
              <a
                href="https://instagram.com/verdantcleaning"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-xs font-light text-brand-slate-500 hover:text-brand-blue-500 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 mr-3 text-brand-blue-500" />
                @verdantcleaning
              </a>
            </div>

            {/* Inline WhatsApp Button in Footer */}
            <div className="pt-2">
              <a
                href={`https://wa.me/${details.phoneRaw}?text=Hi%2C%20I'd%2520like%2520to%2520request%2520a%2520cleaning%2520quote.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4.5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 mr-2 fill-white text-emerald-500" />
                WhatsApp Direct Support
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom (Legal and copyrights) */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[10px] font-medium text-brand-slate-400 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Clino Cleaning. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-brand-blue-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-blue-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-blue-500 transition-colors">Guarantees</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
