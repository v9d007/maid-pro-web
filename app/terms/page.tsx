import type { Metadata } from "next";
import { TermsClient } from "./TermsClient";
import { SITE_URL } from "@/utils/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Maid Pro Solution 4 You",
  description:
    "Service and website Terms & Conditions for Maid Pro Solution 4 You covering bookings, verification, trial period, replacement policy, and Agra jurisdiction.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: "Terms & Conditions | Maid Pro Solution 4 You",
    description:
      "Service terms for booking housemaids, cooks, babysitters, caregivers & deep cleaning with Maid Pro Solution 4 You.",
    url: `${SITE_URL}/terms`,
    siteName: "Maid Pro Solution 4 You",
    locale: "en_IN",
    type: "website",
  },
};

export default function TermsPage() {
  return <TermsClient />;
}
