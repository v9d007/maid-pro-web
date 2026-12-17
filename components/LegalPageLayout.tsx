"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Calendar, PhoneCall, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { useLanguage } from "@/context/LanguageContext";
import { FORMATTED_PHONE } from "@/utils/whatsapp";

export interface LegalSection {
  id: string;
  title: string;
  hiTitle: string;
  paragraphs?: string[];
  hiParagraphs?: string[];
  bullets?: string[];
  hiBullets?: string[];
}

interface LegalPageLayoutProps {
  badge: string;
  hiBadge: string;
  title: string;
  hiTitle: string;
  subtitle: string;
  hiSubtitle: string;
  lastUpdated: string;
  hiLastUpdated: string;
  sections: LegalSection[];
  crossLinkHref: string;
  crossLinkLabel: string;
  hiCrossLinkLabel: string;
}

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  badge,
  hiBadge,
  title,
  hiTitle,
  subtitle,
  hiSubtitle,
  lastUpdated,
  hiLastUpdated,
  sections,
  crossLinkHref,
  crossLinkLabel,
  hiCrossLinkLabel,
}) => {
  const { language } = useLanguage();
  const isHindi = language === "hi";
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("House Maid Service (Hourly & Monthly)");

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  return (
    <main className="flex-1 flex flex-col min-h-screen bg-slate-50/40 dark:bg-[#0b1318]">
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Header Banner */}
      <section className="w-full bg-gradient-to-b from-[#eaf4f2] via-[#f4f9f8]/80 to-white dark:from-[#0e1d24] dark:via-[#0c171d]/80 dark:to-[#0b1318] border-b border-slate-200/70 dark:border-slate-800 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-emerald-400 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isHindi ? "मुख्य पृष्ठ पर वापस जाएं" : "Back to Home"}</span>
          </Link>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 dark:bg-emerald-500/15 border border-primary/20 dark:border-emerald-500/30 text-primary dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider ml-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isHindi ? hiBadge : badge}</span>
          </div>

          <h1 className="font-heading font-black text-2xl sm:text-4xl text-slate-900 dark:text-slate-50 tracking-tight">
            {isHindi ? hiTitle : title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {isHindi ? hiSubtitle : subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-primary dark:text-emerald-400" />
              <span>{isHindi ? hiLastUpdated : lastUpdated}</span>
            </span>
            <span>•</span>
            <Link
              href={crossLinkHref}
              className="text-primary dark:text-emerald-400 font-bold hover:underline"
            >
              {isHindi ? hiCrossLinkLabel : crossLinkLabel} →
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14 flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {sections.map((section, idx) => {
            const sectionTitle = isHindi ? section.hiTitle : section.title;
            const paragraphs = isHindi && section.hiParagraphs ? section.hiParagraphs : section.paragraphs;
            const bullets = isHindi && section.hiBullets ? section.hiBullets : section.bullets;

            return (
              <article
                key={section.id}
                id={section.id}
                className="bg-white dark:bg-[#111c24] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-2xs space-y-3"
              >
                <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 flex items-baseline gap-2">
                  <span className="text-primary dark:text-emerald-400 font-black">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                  <span>{sectionTitle}</span>
                </h2>

                {paragraphs && paragraphs.length > 0 && (
                  <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                )}

                {bullets && bullets.length > 0 && (
                  <ul className="space-y-2 pt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5 marker:text-primary dark:marker:text-emerald-400">
                    {bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}

          {/* Grievance & Contact Card */}
          <div className="bg-primary/5 dark:bg-emerald-500/10 rounded-2xl border border-primary/20 dark:border-emerald-500/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                {isHindi ? "संपर्क एवं शिकायत निवारण (Contact & Grievance Desk)" : "Contact & Grievance Redressal Desk"}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isHindi
                  ? "डेटा हटाने, सुधार या किसी सेवा संबंधी प्रश्न के लिए हमसे संपर्क करें।"
                  : "Reach out for data access/deletion requests, consent withdrawal, or agreement queries."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="mailto:maidprosolution@gmail.com"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-primary transition"
              >
                <Mail className="w-3.5 h-3.5 text-primary dark:text-emerald-400" />
                <span>maidprosolution@gmail.com</span>
              </a>
              <a
                href="tel:+919321034262"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-primary hover:bg-primary-container dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{FORMATTED_PHONE}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialService={selectedService}
      />
    </main>
  );
};
