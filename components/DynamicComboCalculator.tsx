"use client";

import React, { useState, useMemo } from "react";
import {
  Sparkles,
  Check,
  Plus,
  Minus,
  MessageCircle,
  PhoneCall,
  ChefHat,
  Home,
  UtensilsCrossed,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { generateWhatsAppLink } from "@/utils/whatsapp";
import { trackEvent } from "@/utils/analytics";

interface DynamicComboCalculatorProps {
  cityName?: string;
  onOpenBooking?: (serviceName: string) => void;
  compact?: boolean;
}

type FlatSize = "1bhk" | "2bhk" | "3bhk";
type CookFreq = "1x" | "2x";

const FLAT_PRICES: Record<FlatSize, { label: string; hiLabel: string; price: number }> = {
  "1bhk": { label: "1 BHK", hiLabel: "1 BHK", price: 3500 },
  "2bhk": { label: "2 BHK", hiLabel: "2 BHK", price: 4000 },
  "3bhk": { label: "3 BHK", hiLabel: "3 BHK", price: 4500 },
};

export const DynamicComboCalculator: React.FC<DynamicComboCalculatorProps> = ({
  cityName,
  onOpenBooking,
  compact = false,
}) => {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const [includeCleaning, setIncludeCleaning] = useState<boolean>(true);
  const [flatSize, setFlatSize] = useState<FlatSize>("2bhk");

  const [includeCook, setIncludeCook] = useState<boolean>(true);
  const [cookFreq, setCookFreq] = useState<CookFreq>("2x");
  const [cookPeople, setCookPeople] = useState<number>(2);
  const [includeCookUtensils, setIncludeCookUtensils] = useState<boolean>(false);

  const [includeSeparateUtensils, setIncludeSeparateUtensils] = useState<boolean>(false);

  const breakdown = useMemo(() => {
    const items: { label: string; hiLabel: string; amount: number }[] = [];

    if (includeCleaning) {
      const flat = FLAT_PRICES[flatSize];
      items.push({
        label: `Sweeping & Mopping + Bathrooms 1x/wk (${flat.label})`,
        hiLabel: `झाड़ू-पोछा + बाथरूम 1x/सप्ताह (${flat.hiLabel})`,
        amount: flat.price,
      });
    }

    if (includeCook) {
      const base = cookFreq === "1x" ? 2500 : 4000;
      const perExtra = cookFreq === "1x" ? 1500 : 3000;
      const extraPeople = Math.max(0, cookPeople - 1);
      const cookCost = base + extraPeople * perExtra;
      items.push({
        label: `Independent Cook (${cookFreq === "1x" ? "1x/day" : "2x/day"}, ${cookPeople} ${cookPeople === 1 ? "person" : "people"})`,
        hiLabel: `इंडिपेंडेंट कुक (${cookFreq === "1x" ? "1 समय" : "2 समय"}, ${cookPeople} व्यक्ति)`,
        amount: cookCost,
      });

      if (includeCookUtensils) {
        items.push({
          label: "Cook Utensils Add-On",
          hiLabel: "कुक के साथ बर्तन (ऐड-ऑन)",
          amount: 1000,
        });
      }
    }

    if (includeSeparateUtensils) {
      items.push({
        label: "Utensils Separate (Daily Dishwashing)",
        hiLabel: "अलग से बर्तन मांजना (दैनिक)",
        amount: 1500,
      });
    }

    const total = items.reduce((sum, item) => sum + item.amount, 0);
    const agencyFee = Math.round(total * 0.5);

    return { items, total, agencyFee };
  }, [includeCleaning, flatSize, includeCook, cookFreq, cookPeople, includeCookUtensils, includeSeparateUtensils]);

  const handleToggleCookUtensils = () => {
    const next = !includeCookUtensils;
    setIncludeCookUtensils(next);
    if (next && includeSeparateUtensils) {
      setIncludeSeparateUtensils(false);
    }
  };

  const handleToggleSeparateUtensils = () => {
    const next = !includeSeparateUtensils;
    setIncludeSeparateUtensils(next);
    if (next && includeCookUtensils) {
      setIncludeCookUtensils(false);
    }
  };

  const summaryText = breakdown.items
    .map((i) => `${i.label} (₹${i.amount.toLocaleString("en-IN")})`)
    .join(" + ");

  const handleBookWhatsApp = () => {
    trackEvent("combo_calculator_whatsapp", {
      city: cityName || "Pan-India",
      total: breakdown.total,
      summary: summaryText,
    });
    const url = generateWhatsAppLink({
      service: "Custom Combined Service Package",
      homeSize: includeCleaning ? FLAT_PRICES[flatSize].label : undefined,
      city: cityName,
      customNotes: `${summaryText} = Estimated ₹${breakdown.total.toLocaleString("en-IN")}/month`,
    });
    window.open(url, "_blank");
  };

  const handleCallbackClick = () => {
    trackEvent("combo_calculator_callback", {
      city: cityName || "Pan-India",
      total: breakdown.total,
    });
    if (onOpenBooking) {
      onOpenBooking(
        `Custom Combo (₹${breakdown.total.toLocaleString("en-IN")}/mo): ${breakdown.items.map((i) => i.label).join(" + ")}`
      );
    }
  };

  return (
    <section className={compact ? "py-2" : "py-12 sm:py-16 bg-slate-50/70 dark:bg-[#0d171f] border-y border-slate-200/70 dark:border-slate-800/80 transition-colors duration-200"}>
      <div className={compact ? "w-full" : "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"}>
        {!compact && (
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 dark:bg-emerald-500/15 border border-primary/20 dark:border-emerald-500/30 text-primary dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{isHindi ? "कस्टम कॉम्बो प्राइस बिल्डर" : "Dynamic Package Builder"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 font-heading tracking-tight">
              {isHindi
                ? `${cityName ? `${cityName} के लिए ` : ""}अपनी जरूरत के अनुसार सेवाएं जोड़ें`
                : `Combine Services & Estimate Your Monthly Rate${cityName ? ` in ${cityName}` : ""}`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {isHindi
                ? "झाड़ू-पोछा, अलग बर्तन और कुक (1 या 2 समय) को मिलाकर तुरंत पारदर्शी मासिक बजट देखें।"
                : "Mix & match Sweeping/Mopping + Bathrooms, Independent Cook, and Utensils to get an instant transparent estimate."}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Interactive Service Toggles */}
          <div className="lg:col-span-7 space-y-4">
            {/* 1. Sweeping, Mopping + Bathrooms 1x/wk */}
            <div
              className={`rounded-2xl p-4 sm:p-5 border transition-all bg-white dark:bg-[#121c24] ${
                includeCleaning
                  ? "border-primary/50 dark:border-emerald-500/50 shadow-sm ring-1 ring-primary/10"
                  : "border-slate-200 dark:border-slate-800 opacity-85"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-primary dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Home className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                      {isHindi
                        ? "झाड़ू-पोछा + बाथरूम सफाई (सप्ताह में 1 बार)"
                        : "Sweeping & Mopping + Bathrooms (1x/week)"}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {isHindi
                        ? "1 BHK: ₹3,500 • 2 BHK: ₹4,000 • 3 BHK: ₹4,500 / माह"
                        : "1 BHK: ₹3,500 • 2 BHK: ₹4,000 • 3 BHK: ₹4,500 / month"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIncludeCleaning((v) => !v)}
                  aria-pressed={includeCleaning}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 flex items-center gap-1 ${
                    includeCleaning
                      ? "bg-primary text-white dark:bg-emerald-600"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {includeCleaning && <Check className="w-3.5 h-3.5" />}
                  <span>{includeCleaning ? (isHindi ? "शामिल" : "Added") : (isHindi ? "जोड़ें" : "Add")}</span>
                </button>
              </div>

              {includeCleaning && (
                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {(["1bhk", "2bhk", "3bhk"] as FlatSize[]).map((size) => {
                    const active = flatSize === size;
                    const info = FLAT_PRICES[size];
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setFlatSize(size)}
                        className={`py-2 px-3 rounded-xl border text-center transition cursor-pointer ${
                          active
                            ? "border-primary bg-primary/10 dark:bg-emerald-500/15 text-primary dark:text-emerald-300 font-bold"
                            : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300"
                        }`}
                      >
                        <span className="block text-xs">{isHindi ? info.hiLabel : info.label}</span>
                        <span className="block text-xs font-extrabold mt-0.5">₹{info.price.toLocaleString("en-IN")}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. Independent Cook */}
            <div
              className={`rounded-2xl p-4 sm:p-5 border transition-all bg-white dark:bg-[#121c24] ${
                includeCook
                  ? "border-primary/50 dark:border-emerald-500/50 shadow-sm ring-1 ring-primary/10"
                  : "border-slate-200 dark:border-slate-800 opacity-85"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <ChefHat className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                      {isHindi ? "इंडिपेंडेंट होम कुक" : "Independent Home Cook"}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {isHindi
                        ? "1x/दिन: ₹2,500 (1 व्यक्ति) + ₹1,500/व्यक्ति • 2x/दिन: ₹4,000 + ₹3,000/व्यक्ति"
                        : "1x/day: ₹2,500 (1p) + ₹1,500/extra • 2x/day: ₹4,000 (1p) + ₹3,000/extra"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIncludeCook((v) => !v)}
                  aria-pressed={includeCook}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 flex items-center gap-1 ${
                    includeCook
                      ? "bg-primary text-white dark:bg-emerald-600"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {includeCook && <Check className="w-3.5 h-3.5" />}
                  <span>{includeCook ? (isHindi ? "शामिल" : "Added") : (isHindi ? "जोड़ें" : "Add")}</span>
                </button>
              </div>

              {includeCook && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  {/* Frequency & People Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="grid grid-cols-2 gap-2 flex-1">
                      <button
                        type="button"
                        onClick={() => setCookFreq("1x")}
                        className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                          cookFreq === "1x"
                            ? "border-primary bg-primary/10 dark:bg-emerald-500/15 text-primary dark:text-emerald-300"
                            : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {isHindi ? "1 समय / दिन (₹2,500+)" : "1x / Day (₹2,500+)"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCookFreq("2x")}
                        className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                          cookFreq === "2x"
                            ? "border-primary bg-primary/10 dark:bg-emerald-500/15 text-primary dark:text-emerald-300"
                            : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {isHindi ? "2 समय / दिन (₹4,000+)" : "2x / Day (₹4,000+)"}
                      </button>
                    </div>

                    {/* People Counter */}
                    <div className="flex items-center justify-between sm:justify-end gap-2.5 bg-slate-50 dark:bg-slate-800/70 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {isHindi ? "सदस्य:" : "People:"}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCookPeople((p) => Math.max(1, p - 1))}
                          className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
                          aria-label="Decrease people"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-extrabold w-4 text-center text-slate-900 dark:text-slate-100">
                          {cookPeople}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCookPeople((p) => Math.min(8, p + 1))}
                          className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
                          aria-label="Increase people"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* +₹1,000 Cook Utensils Option */}
                  <button
                    type="button"
                    onClick={handleToggleCookUtensils}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs transition cursor-pointer ${
                      includeCookUtensils
                        ? "border-primary/50 bg-primary/5 dark:bg-emerald-500/10 text-primary dark:text-emerald-300 font-bold"
                        : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <span>
                      {isHindi
                        ? "कुक के साथ रसोई के बर्तन भी जोड़ें"
                        : "Add Utensils with Cook (Cooking + Cleaning Utensils)"}
                    </span>
                    <span className="font-extrabold">+₹1,000/mo</span>
                  </button>
                </div>
              )}
            </div>

            {/* 3. Utensils Separate */}
            <div
              className={`rounded-2xl p-4 sm:p-5 border transition-all bg-white dark:bg-[#121c24] ${
                includeSeparateUtensils
                  ? "border-primary/50 dark:border-emerald-500/50 shadow-sm ring-1 ring-primary/10"
                  : "border-slate-200 dark:border-slate-800 opacity-85"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                    <UtensilsCrossed className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                      {isHindi ? "अलग से बर्तन मांजना (दैनिक)" : "Utensils Separate (Daily Dishwashing)"}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {isHindi
                        ? "केवल ₹1,500 / माह (अलग बर्तन सेवा)"
                        : "₹1,500 / month standalone daily utensils service"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleToggleSeparateUtensils}
                  aria-pressed={includeSeparateUtensils}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 flex items-center gap-1 ${
                    includeSeparateUtensils
                      ? "bg-primary text-white dark:bg-emerald-600"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {includeSeparateUtensils && <Check className="w-3.5 h-3.5" />}
                  <span>{includeSeparateUtensils ? (isHindi ? "शामिल" : "Added") : (isHindi ? "जोड़ें" : "Add")}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Live Estimate Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#121c24] border border-slate-200/90 dark:border-slate-800 shadow-lg space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary dark:text-emerald-400" />
                  <h3 className="font-heading font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                    {isHindi ? "आपका कस्टम पैकेज" : "Your Custom Monthly Estimate"}
                  </h3>
                </div>
                {cityName && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-primary/10 dark:bg-emerald-500/15 text-primary dark:text-emerald-400">
                    {cityName}
                  </span>
                )}
              </div>

              {breakdown.items.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                  {isHindi
                    ? "कम से कम एक सेवा चुनें (झाड़ू-पोछा, कुक या बर्तन)।"
                    : "Select at least one service on the left to calculate your estimate."}
                </p>
              ) : (
                <>
                  <div className="space-y-2.5">
                    {breakdown.items.map((item, idx) => (
                      <div key={idx} className="flex items-start justify-between gap-2 text-xs">
                        <span className="text-slate-700 dark:text-slate-300 leading-snug">
                          • {isHindi ? item.hiLabel : item.label}
                        </span>
                        <span className="font-bold text-slate-900 dark:text-slate-100 shrink-0">
                          ₹{item.amount.toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                        {isHindi ? "अनुमानित मासिक वेतन" : "Estimated Monthly Salary"}
                      </span>
                      <span className="text-2xl font-black font-heading text-primary dark:text-emerald-400">
                        ₹{breakdown.total.toLocaleString("en-IN")}
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">/mo</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 px-3 py-2 rounded-xl">
                      <span>
                        {isHindi ? "ट्रायल के बाद एकमुश्त सेवा शुल्क (50%):" : "50% One-Time Agency Fee (Post 3-Day Trial):"}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-slate-100">
                        ₹{breakdown.agencyFee.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-[11px] text-emerald-800 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-200/70 dark:border-emerald-900/50">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      {isHindi
                        ? "₹999 रजिस्ट्रेशन + 3-दिन का लाइव ट्रायल + 90-दिन की मुफ्त रिप्लेसमेंट गारंटी।"
                        : "Includes ₹999 verification/trial activation, 3-day working trial & 90-day free replacement guarantee."}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {onOpenBooking && (
                      <button
                        type="button"
                        onClick={handleCallbackClick}
                        className="py-3 px-4 rounded-xl border border-primary/40 dark:border-emerald-500/40 text-primary dark:text-emerald-400 font-bold text-xs hover:bg-primary/5 dark:hover:bg-emerald-500/10 transition flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>{isHindi ? "कॉलबैक बुक करें" : "Request Callback"}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleBookWhatsApp}
                      className={`py-3 px-4 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        onOpenBooking ? "" : "sm:col-span-2"
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>{isHindi ? "व्हाट्सएप पर बुक करें" : "Book Combo on WhatsApp"}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
