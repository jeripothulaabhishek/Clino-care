"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Region = "london" | "toronto";

export interface RegionDetails {
  name: string;
  phone: string;
  phoneRaw: string;
  email: string;
  currency: string;
  currencyCode: string;
  postcodeLabel: string;
  postcodePlaceholder: string;
  coverageAreas: string[];
  badges: {
    security: string;
    securityDesc: string;
    bonded: string;
    insured: string;
  };
  baseRates: {
    office: number; // per hour
    retail: number; // per hour
    residential: number; // base rate
    airbnb: number; // base rate
    postConstruction: number; // base rate
  };
}

interface RegionContextType {
  region: Region;
  setRegion: (region: Region) => void;
  details: RegionDetails;
}

const regionData: Record<Region, RegionDetails> = {
  london: {
    name: "London, UK",
    phone: "+44 (0) 20 7946 0958",
    phoneRaw: "442079460958",
    email: "london@verdantclean.co.uk",
    currency: "£",
    currencyCode: "GBP",
    postcodeLabel: "Postcode",
    postcodePlaceholder: "e.g., EC1A 1BB or W1A 1AA",
    coverageAreas: [
      "Central London",
      "Canary Wharf",
      "Shoreditch & City",
      "Kensington & Chelsea",
      "Westminster",
      "Camden",
      "Islington",
      "Southwark",
      "Richmond"
    ],
    badges: {
      security: "DBS Background-Checked",
      securityDesc: "100% of staff are strictly vetted through the UK Disclosure & Barring Service.",
      bonded: "Fully Vetted & Vouched",
      insured: "£10M Public Liability Insurance"
    },
    baseRates: {
      office: 28, // £28/hr
      retail: 30, // £30/hr
      residential: 90, // £90 base
      airbnb: 110, // £110 base
      postConstruction: 250 // £250 base
    }
  },
  toronto: {
    name: "Toronto & GTA",
    phone: "+1 (416) 555-0192",
    phoneRaw: "14165550192",
    email: "toronto@verdantclean.ca",
    currency: "C$",
    currencyCode: "CAD",
    postcodeLabel: "Postal Code",
    postcodePlaceholder: "e.g., M5V 2N2 or M4W 1A8",
    coverageAreas: [
      "Downtown Toronto",
      "Mississauga",
      "North York",
      "Etobicoke",
      "Scarborough",
      "Vaughan",
      "Oakville",
      "Markham",
      "Richmond Hill"
    ],
    badges: {
      security: "Police Background-Checked",
      securityDesc: "100% of staff undergo rigorous police record checks and vetting.",
      bonded: "Fully Bonded & Vouched",
      insured: "C$10M Commercial Liability Insurance"
    },
    baseRates: {
      office: 45, // C$45/hr
      retail: 48, // C$48/hr
      residential: 150, // C$150 base
      airbnb: 180, // C$180 base
      postConstruction: 400 // C$400 base
    }
  }
};

const RegionContext = createContext<RegionContextType | undefined>(undefined);

export const RegionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [region, setRegionState] = useState<Region>("london");

  // Read initial region from localStorage if client-side
  useEffect(() => {
    const savedRegion = localStorage.getItem("preferred-region") as Region;
    if (savedRegion && (savedRegion === "london" || savedRegion === "toronto")) {
      setRegionState(savedRegion);
    }
  }, []);

  const setRegion = (newRegion: Region) => {
    setRegionState(newRegion);
    localStorage.setItem("preferred-region", newRegion);
  };

  const details = regionData[region];

  return (
    <RegionContext.Provider value={{ region, setRegion, details }}>
      {children}
    </RegionContext.Provider>
  );
};

export const useRegion = () => {
  const context = useContext(RegionContext);
  if (!context) {
    throw new Error("useRegion must be used within a RegionProvider");
  }
  return context;
};
