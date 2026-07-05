"use client";

import React, { useState } from "react";
import { Sparkles, ExternalLink, ArrowUpRight } from "lucide-react";
import Image from "next/image";

interface Instatile {
  id: number;
  label: string;
  category: string;
  image?: string; // If actual image is available
  beforeGradient?: string;
  afterGradient?: string;
  aspectRatio: string;
}

export const InstagramGrid: React.FC = () => {
  const tiles: Instatile[] = [
    {
      id: 1,
      label: "Drywall Dust Clearance",
      category: "Before & After comparison",
      image: "/before-after.png",
      aspectRatio: "aspect-square"
    },
    {
      id: 2,
      label: "Boardroom Glazing Detail",
      category: "Commercial Clean",
      beforeGradient: "from-slate-700 to-slate-900",
      afterGradient: "from-brand-blue-500/20 via-brand-blue-600/30 to-brand-blue-100",
      aspectRatio: "aspect-square"
    },
    {
      id: 3,
      label: "Brass & Stone Polish",
      category: "Bespoke Metalwork",
      beforeGradient: "from-stone-600 to-stone-850",
      afterGradient: "from-stone-100 via-white to-brand-blue-100",
      aspectRatio: "aspect-video sm:aspect-square"
    },
    {
      id: 4,
      label: "Luxury Showroom Turnover",
      category: "Retail Detailing",
      beforeGradient: "from-zinc-800 to-zinc-950",
      afterGradient: "from-brand-blue-500/10 via-white to-brand-blue-50",
      aspectRatio: "aspect-square"
    },
    {
      id: 5,
      label: "Kitchen Counter Polish",
      category: "Residential Clean",
      beforeGradient: "from-slate-600 to-slate-800",
      afterGradient: "from-slate-50 via-white to-brand-blue-50/50",
      aspectRatio: "aspect-square"
    },
    {
      id: 6,
      label: "Upholstery & Carpet Steam",
      category: "Specialized Add-on",
      beforeGradient: "from-zinc-500 to-zinc-700",
      afterGradient: "from-zinc-100 via-white to-brand-blue-50",
      aspectRatio: "aspect-video sm:aspect-square"
    }
  ];

  const [hoveredTile, setHoveredTile] = useState<number | null>(null);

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
    <section className="py-24 bg-brand-blue-50/20 relative overflow-hidden border-t border-brand-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-600 mb-2 block flex items-center">
              <InstagramIcon className="w-4 h-4 mr-1.5 text-brand-blue-500" />
              Follow Our Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-slate-900 mb-4">
              Real-Time Transformations
            </h2>
            <p className="text-sm text-brand-slate-500 font-light leading-relaxed">
              We document our workflows and before-and-after audit reports on social media. Hover over tiles to see the detailed finishes.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <a
              href="https://instagram.com/verdantcleaning"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-blue-500 hover:text-brand-blue-600 transition-colors border-b-2 border-brand-blue-500 pb-1"
            >
              See Before/After Transformations
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tiles.map((tile) => (
            <a
              key={tile.id}
              href="https://instagram.com/verdantcleaning"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredTile(tile.id)}
              onMouseLeave={() => setHoveredTile(null)}
              className={`group relative overflow-hidden rounded-[2rem] border border-brand-blue-100/60 bg-white block shadow-diffuse hover:shadow-xl shadow-diffuse-hover transition-all duration-500 ${tile.aspectRatio}`}
            >
              {tile.image ? (
                // Actual Generated Before/After Image
                <div className="absolute inset-0 w-full h-full">
                  <Image
                    src={tile.image}
                    alt={tile.label}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-slate-900/80 via-brand-slate-900/10 to-transparent" />
                </div>
              ) : (
                // Simulated Gradients
                <div className="absolute inset-0 w-full h-full p-4 flex flex-col justify-between z-0">
                  <div className={`absolute inset-0 bg-gradient-to-br ${tile.beforeGradient} transition-opacity duration-700 ${
                    hoveredTile === tile.id ? "opacity-0" : "opacity-100"
                  }`} />
                  <div className={`absolute inset-0 bg-gradient-to-br ${tile.afterGradient} transition-opacity duration-700 ${
                    hoveredTile === tile.id ? "opacity-100" : "opacity-0"
                  }`} />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_80%)] mix-blend-overlay pointer-events-none" />
                </div>
              )}

              {/* Badges and Labels */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between z-10 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-widest bg-brand-slate-900/80 backdrop-blur-md text-brand-blue-100 border border-brand-blue-200/10 px-2.5 py-1 rounded-full">
                    {tile.category}
                  </span>
                  
                  {!tile.image && (
                    <span className="text-[9px] font-bold uppercase tracking-widest bg-white/10 backdrop-blur-md text-white px-2 py-0.5 rounded border border-white/10">
                      {hoveredTile === tile.id ? "After Clean" : "Before"}
                    </span>
                  )}
                </div>

                <div className="drop-shadow-md">
                  <p className="text-[9px] text-brand-blue-200 font-semibold tracking-wider uppercase mb-0.5">
                    {tile.image ? "✨ Active Case Study" : hoveredTile === tile.id ? "✨ Handover Complete" : "🔍 Under Audit"}
                  </p>
                  <h4 className="text-sm font-bold flex items-center">
                    {tile.label}
                    <ExternalLink className="w-3.5 h-3.5 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
