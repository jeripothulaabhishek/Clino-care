"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRegion } from "./RegionContext";
import { X, Calendar, MapPin, Phone, User, Mail, ChevronRight, ChevronLeft, CheckCircle2, Loader2, MessageCircle } from "lucide-react";

interface BookingFunnelProps {
  isOpen: boolean;
  onClose: () => void;
  prefilled: {
    propertyType: string;
    size: number;
    sizeType: "rooms" | "sqft";
    frequency: string;
    addons: string[];
    estimatedPrice: number;
  } | null;
}

export const BookingFunnel: React.FC<BookingFunnelProps> = ({ isOpen, onClose, prefilled }) => {
  const { details, region } = useRegion();

  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Step Form Data
  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [unit, setUnit] = useState<string>("");
  const [postcode, setPostcode] = useState<string>("");
  const [accessNotes, setAccessNotes] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  const modalRef = useRef<HTMLDivElement>(null);

  // Focus Trapping and Escape key listener
  useEffect(() => {
    if (!isOpen) return;

    // Prevent background scrolling
    document.body.classList.add("no-scroll");

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }

      // Tab focus trap logic
      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const timeSlots = [
    { value: "08:00", label: "Morning Slot (08:00 AM)" },
    { value: "12:00", label: "Midday Slot (12:00 PM)" },
    { value: "15:30", label: "Afternoon Slot (03:30 PM)" },
    { value: "18:00", label: "Evening Slot (06:00 PM)" },
  ];

  const validateStep1 = () => date !== "" && timeSlot !== "";
  const validateStep2 = () => address.trim() !== "" && postcode.trim() !== "";
  const validateStep3 = () => name.trim() !== "" && email.trim() !== "" && phone.trim() !== "";

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setLoading(true);
    setErrorMsg("");

    const payload = {
      region,
      propertyType: prefilled?.propertyType,
      size: prefilled?.size,
      sizeType: prefilled?.sizeType,
      frequency: prefilled?.frequency,
      addons: prefilled?.addons,
      estimatedPrice: prefilled?.estimatedPrice,
      date,
      timeSlot,
      address,
      unit,
      postcode,
      accessNotes,
      name,
      email,
      phone
    };

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
      } else {
        setErrorMsg(data.error || "Something went wrong. Please check inputs.");
      }
    } catch (err) {
      setErrorMsg("Network failure. Please retry or contact us directly via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppMessage = () => {
    const propertyLabel = prefilled?.propertyType.toUpperCase() || "";
    const sizeLabel = prefilled?.sizeType === "rooms" ? `${prefilled.size} Rooms` : `${prefilled?.size} Sq Ft`;
    const priceLabel = `${details.currency}${prefilled?.estimatedPrice}`;
    return encodeURIComponent(
      `Hi, I'd like to confirm my clean! \nName: ${name}\nProperty: ${propertyLabel} (${sizeLabel})\nDate/Time: ${date} @ ${timeSlot}\nEstimated price: ${priceLabel}\nRegion: ${details.name}`
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-slate-900/40 backdrop-blur-md animate-fade-in-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white text-brand-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-brand-blue-100 max-h-[90vh] flex flex-col focus:outline-none"
      >
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-5 bg-white border-b border-brand-blue-50">
          <div>
            <h3 id="modal-title" className="text-xl font-bold text-brand-slate-900">
              Reserve Your Cleaning Specialist
            </h3>
            <p className="text-[10px] text-brand-blue-500 tracking-wider uppercase font-bold mt-0.5">
              Region Selected: {details.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-brand-slate-400 hover:bg-brand-blue-50 hover:text-brand-blue-500 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none transition-all"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          
          {/* Success screen */}
          {success ? (
            <div className="flex flex-col items-center text-center py-10 space-y-6">
              <CheckCircle2 className="w-16 h-16 text-brand-accent-green animate-bounce" />
              <h4 className="text-2xl font-bold text-brand-slate-900">
                Booking Proposal Received!
              </h4>
              <p className="text-sm text-brand-slate-500 max-w-md leading-relaxed font-light">
                Thank you, <span className="font-semibold text-brand-slate-800">{name}</span>! We have emailed you a formal confirmation copy. Our operations director is reviewing your property scope.
              </p>

              <div className="w-full bg-brand-blue-50/50 rounded-2xl p-5 border border-brand-blue-100 text-xs text-left space-y-2.5">
                <div className="flex justify-between border-b border-brand-blue-100 pb-2">
                  <span className="font-bold uppercase text-brand-slate-900">Estimated Total:</span>
                  <span className="font-bold text-brand-blue-500 text-sm">
                    {details.currency}{prefilled?.estimatedPrice}
                  </span>
                </div>
                <div><span className="font-semibold text-brand-slate-800">Schedule:</span> {date} at {timeSlot}</div>
                <div><span className="font-semibold text-brand-slate-800">Location:</span> {address}, {postcode}</div>
              </div>

              <div className="pt-4 w-full flex flex-col items-center space-y-4">
                <a
                  href={`https://wa.me/${details.phoneRaw}?text=${getWhatsAppMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-emerald-500 hover:bg-emerald-600 text-white transition-all shadow-md focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus:outline-none"
                >
                  <MessageCircle className="w-4 h-4 mr-2 fill-white text-emerald-500" />
                  Quick-Confirm via WhatsApp
                </a>
                <button
                  onClick={onClose}
                  className="text-xs text-brand-slate-400 hover:text-brand-slate-900 underline focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Progress Steps Header */}
              <div className="flex items-center justify-between mb-8 text-[10px] font-bold uppercase tracking-widest text-brand-slate-400 border-b border-brand-blue-50 pb-4">
                <span className={step === 1 ? "text-brand-blue-500" : ""}>1. Schedule</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className={step === 2 ? "text-brand-blue-500" : ""}>2. Address</span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className={step === 3 ? "text-brand-blue-500" : ""}>3. Contact</span>
              </div>

              {errorMsg && (
                <div role="alert" className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
                  {errorMsg}
                </div>
              )}

              {/* Booking Step Forms */}
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Step 1: Date & Time Picker */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="booking-date" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-2">
                        Preferred Cleaning Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-brand-slate-400" />
                        <input
                          id="booking-date"
                          type="date"
                          value={date}
                          disabled={loading}
                          min={new Date().toISOString().split("T")[0]}
                          onChange={(e) => setDate(e.target.value)}
                          required
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-brand-blue-100 focus:border-brand-blue-500 focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none text-sm transition-all bg-brand-blue-50/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-3">
                        Choose Booking Time Window
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Booking time window">
                        {timeSlots.map((slot) => {
                          const isSelected = timeSlot === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              disabled={loading}
                              onClick={() => setTimeSlot(slot.value)}
                              className={`p-4 rounded-xl text-xs font-bold text-left border transition-all focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none ${
                                isSelected
                                  ? "bg-brand-blue-500 border-brand-blue-500 text-white shadow-md"
                                  : "bg-brand-blue-50/50 border-brand-blue-100 hover:border-brand-blue-500/30 text-brand-slate-700"
                              }`}
                              role="radio"
                              aria-checked={isSelected}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Address Details */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="street-address" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-2">
                        Street Address
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-3.5 w-5 h-5 text-brand-slate-400" />
                        <input
                          id="street-address"
                          type="text"
                          value={address}
                          disabled={loading}
                          onChange={(e) => setAddress(e.target.value)}
                          required
                          autoComplete="street-address"
                          placeholder="e.g., 42 Canary Wharf Drive"
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-brand-blue-100 focus:border-brand-blue-500 focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none text-sm transition-all bg-brand-blue-50/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="suite-unit" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-2">
                          Suite / Apartment / Unit (Optional)
                        </label>
                        <input
                          id="suite-unit"
                          type="text"
                          value={unit}
                          disabled={loading}
                          onChange={(e) => setUnit(e.target.value)}
                          placeholder="e.g., Suite 4B"
                          className="w-full px-4 py-3 rounded-xl border border-brand-blue-100 focus:border-brand-blue-500 focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none text-sm transition-all bg-brand-blue-50/20"
                        />
                      </div>
                      <div>
                        <label htmlFor="postal-code" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-2">
                          {details.postcodeLabel}
                        </label>
                        <input
                          id="postal-code"
                          type="text"
                          value={postcode}
                          disabled={loading}
                          onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                          required
                          autoComplete="postal-code"
                          placeholder={details.postcodePlaceholder}
                          className="w-full px-4 py-3 rounded-xl border border-brand-blue-100 focus:border-brand-blue-500 focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none text-sm transition-all bg-brand-blue-50/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="access-instructions" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-2">
                        Property Access Instructions
                      </label>
                      <textarea
                        id="access-instructions"
                        value={accessNotes}
                        disabled={loading}
                        onChange={(e) => setAccessNotes(e.target.value)}
                        placeholder="e.g., Key safe code is 4321, or ring concierge desk on 3rd floor."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-brand-blue-100 focus:border-brand-blue-500 focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none text-sm transition-all bg-brand-blue-50/20"
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Contact & Confirm */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="client-name" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-2">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-5 h-5 text-brand-slate-400" />
                        <input
                          id="client-name"
                          type="text"
                          value={name}
                          disabled={loading}
                          onChange={(e) => setName(e.target.value)}
                          required
                          autoComplete="name"
                          placeholder="John Smith"
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-brand-blue-100 focus:border-brand-blue-500 focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none text-sm transition-all bg-brand-blue-50/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="client-email" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-3.5 w-5 h-5 text-brand-slate-400" />
                          <input
                            id="client-email"
                            type="email"
                            value={email}
                            disabled={loading}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                            placeholder="john@example.com"
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-brand-blue-100 focus:border-brand-blue-500 focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none text-sm transition-all bg-brand-blue-50/20"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="client-phone" className="block text-xs font-bold uppercase tracking-widest text-brand-slate-500 mb-2">
                          Telephone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-3.5 w-5 h-5 text-brand-slate-400" />
                          <input
                            id="client-phone"
                            type="tel"
                            value={phone}
                            disabled={loading}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            autoComplete="tel"
                            placeholder={region === "london" ? "07700 900077" : "(416) 555-0123"}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-brand-blue-100 focus:border-brand-blue-500 focus:ring-2 focus:ring-brand-blue-500/20 focus:outline-none text-sm transition-all bg-brand-blue-50/20"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Pre-fill Summary Review panel */}
                    <div className="bg-brand-blue-50/50 border border-brand-blue-100 rounded-2xl p-4 text-xs space-y-2">
                      <div className="font-bold text-brand-slate-900 uppercase mb-2">Verify Details</div>
                      <div className="flex justify-between">
                        <span className="text-brand-slate-500">Service Estimate:</span>
                        <span className="font-bold text-brand-slate-900">
                          {prefilled?.propertyType.toUpperCase()} ({prefilled?.sizeType === "rooms" ? `${prefilled.size} Rooms` : `${prefilled?.size} Sq Ft`})
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-brand-slate-500">Time Selected:</span>
                        <span className="font-bold text-brand-slate-900">{date} at {timeSlot}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-brand-slate-500">Service Location:</span>
                        <span className="font-bold text-brand-slate-900 truncate max-w-[200px]">{address}, {postcode}</span>
                      </div>
                      <div className="flex justify-between border-t border-brand-blue-100 pt-2 text-sm">
                        <span className="font-bold text-brand-slate-900">Grand Total Estimate:</span>
                        <span className="font-bold text-brand-blue-500">{details.currency}{prefilled?.estimatedPrice}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Nav buttons */}
                <div className="flex justify-between items-center pt-4 border-t border-brand-slate-100">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={loading}
                      className="inline-flex items-center px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-brand-slate-500 hover:text-brand-slate-950 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none transition-all"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={(step === 1 && !validateStep1()) || (step === 2 && !validateStep2()) || loading}
                      className="inline-flex items-center px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-blue-500 text-white hover:bg-brand-blue-600 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus:outline-none transition-all disabled:opacity-40 cursor-pointer shadow-md"
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading || !validateStep3()}
                      className="inline-flex items-center px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-blue-500 text-white hover:bg-brand-blue-600 focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus-visible:ring-offset-2 focus:outline-none transition-all disabled:opacity-40 cursor-pointer shadow-md"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Confirm Proposal & Book"
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
