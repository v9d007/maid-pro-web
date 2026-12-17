import type { Metadata } from "next";
import { PrivacyPolicyClient } from "./PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Maid Pro Solution 4 You",
  description:
    "DPDP Act 2023 and Google Ads compliant Privacy Policy for Maid Pro Solution 4 You. Learn how we safeguard client phone numbers, booking details, and website analytics.",
  alternates: {
    canonical: "https://maidprosolution4you.in/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Maid Pro Solution 4 You",
    description:
      "Learn how Maid Pro Solution 4 You collects, uses, and protects your booking details and phone number.",
    url: "https://maidprosolution4you.in/privacy-policy",
    siteName: "Maid Pro Solution 4 You",
    locale: "en_IN",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
