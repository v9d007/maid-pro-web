"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, MapPin, Clock, ShieldCheck, BadgeCheck } from "lucide-react";
import { FORMATTED_PHONE, BUSINESS_ADDRESS, getDirectWhatsAppChatLink } from "@/utils/whatsapp";
import { ALL_CITIES, CityInfo } from "@/data/citiesData";
import { BrandLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/utils/analytics";

interface FooterProps {
  city?: CityInfo;
}

export const Footer: React.FC<FooterProps> = ({ city }) => {
  const { language, t } = useLanguage();
  const displayAddress = city && city.slug !== "agra" ? city.address : BUSINESS_ADDRESS;

  return (
    <>
      <footer id="contact" className="w-full bg-[#f4f8f7] dark:bg-[#0c161d] border-t border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs pt-12 sm:pt-16 pb-20 sm:pb-12 transition-colors duration-200 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-4 sm:gap-x-8 gap-y-7 sm:gap-y-10 pb-8 sm:pb-10 border-b border-slate-200/70 dark:border-slate-800">
            
            {/* Col 1: Brand (Spans full width on mobile, 4 cols on desktop) */}
            <div className="col-span-2 lg:col-span-4 space-y-3">
              <BrandLogo />

              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed max-w-sm">
                {language === "hi"
                  ? "दिल्ली एनसीआर (गाजियाबाद, नोएडा, दिल्ली), आगरा, कल्याण मुंबई, जयपुर, इंदौर व 10+ शहरों में 100% पुलिस-सत्यापित मेड, कुक और डीप क्लीनिंग सेवाएं।"
                  : "India's trusted platform for verified domestic helpers, cooks, and professional cleaning across Delhi NCR (Ghaziabad, Noida, Delhi), Agra, Kalyan Mumbai, Jaipur, Indore, and nearby cities."}
              </p>

              <div className="flex flex-col gap-2 pt-0.5">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 flex-shrink-0" />
                  <span>{language === "hi" ? "100% पुलिस-सत्यापित व प्रशिक्षित स्टाफ" : "100% Police-Verified & Trained Staff"}</span>
                </div>

                <div className="inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-300 text-[11px] font-bold">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 flex-shrink-0" />
                  <span>{language === "hi" ? "MSME पंजीकृत (भारत सरकार)" : "MSME Registered (Govt. of India)"}</span>
                </div>
              </div>
            </div>

            {/* Col 2: Services (1 col on mobile, 3 cols on desktop) */}
            <div className="col-span-1 lg:col-span-3 space-y-2.5">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-slate-100 font-heading">
                {t.footer.services}
              </h4>
              <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs text-slate-700 dark:text-slate-300">
                <li><Link href={city?.slug === "indore" ? "/services/deep-cleaning-indore" : "/services/deep-cleaning-agra"} className="hover:text-primary dark:hover:text-emerald-300 transition">{language === "hi" ? "डीप हाउस क्लीनिंग" : "Deep House Cleaning"}</Link></li>
                <li><Link href={city?.slug === "indore" ? "/services/house-maid-in-indore" : "/services/house-maid-in-agra"} className="hover:text-primary dark:hover:text-emerald-300 transition">{language === "hi" ? "घरेलू मेड व कुक सेवा" : "House Maid & Home Cooking"}</Link></li>
                <li><Link href="/services/hotel-restaurant-cook-agra" className="hover:text-primary dark:hover:text-emerald-300 transition">{language === "hi" ? "होटल व रेस्टोरेंट कुक (नॉर्थ/साउथ)" : "Hotel & Restaurant Cook (North/South)"}</Link></li>
                <li><Link href={city?.slug === "indore" ? "/services/cook-in-indore" : "/services/cook-in-agra"} className="hover:text-primary dark:hover:text-emerald-300 transition">{language === "hi" ? "घरेलू रसोइया व कुक" : "Home Cook & Kitchen"}</Link></li>
                <li><Link href="/services/move-in-cleaning-agra" className="hover:text-primary dark:hover:text-emerald-300 transition">{language === "hi" ? "शिफ्टिंग / मूव-इन क्लीनिंग" : "Move-in / Move-out Cleaning"}</Link></li>
                <li><Link href={city?.slug === "indore" ? "/services/babysitter-in-indore" : "/services/babysitter-in-agra"} className="hover:text-primary dark:hover:text-emerald-300 transition">{language === "hi" ? "बेबीसिटर व नानी केयर" : "Babysitter & Nanny Care"}</Link></li>
                <li><Link href="/services/elderly-care-in-agra" className="hover:text-primary dark:hover:text-emerald-300 transition">{language === "hi" ? "बुजुर्ग व पेशेंट केयर" : "Elderly & Patient Care"}</Link></li>
              </ul>
            </div>

            {/* Col 3: Operational Cities (1 col on mobile, 2 cols on desktop) */}
            <div className="col-span-1 lg:col-span-2 space-y-2.5">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-slate-100 font-heading">
                {language === "hi" ? "कार्यरत शहर" : "Our Cities"}
              </h4>
              <ul className="space-y-1 sm:space-y-1.5 text-[11px]">
                {ALL_CITIES.map((city) => (
                  <li key={city.slug}>
                    <Link
                      href={`/${city.slug}`}
                      className="hover:text-primary dark:hover:text-emerald-300 transition flex items-center gap-1.5 text-slate-700 dark:text-slate-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 flex-shrink-0" />
                      <span>{language === "hi" ? city.hiName : city.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact & Office Hub (Spans full width on mobile, 3 cols on desktop) */}
            <div className="col-span-2 lg:col-span-3 space-y-2.5">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-slate-100 font-heading">
                {t.footer.contact}
              </h4>
              
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-primary dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="leading-snug block text-slate-700 dark:text-slate-300">
                      {displayAddress}
                    </span>
                    {(!city || city.slug === "agra") ? (
                      <a
                        href="https://www.google.com/maps/place/?q=place_id:ChIJVc9fl4x3dDkRTMItenDGfAE"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-primary dark:text-emerald-400 font-bold block mt-0.5 underline hover:opacity-80 transition"
                      >
                        {language === "hi" ? "दिशा-निर्देश देखें →" : "Get Directions →"}
                      </a>
                    ) : (
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                        {language === "hi"
                          ? `${city.hiName} सेवा केंद्र • मुख्यालय: आगरा`
                          : `${city.name} Service Desk • HQ: Agra`}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-primary dark:text-emerald-400 flex-shrink-0" />
                  <a
                    href="tel:+919321034262"
                    onClick={() => trackEvent("footer_phone_click")}
                    className="hover:text-primary dark:hover:text-emerald-400 font-bold transition text-slate-900 dark:text-slate-100"
                  >
                    {FORMATTED_PHONE}
                  </a>
                </div>

                <div className="flex items-center gap-2.5 text-[11px] text-slate-700 dark:text-slate-300">
                  <Clock className="w-4 h-4 text-emerald-700 dark:text-emerald-400 flex-shrink-0" />
                  <span>{language === "hi" ? "24 घंटे खुला • सोमवार - रविवार" : "Open 24 Hours • Mon - Sun"}</span>
                </div>

                <div className="pt-1.5">
                  <a
                    href={getDirectWhatsAppChatLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("footer_whatsapp_click")}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-2xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{language === "hi" ? "व्हाट्सएप पर बात करें" : "WhatsApp Support"}</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Legal Links */}
          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-slate-600 dark:text-slate-400 text-[11px]">
            <div>
              © {new Date().getFullYear()} MaidPro. {t.footer.allRightsReserved}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/privacy-policy"
                className="font-semibold text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-emerald-400 transition underline-offset-2 hover:underline"
              >
                {language === "hi" ? "गोपनीयता नीति (Privacy Policy)" : "Privacy Policy"}
              </Link>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <Link
                href="/terms"
                className="font-semibold text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-emerald-400 transition underline-offset-2 hover:underline"
              >
                {language === "hi" ? "नियम एवं शर्तें (Terms)" : "Terms & Conditions"}
              </Link>
              <span className="hidden md:inline text-slate-300 dark:text-slate-700">•</span>
              <span className="hidden md:inline">{t.footer.serviceAreas}</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Persistent Floating WhatsApp Button with QR Popover */}
      <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 group flex flex-col items-end">
        {/* Desktop QR Code Hover Card */}
        <div className="hidden sm:flex flex-col items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 shadow-2xl mb-3 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 w-52 text-center">
          <div className="bg-slate-50 dark:bg-slate-800/80 p-2 rounded-xl border border-slate-200/80 dark:border-slate-700/80 mb-2 shadow-inner">
            <Image
              src="/brand/maidpro-whatsapp-qr.png"
              alt="Maid Pro WhatsApp Business QR Code"
              width={160}
              height={160}
              className="w-36 h-36 rounded-lg object-contain mx-auto"
            />
          </div>
          <div className="text-[11px] font-extrabold text-slate-900 dark:text-white leading-tight">
            Scan to Chat on WhatsApp
          </div>
          <div className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5">
            Instant booking &amp; 24/7 support
          </div>
        </div>

        <a
          aria-label="Chat with Maid Pro on WhatsApp"
          title="Chat with us on WhatsApp"
          href={getDirectWhatsAppChatLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("floating_whatsapp_click")}
          className="bg-[#25D366] hover:bg-[#20bd5a] text-white w-13 h-13 sm:w-14 sm:h-14 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center ring-4 ring-white/40 dark:ring-slate-900/50 cursor-pointer"
        >
          <svg className="w-6 h-6 sm:w-7 sm:h-7 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
      </div>
    </>
  );
};
