"use client";

import React from "react";
import { LegalPageLayout, LegalSection } from "@/components/LegalPageLayout";

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "data-fiduciary",
    title: "Data Fiduciary & Scope",
    hiTitle: "डेटा फ़िड्यूशियरी एवं दायरा",
    paragraphs: [
      "Maid Pro Solution 4 You ('MaidPro', 'we', 'our', or 'us') respects your privacy and is committed to protecting personal information collected through our website (https://maidprosolution4you.in), callback request forms, phone helpline (+91 93210 34262), and official WhatsApp Business channel.",
      "This Privacy Policy is published in accordance with India's Digital Personal Data Protection Act, 2023 (DPDP Act), the Information Technology Act, 2000, and applicable advertising transparency guidelines (including Google Ads policies).",
    ],
    hiParagraphs: [
      "Maid Pro Solution 4 You ('MaidPro', 'हम') आपकी निजता का सम्मान करता है और हमारी वेबसाइट (https://maidprosolution4you.in), कॉलबैक फॉर्म, हेल्पलाइन (+91 93210 34262) और आधिकारिक व्हाट्सएप बिजनेस चैनल के माध्यम से प्राप्त व्यक्तिगत जानकारी की सुरक्षा के लिए प्रतिबद्ध है।",
      "यह गोपनीयता नीति भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 (DPDP Act), सूचना प्रौद्योगिकी अधिनियम, 2000 और Google Ads पारदर्शिता मानकों के अनुरूप प्रकाशित की गई है।",
    ],
  },
  {
    id: "information-collected",
    title: "Personal Information We Collect",
    hiTitle: "हम कौन-सी व्यक्तिगत जानकारी एकत्र करते हैं",
    paragraphs: [
      "We collect only the information strictly required to arrange domestic staffing trials, housekeeping, or deep cleaning appointments in your area:",
    ],
    hiParagraphs: [
      "हम केवल वही जानकारी एकत्र करते हैं जो आपके क्षेत्र में घरेलू सहायक, कुक या डीप क्लीनिंग सेवा की व्यवस्था करने के लिए आवश्यक होती है:",
    ],
    bullets: [
      "Contact & Lead Details: Full name, 10-digit mobile/WhatsApp number, city, locality/area, and home size or shift requirements submitted through our callback form.",
      "Service & Agreement Communications: Requirement preferences, trial feedback, and verification/service agreement details shared voluntarily via WhatsApp, phone, or email (maidprosolution@gmail.com).",
      "Browser Preferences & Usage Analytics: Theme, language, and city preferences stored locally in your browser (localStorage), along with anonymized interaction metrics collected via Google Analytics 4 (GA4), Google Ads conversion tags, and Microsoft Clarity to improve site reliability.",
    ],
    hiBullets: [
      "संपर्क एवं बुकिंग विवरण: कॉलबैक फॉर्म में दर्ज आपका पूरा नाम, 10-अंकीय मोबाइल/व्हाट्सएप नंबर, शहर, इलाका (लोकैलिटी), घर का आकार और आवश्यक सेवा/शिफ्ट का विवरण।",
      "सेवा व संचार विवरण: व्हाट्सएप, फोन या ईमेल (maidprosolution@gmail.com) के माध्यम से साझा की गई कार्य संबंधी आवश्यकताएं और ट्रायल/एग्रीमेंट जानकारी।",
      "ब्राउज़र प्राथमिकताएं व एनालिटिक्स: आपकी भाषा, थीम और शहर की पसंद (localStorage में सुरक्षित) तथा वेबसाइट सुधार हेतु Google Analytics 4, Google Ads कन्वर्जन टैग और Microsoft Clarity के माध्यम से एकत्रित अनाम उपयोग डेटा।",
    ],
  },
  {
    id: "purpose-and-use",
    title: "How We Use Your Phone Number & Data",
    hiTitle: "आपके फोन नंबर व डेटा का उपयोग",
    paragraphs: [
      "When you submit an enquiry or click to call/WhatsApp us, you consent to MaidPro contacting you regarding your requested service. Your data is used strictly for:",
    ],
    hiParagraphs: [
      "जब आप कोई पूछताछ सबमिट करते हैं या कॉल/व्हाट्सएप करते हैं, तो आप MaidPro को आपकी अनुरोधित सेवा के संबंध में संपर्क करने की सहमति देते हैं। आपके डेटा का उपयोग केवल निम्नलिखित उद्देश्यों के लिए होता है:",
    ],
    bullets: [
      "Calling or messaging you on WhatsApp to confirm availability, pricing slabs, and helper profiles in your city/locality.",
      "Coordinating on-ground trials, deep cleaning team dispatch, and 24–48 hour backup replacement support.",
      "Preparing formal Service & Placement Agreements and maintaining KYC/verification records as required by Indian law.",
      "Measuring advertising campaign performance without exposing your personal phone number to external advertisers.",
    ],
    hiBullets: [
      "आपके शहर/इलाके में उपलब्धता, शुल्क और सहायक प्रोफाइल की जानकारी देने हेतु कॉल या व्हाट्सएप करने के लिए।",
      "ट्रायल, डीप क्लीनिंग टीम भेजने और बैकअप रिप्लेसमेंट सहायता के समन्वय के लिए।",
      "सेवा अनुबंध (Service Agreement) तैयार करने और कानूनी सत्यापन रिकॉर्ड बनाए रखने के लिए।",
      "विज्ञापन अभियान की प्रभावशीलता मापने के लिए — बिना आपका फोन नंबर किसी बाहरी विज्ञापनदाता को बेचे।",
    ],
  },
  {
    id: "no-data-selling",
    title: "Strict No-Selling Policy & Data Sharing",
    hiTitle: "डेटा न बेचने की नीति एवं साझाकरण",
    paragraphs: [
      "MaidPro NEVER sells, rents, or trades client phone numbers, residential addresses, or personal contact lists to third-party telemarketers, lead brokers, or unrelated businesses.",
      "Access to your booking enquiry is limited to authorized MaidPro city coordinators and operational staff solely to fulfill your service request. Operational booking logs are maintained via secure cloud workspace tools (Google Workspace / Google Sheets) with restricted access controls. Information may be disclosed to law enforcement authorities only if required under applicable Indian law.",
    ],
    hiParagraphs: [
      "MaidPro कभी भी ग्राहकों के फोन नंबर, घर के पते या व्यक्तिगत संपर्क विवरण किसी भी थर्ड-पार्टी टेलीमार्केटर, लीड ब्रोकर या अन्य कंपनियों को बेचता या किराए पर नहीं देता।",
      "आपकी बुकिंग जानकारी केवल अधिकृत MaidPro संचालन टीम और आपके शहर के समन्वयक तक सीमित रहती है। यदि भारतीय कानून या पुलिस जांच के तहत वैधानिक रूप से आवश्यक हो, तभी संबंधित अधिकारियों के साथ आवश्यक जानकारी साझा की जा सकती है।",
    ],
  },
  {
    id: "cookies-google-ads",
    title: "Cookies, Analytics & Google Ads Disclosure",
    hiTitle: "कुकीज़, एनालिटिक्स एवं Google Ads प्रकटीकरण",
    paragraphs: [
      "Our website uses Google Analytics 4 (GA4), Google Ads conversion measurement tags, and Microsoft Clarity to understand page visits, button clicks (such as Call/WhatsApp taps), and overall service demand across cities.",
    ],
    hiParagraphs: [
      "हमारी वेबसाइट विभिन्न शहरों में उपयोगकर्ता अनुभव और कॉल/व्हाट्सएप व फॉर्म कन्वर्जन को समझने के लिए Google Analytics 4, Google Ads कन्वर्जन टैग और Microsoft Clarity का उपयोग करती है।",
    ],
    bullets: [
      "Third-party measurement tools may place cookies or read browser identifiers to measure ad conversions and prevent spam submissions.",
      "You can disable cookies at any time in your browser settings or manage ad personalization preferences directly through Google Ads Settings (adssettings.google.com).",
    ],
    hiBullets: [
      "थर्ड-पार्टी एनालिटिक्स टूल विज्ञापन कन्वर्जन मापने और स्पैम रोकने के लिए ब्राउज़र कुकीज़ का उपयोग कर सकते हैं।",
      "आप अपने ब्राउज़र सेटिंग्स से कुकीज़ को बंद कर सकते हैं या Google Ads Settings (adssettings.google.com) पर जाकर विज्ञापन प्राथमिकताएं नियंत्रित कर सकते हैं।",
    ],
  },
  {
    id: "retention-dpdp-rights",
    title: "Data Retention & Your Rights (DPDP Act, 2023)",
    hiTitle: "डेटा संग्रहण अवधि एवं आपके अधिकार (DPDP Act, 2023)",
    paragraphs: [
      "We retain booking inquiry details and agreement records only as long as necessary to provide active service support, replacement warranties, or satisfy legal and accounting obligations. Under India's DPDP Act, 2023, you have the right to:",
    ],
    hiParagraphs: [
      "हम आपकी पूछताछ और सेवा अनुबंध डेटा को केवल सक्रिय सेवा, रिप्लेसमेंट वारंटी और कानूनी आवश्यकताओं की पूर्ति तक ही सुरक्षित रखते हैं। DPDP अधिनियम, 2023 के तहत आपको निम्नलिखित अधिकार प्राप्त हैं:",
    ],
    bullets: [
      "Request a summary of personal data we hold about you and how it has been processed.",
      "Request correction or updating of inaccurate phone numbers, names, or address records.",
      "Withdraw consent for follow-up calls/WhatsApp messages or request permanent deletion (erasure) of your enquiry details by emailing maidprosolution@gmail.com or calling +91 93210 34262.",
    ],
    hiBullets: [
      "हमारे पास सुरक्षित आपके व्यक्तिगत डेटा का विवरण प्राप्त करने का अधिकार।",
      "गलत नाम, फोन नंबर या पते में सुधार/अपडेट कराने का अधिकार।",
      "भविष्य की कॉल/व्हाट्सएप फॉलो-अप की सहमति वापस लेने या अपने डेटा को स्थायी रूप से हटाने (Deletion) का अनुरोध करने का अधिकार — इसके लिए maidprosolution@gmail.com पर ईमेल करें या +91 93210 34262 पर कॉल करें।",
    ],
  },
];

export const PrivacyPolicyClient: React.FC = () => {
  return (
    <LegalPageLayout
      badge="DPDP Act 2023 & Google Ads Compliant"
      hiBadge="DPDP अधिनियम 2023 व Google Ads अनुरूप"
      title="Privacy Policy"
      hiTitle="गोपनीयता नीति (Privacy Policy)"
      subtitle="Transparent commitment on how Maid Pro Solution 4 You collects, protects, and uses client phone numbers, service addresses, and website analytics across India."
      hiSubtitle="Maid Pro Solution 4 You आपके फोन नंबर, पते और वेबसाइट एनालिटिक्स को कैसे एकत्र, सुरक्षित और उपयोग करता है — इसकी पूरी पारदर्शी जानकारी।"
      lastUpdated="Last Updated: December 2026 • HQ: Agra, Uttar Pradesh"
      hiLastUpdated="अंतिम अपडेट: दिसंबर 2026 • मुख्यालय: आगरा, उत्तर प्रदेश"
      sections={PRIVACY_SECTIONS}
      crossLinkHref="/terms"
      crossLinkLabel="Read Terms & Conditions"
      hiCrossLinkLabel="नियम एवं शर्तें पढ़ें"
    />
  );
};
