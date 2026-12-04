"use client";

import React from "react";
import { Sparkles, Star, ShieldCheck, Clock, HeartHandshake, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CityInfo } from "@/data/citiesData";

export interface AboutSectionProps {
  city?: CityInfo;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ city }) => {
  const { language } = useLanguage();

  const principles = [
    {
      num: "01",
      icon: Clock,
      iconColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-700/60",
      cardGradient: "bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/60 dark:from-emerald-950/40 dark:via-[#111c24] dark:to-teal-950/30 border-emerald-200/80 dark:border-emerald-800/60 shadow-emerald-900/5",
      title: language === "hi" ? "त्वरित मुफ्त रिप्लेसमेंट" : "Free Instant Replacement",
      desc:
        language === "hi"
          ? "यदि सहायक अनुपस्थित या अस्वस्थ हो, तो 24 घंटे में दूसरा सत्यापित सहायक।"
          : "Backup replacement helper matched within 24 hours if helper takes leave.",
      badge: language === "hi" ? "24h गारंटी" : "24h Guarantee",
      badgeColor: "text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/40 border-emerald-200 dark:border-emerald-800/60",
      position: "sm:-rotate-2 sm:translate-x-2 sm:translate-y-0",
    },
    {
      num: "02",
      icon: ShieldCheck,
      iconColor: "text-amber-600 dark:text-amber-400 bg-amber-100/80 dark:bg-amber-500/20 border-amber-200 dark:border-amber-700/60",
      cardGradient: "bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 dark:from-amber-950/40 dark:via-[#111c24] dark:to-orange-950/30 border-amber-200/80 dark:border-amber-800/60 shadow-amber-900/5",
      title: language === "hi" ? "संतुष्टि पर सुरक्षित भुगतान" : "Post-Service Payment",
      desc:
        language === "hi"
          ? "पहले काम की गुणवत्ता देखें, पूर्ण संतुष्टि के बाद ही भुगतान करें।"
          : "Inspect the work first. Pay securely only after 100% satisfaction.",
      badge: language === "hi" ? "जीरो रिस्क" : "Zero Risk",
      badgeColor: "text-amber-700 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-900/40 border-amber-200 dark:border-amber-800/60",
      position: "sm:rotate-2 sm:translate-y-4 sm:ml-auto sm:-translate-x-2",
    },
    {
      num: "03",
      icon: HeartHandshake,
      iconColor: "text-rose-600 dark:text-rose-400 bg-rose-100/80 dark:bg-rose-500/20 border-rose-200 dark:border-rose-700/60",
      cardGradient: "bg-gradient-to-br from-rose-50/90 via-white to-pink-50/60 dark:from-rose-950/40 dark:via-[#111c24] dark:to-pink-950/30 border-rose-200/80 dark:border-rose-800/60 shadow-rose-900/5",
      title: language === "hi" ? "उचित वेतन व शून्य कमीशन" : "Fair Wages & Dignity",
      desc:
        language === "hi"
          ? "सहायकों को बिना किसी दलाली के 100% पारदर्शी व समय पर वेतन।"
          : "Zero broker cuts. Domestic workers receive full on-time living wages.",
      badge: language === "hi" ? "पारदर्शिता" : "Fair Pay",
      badgeColor: "text-rose-700 dark:text-rose-300 bg-rose-100/80 dark:bg-rose-900/40 border-rose-200 dark:border-rose-800/60",
      position: "sm:-rotate-1 sm:-translate-y-2 sm:ml-8 sm:translate-x-4",
    },
  ];

  const operationalStandards = [
    {
      title: language === "hi" ? "3-चरणीय पृष्ठभूमि सत्यापन" : "Triple Background Check",
      desc:
        language === "hi"
          ? "आधार प्रमाणीकरण, स्थायी पते की भौतिक जांच और स्थानीय पुलिस रिकॉर्ड क्लीयरेंस।"
          : "UIDAI Aadhaar authentication, permanent address check & police vetting.",
    },
    {
      title: language === "hi" ? "स्वच्छता व शिष्टाचार" : "Hygiene & Etiquette",
      desc:
        language === "hi"
          ? "आधुनिक सफाई मानकों, रसोई स्वच्छता, समय की पाबंदी और विनम्र व्यवहार का व्यावहारिक प्रशिक्षण।"
          : "Practical training in modern sanitization, food hygiene, punctuality, and polite etiquette.",
    },
    {
      title: language === "hi" ? "समर्पित ऑन-ग्राउंड सहायता" : "Dedicated Local Operations",
      desc:
        language === "hi"
          ? "हमारे सभी 10+ सेवा शहरों में स्थानीय टीम सप्ताह के सातों दिन आपकी सुविधा व बैकअप के लिए तत्पर है।"
          : "Dedicated on-ground operations across all 10+ cities available 7 days a week for immediate coordination.",
    },
  ];

  const cityLabelEn = city ? `in ${city.name} & across India` : "across India";
  const cityLabelHi = city ? `${city.hiName} व देशभर के` : "भारतीय";

  return (
    <section id="about" className="py-16 sm:py-24 bg-transparent transition-colors duration-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================================= */}
        {/* MAIN SPLIT LAYOUT: Text & Standards on Left, Staggered Square Cards Right */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
          
          {/* ----------------------------------------------------------------------- */}
          {/* LEFT SIDE: Story, Mission, Proof Stats & Operational Standards (7 cols) */}
          {/* ----------------------------------------------------------------------- */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Header & Badges */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 dark:bg-emerald-500/10 text-primary dark:text-emerald-400 text-xs font-bold uppercase tracking-wider border border-primary/15 dark:border-emerald-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === "hi" ? "हमारे बारे में" : "About MaidPro"}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-50 font-heading tracking-tight leading-[1.2]">
                {language === "hi" ? (
                  <>
                    {cityLabelHi} परिवारों के लिए एक{" "}
                    <span className="text-primary dark:text-emerald-400">
                      सुरक्षित, सत्यापित और संगठित
                    </span>{" "}
                    घरेलू सेवा।
                  </>
                ) : (
                  <>
                    Making domestic home care {cityLabelEn}{" "}
                    <span className="text-primary dark:text-emerald-400">
                      safe, verified, and dependable.
                    </span>
                  </>
                )}
              </h2>

              <div className="space-y-3 text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
                <p>
                  {language === "hi"
                    ? "MaidPro की स्थापना घरेलू सहायता व हाउसकीपिंग क्षेत्र में सुरक्षा, पारदर्शिता और पेशेवर विश्वसनीयता लाने के उद्देश्य से की गई थी। पारंपरिक रूप से घरेलू सहायकों की नियुक्ति केवल मौखिक सिफारिशों पर निर्भर थी — जिसमें न तो कोई पुलिस सत्यापन होता था और न सुरक्षा की कोई गारंटी।"
                    : "MaidPro was founded to bring professional security, transparency, and structure to India's domestic service and housekeeping sector. Traditionally, hiring home help meant relying on unverified word-of-mouth references with zero background vetting and unpredictable attendance."}
                </p>

                <p>
                  {language === "hi"
                    ? "हमने इस असंगठित व्यवस्था को एक आधुनिक, भरोसेमंद मंच में बदलकर परिवारों को प्रशिक्षित, 100% पुलिस-सत्यापित सहायक उपलब्ध कराए हैं — बिना किसी अग्रिम कमीशन के। दिल्ली एनसीआर (गाजियाबाद, नोएडा, दिल्ली), आगरा, कल्याण मुंबई, जयपुर, इंदौर और ग्वालियर सहित 10+ प्रमुख शहरों में हम निष्पक्ष वेतन और 24 घंटे में मुफ्त रिप्लेसमेंट गारंटी प्रदान करते हैं।"
                    : "We transformed this informal ecosystem into an organized pan-India platform where families receive thoroughly vetted, etiquette-trained helpers with zero advance fee before trial. Operating across 10+ key hubs including Delhi NCR (Ghaziabad, Noida, Delhi), Agra, Kalyan Mumbai, Jaipur, Indore, and Gwalior, we ensure fair living wages for staff and guaranteed backup replacements for households."}
                </p>
              </div>
            </div>

            {/* Proof Numbers Strip */}
            <div className="py-5 border-y border-slate-200/80 dark:border-slate-800 grid grid-cols-3 gap-4 text-center sm:text-left">
              <div className="space-y-0.5">
                <div className="text-2xl sm:text-3xl font-extrabold text-primary dark:text-emerald-400 font-heading tracking-tight">
                  500+
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 font-heading">
                  {language === "hi" ? "सत्यापित स्टाफ" : "Police-Verified Staff"}
                </div>
                <p className="hidden sm:block text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                  {language === "hi" ? "आधार व पुलिस क्लियरेंस" : "Background checked"}
                </p>
              </div>

              <div className="space-y-0.5">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 font-heading tracking-tight">
                  2,500+
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 font-heading">
                  {language === "hi" ? "खुशहाल परिवार" : "Homes Served"}
                </div>
                <p className="hidden sm:block text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                  {language === "hi" ? "10+ प्रमुख शहरों में" : "Across 10+ cities"}
                </p>
              </div>

              <div className="space-y-0.5">
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 font-heading tracking-tight flex items-center justify-center sm:justify-start gap-1">
                  <span>4.8</span>
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 font-heading">
                  {language === "hi" ? "ग्राहक रेटिंग" : "Satisfaction Rating"}
                </div>
                <p className="hidden sm:block text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                  {language === "hi" ? "500+ समीक्षाएं" : "From 500+ reviews"}
                </p>
              </div>
            </div>

            {/* 3 Operating Standards Mini-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              {operationalStandards.map((std, sIdx) => (
                <div key={sIdx} className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100 font-heading">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary dark:text-emerald-400 shrink-0" />
                    <span>{std.title}</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 leading-relaxed pl-5">
                    {std.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* ----------------------------------------------------------------------- */}
          {/* RIGHT SIDE: 3 Compact Gradient Staggered Cards (5 cols) */}
          {/* ----------------------------------------------------------------------- */}
          <div className="lg:col-span-5 relative py-6 lg:py-8 lg:pl-4 xl:pl-6 flex flex-col gap-3.5 sm:gap-4 sm:block">
            
            {/* Ambient card cluster backdrop glow */}
            <div className="absolute inset-0 -m-6 sm:-m-8 bg-gradient-to-tr from-emerald-500/10 via-amber-500/5 to-rose-500/10 dark:from-emerald-500/5 dark:via-transparent dark:to-rose-500/5 rounded-3xl blur-2xl pointer-events-none -z-10" />

            {principles.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className={`relative w-full sm:w-56 md:w-60 rounded-2xl ${p.cardGradient} border p-4 shadow-sm hover:shadow-md hover:scale-[1.03] hover:z-20 transition-all duration-300 flex flex-col justify-between ${p.position}`}
                >
                  {/* Top Bar inside square card */}
                  <div className="flex items-center justify-between mb-2.5">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center border shadow-2xs ${p.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${p.badgeColor}`}>
                      {p.badge}
                    </span>
                  </div>

                  {/* Middle: Title & concise desc */}
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50 font-heading leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

