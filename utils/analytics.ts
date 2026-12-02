"use client";

export interface LeadPayload {
  name: string;
  phone: string;
  service: string;
  city?: string;
  locality?: string;
  homeSize?: string;
  shift?: string;
  notes?: string;
  source?: string;
}

export interface AnalyticsEvent {
  event: string;
  [key: string]: any;
}

// Global window type for gtag
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const GADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL;
const GADS_WHATSAPP_LABEL = process.env.NEXT_PUBLIC_GADS_WHATSAPP_LABEL;
const GADS_CALL_LABEL = process.env.NEXT_PUBLIC_GADS_CALL_LABEL;

const CALL_EVENTS = new Set([
  "mobile_bar_call_click",
  "city_page_call_click",
  "footer_phone_click",
]);

const WHATSAPP_EVENTS = new Set([
  "mobile_bar_whatsapp_click",
  "city_page_whatsapp_click",
  "floating_whatsapp_click",
  "footer_whatsapp_click",
  "service_whatsapp_book_click",
  "success_whatsapp_chat_click",
]);

function dispatchGtagEvent(eventName: string, params: Record<string, any> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer!.push(arguments);
    };
  }
  window.gtag("event", eventName, params);
}

function fireGoogleAdsConversion(label?: string) {
  if (!GOOGLE_ADS_ID || !label) return;
  dispatchGtagEvent("conversion", {
    send_to: `${GOOGLE_ADS_ID}/${label}`,
    value: 1.0,
    currency: "INR",
  });
}

/**
 * Log custom interaction events across Google Analytics, Google Ads (if configured),
 * and the internal logging endpoint.
 */
export function trackEvent(eventName: string, params: Record<string, any> = {}) {
  try {
    const payload = {
      event: eventName,
      ...params,
      timestamp: new Date().toISOString(),
      url: typeof window !== "undefined" ? window.location.href : "",
    };

    // 1. Google Analytics 4 (queued safely via dataLayer even before gtag.js finishes downloading)
    dispatchGtagEvent(eventName, params);

    // 2. Normalized GA4 Key Events + optional Google Ads Conversion Tags
    if (eventName === "lead_form_submitted") {
      dispatchGtagEvent("generate_lead", {
        currency: "INR",
        value: 1,
        ...params,
      });
      fireGoogleAdsConversion(GADS_LEAD_LABEL);
    } else if (CALL_EVENTS.has(eventName)) {
      dispatchGtagEvent("call_click", {
        source: eventName,
        ...params,
      });
      fireGoogleAdsConversion(GADS_CALL_LABEL);
    } else if (WHATSAPP_EVENTS.has(eventName)) {
      dispatchGtagEvent("whatsapp_click", {
        source: eventName,
        ...params,
      });
      fireGoogleAdsConversion(GADS_WHATSAPP_LABEL);
    }

    // 3. Dispatch to serverless tracking endpoint (fire-and-forget)
    if (typeof window !== "undefined" && typeof fetch === "function") {
      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {
        // Silently catch network errors so UI is never interrupted
      });
    }

    // 4. Dev log
    if (process.env.NODE_ENV === "development") {
      console.log(`[Track Event] ${eventName}:`, params);
    }
  } catch (err) {
    // Non-blocking
  }
}

/**
 * Submit lead enquiry to Google Sheets through Next.js serverless API
 */
export async function submitLeadToSheet(lead: LeadPayload): Promise<{ success: boolean; id?: string }> {
  try {
    const trimmedName = lead.name ? lead.name.trim() : "";
    const cleanPhone = lead.phone ? lead.phone.trim().replace(/\D/g, "") : "";

    // Strictly skip submission if name or phone is empty
    if (!trimmedName || trimmedName.length < 2 || !cleanPhone || cleanPhone.length < 10) {
      return { success: false };
    }

    // Track conversion event
    trackEvent("lead_form_submitted", {
      service: lead.service,
      city: lead.city || "Agra",
      locality: lead.locality || "Agra",
    });

    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...lead,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    });

    if (res.ok) {
      const data = await res.json();
      return { success: true, id: data.id };
    }
    return { success: false };
  } catch (error) {
    console.error("Failed to capture lead to Google Sheet:", error);
    return { success: false };
  }
}
