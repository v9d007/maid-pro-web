"use client";

import React from "react";
import { LegalPageLayout, LegalSection } from "@/components/LegalPageLayout";

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "nature-of-engagement",
    title: "Nature of Services & Engagement",
    hiTitle: "सेवाओं की प्रकृति एवं अनुबंध",
    paragraphs: [
      "Maid Pro Solution 4 You ('MaidPro') provides (a) domestic staffing placement facilitation for monthly housemaids, cooks, babysitters, nannies, japa maids, and elderly caregivers, and (b) on-demand hourly domestic help and machine deep cleaning services across operational cities in India.",
      "For monthly domestic helper placements, MaidPro acts exclusively as a placement facilitator / intermediary platform to screen, verify, and introduce candidates. The Client is the sole direct employer of the placed domestic worker, governed by the signed Service & Placement Agreement and the Indian Contract Act, 1872.",
    ],
    hiParagraphs: [
      "Maid Pro Solution 4 You ('MaidPro') भारत के कार्यरत शहरों में (क) मासिक घरेलू मेड, कुक, नानी, जापा मेड और बुजुर्ग केयरटेकर के लिए प्लेसमेंट सुविधा और (ख) ऑन-डिमांड घंटे आधारित सहायता तथा डीप क्लीनिंग सेवाएं प्रदान करता है।",
      "मासिक घरेलू सहायक प्लेसमेंट के लिए MaidPro केवल एक मध्यस्थ/प्लेसमेंट मंच के रूप में कार्य करता है। नियुक्त सहायक के प्रत्यक्ष नियोक्ता (Employer) स्वयं ग्राहक होते हैं और संबंधित सेवा अनुबंध भारतीय संविदा अधिनियम, 1872 के अधीन होता है।",
    ],
  },
  {
    id: "pricing-payments",
    title: "Pricing, Trial Period & Payment Terms",
    hiTitle: "शुल्क, ट्रायल अवधि एवं भुगतान नियम",
    bullets: [
      "No Advance Inquiry Fee: Submitting a booking callback request on our website is completely free with zero upfront broker fee to shortlist candidates.",
      "On-Demand Hourly & Deep Cleaning: Hourly bookings require a minimum 2-hour slot at straight published rates; Deep Cleaning / Move-In Cleaning packages are billed at fixed package quotes upon work completion.",
      "Monthly Placements: Monthly salary is settled directly between the Client and the domestic helper on the agreed monthly date (1st–7th). Applicable one-time registration or placement service charges under a signed Service Agreement are payable strictly as agreed upon trial confirmation and are non-refundable once placement is accepted, subject to replacement warranty coverage.",
      "Overtime & Rest Days: Standard monthly shifts require agreed rest days/holidays and dignified meal/water access for full-day/live-in staff.",
    ],
    hiBullets: [
      "कोई अग्रिम पूछताछ शुल्क नहीं: वेबसाइट पर कॉलबैक फॉर्म भरना पूरी तरह नि:शुल्क है।",
      "ऑन-डिमांड घंटे व डीप क्लीनिंग: घंटे आधारित बुकिंग में न्यूनतम 2 घंटे अनिवार्य हैं; डीप क्लीनिंग पैकेज काम पूरा होने पर तय दर से देय होते हैं।",
      "मासिक प्लेसमेंट: मासिक वेतन ग्राहक द्वारा सीधे सहायक को हर महीने तय तारीख (1 से 7 तारीख) पर दिया जाता है। सेवा अनुबंध के अंतर्गत पंजीकरण/प्लेसमेंट सेवा शुल्क ट्रायल संतुष्टि के बाद देय होते हैं और भुगतान के बाद रिफंड के बजाय रिप्लेसमेंट गारंटी लागू होती है।",
      "अतिरिक्त कार्य व अवकाश: मासिक सहायकों को आपसी सहमति से मासिक अवकाश व फुल-डे/लाइव-इन शिफ्ट में स्वच्छ भोजन एवं पेयजल उपलब्ध कराना अनिवार्य है।",
    ],
  },
  {
    id: "verification-safety",
    title: "Background Verification & Safekeeping of Valuables",
    hiTitle: "सत्यापन एवं कीमती सामान की सुरक्षा",
    bullets: [
      "Preliminary KYC Checks: MaidPro performs preliminary Aadhaar / government ID verification and local reference screening in good faith prior to introducing candidates.",
      "Police Verification Assistance: Formal online police verification is facilitated through local police portals (typically 21–45 days depending on jurisdictional processing).",
      "Duty of Safekeeping & Non-Liability: Clients are strictly advised to lock cash, gold, jewelry, electronics, and confidential documents in secure safes/wardrobes at all times. MaidPro acts in good faith as a facilitator and bears no financial, civil, or criminal liability for any personal conduct, dispute, loss, or alleged theft at Client premises, though MaidPro cooperates fully with law enforcement by sharing available KYC records.",
    ],
    hiBullets: [
      "प्रारंभिक केवाईसी जांच: MaidPro किसी भी सहायक को भेजने से पहले आधार कार्ड/सरकारी पहचान पत्र और स्थानीय संपर्क की जांच करता है।",
      "पुलिस वेरिफिकेशन सहायता: स्थानीय पुलिस पोर्टल के माध्यम से औपचारिक पुलिस सत्यापन प्रक्रिया में सहायता प्रदान की जाती है (अवधि लगभग 21–45 दिन)।",
      "सुरक्षा दायित्व: ग्राहकों से अनुरोध है कि नकदी, आभूषण, कीमती घड़ियां व महत्वपूर्ण दस्तावेज सदैव ताले/तिजोरी में सुरक्षित रखें। किसी भी संभावित चोरी या व्यक्तिगत विवाद की स्थिति में MaidPro वित्तीय रूप से उत्तरदायी नहीं होगा, लेकिन पुलिस जांच में सभी केवाईसी रिकॉर्ड उपलब्ध कराकर पूर्ण सहयोग करेगा।",
    ],
  },
  {
    id: "replacement-warranty",
    title: "Replacement Policy & Warranty Conditions",
    hiTitle: "रिप्लेसमेंट नीति एवं वारंटी शर्तें",
    bullets: [
      "Backup Support: Under active 3-month placement agreements, MaidPro provides free backup replacement support as specified in the agreement (after settlement of any earned prorated wages due to the outgoing helper).",
      "Forfeiture Conditions: Replacement support stands voided without refund in cases of verbal/physical abuse, withholding of salary, forced duties outside the agreed work scope, or unnotified relocation of a helper to another city.",
      "Equipment & Supplies: For routine maid/cook bookings, Clients provide mops, brooms, detergents, and cooking ingredients. For professional Machine Deep Cleaning, MaidPro brings industrial machines and eco-friendly chemicals.",
    ],
    hiBullets: [
      "बैकअप सहायता: सक्रिय 3-माह अनुबंध के तहत नि:शुल्क रिप्लेसमेंट सुविधा लागू होती है (बशर्ते पिछले सहायक का बकाया वेतन पूरा चुका दिया गया हो)।",
      "वारंटी समाप्ति की शर्तें: सहायक के साथ दुर्व्यवहार, वेतन रोकने, तय कार्यक्षेत्र से बाहर अनुचित काम कराने या बिना सूचना दूसरे शहर ले जाने पर रिप्लेसमेंट वारंटी स्वतः समाप्त हो जाती है।",
      "सामग्री व उपकरण: दैनिक मेड/कुक के लिए झाड़ू, पोछा, बर्तन साबुन व राशन ग्राहक द्वारा उपलब्ध कराया जाता है; डीप क्लीनिंग में मशीनें व केमिकल MaidPro टीम लाती है।",
    ],
  },
  {
    id: "non-circumvention",
    title: "Non-Circumvention & Confidentiality",
    hiTitle: "गोपनीयता एवं प्रत्यक्ष नियुक्ति प्रतिबंध",
    paragraphs: [
      "Candidate profiles, contact details, and verification records introduced by MaidPro are proprietary. Clients agree not to bypass MaidPro by privately hiring, employing, or referring an introduced candidate to third parties without authorization within 12 months of introduction.",
    ],
    hiParagraphs: [
      "MaidPro द्वारा साझा किए गए सहायक प्रोफाइल और संपर्क विवरण गोपनीय हैं। ग्राहक परिचय की तिथि से 12 महीनों के भीतर बिना अनुमति किसी सहायक को निजी रूप से सीधे नियुक्त न करने या किसी तीसरे पक्ष को अवैध रूप से रेफर न करने के लिए सहमत होते हैं।",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law & Jurisdiction",
    hiTitle: "लागू कानून एवं न्यायिक क्षेत्राधिकार",
    paragraphs: [
      "These Terms & Conditions are governed by the laws of India. Any dispute arising out of website usage, deep cleaning bookings, or placement agreements shall first be resolved amicably through mutual discussion, failing which disputes shall be subject to arbitration under the Arbitration and Conciliation Act, 1996, with exclusive jurisdiction vested in the competent courts of Agra, Uttar Pradesh, India.",
    ],
    hiParagraphs: [
      "ये नियम एवं शर्तें भारत के कानूनों द्वारा शासित हैं। किसी भी विवाद का समाधान पहले आपसी बातचीत से किया जाएगा; समाधान न होने पर मध्यस्थता एवं सुलह अधिनियम, 1996 के अंतर्गत कार्यवाही होगी और सभी कानूनी मामलों का विशेष क्षेत्राधिकार केवल आगरा, उत्तर प्रदेश के न्यायालयों में होगा।",
    ],
  },
];

export const TermsClient: React.FC = () => {
  return (
    <LegalPageLayout
      badge="Service & Website Terms"
      hiBadge="सेवा एवं वेबसाइट नियम"
      title="Terms & Conditions"
      hiTitle="नियम एवं शर्तें (Terms & Conditions)"
      subtitle="Clear service terms covering bookings, hourly & monthly domestic help placements, background verification, replacement warranty, and client responsibilities."
      hiSubtitle="बुकिंग, घंटे व मासिक घरेलू सहायता, सत्यापन, रिप्लेसमेंट वारंटी और ग्राहक जिम्मेदारियों से जुड़े स्पष्ट नियम व शर्तें।"
      lastUpdated="Last Updated: December 2026 • Governed by Indian Law (Agra Jurisdiction)"
      hiLastUpdated="अंतिम अपडेट: दिसंबर 2026 • भारतीय कानून (आगरा क्षेत्राधिकार)"
      sections={TERMS_SECTIONS}
      crossLinkHref="/privacy-policy"
      crossLinkLabel="Read Privacy Policy"
      hiCrossLinkLabel="गोपनीयता नीति पढ़ें"
    />
  );
};
