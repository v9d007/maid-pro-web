export interface ServicePageInfo {
  slug: string;
  serviceId: string;
  cityName?: string;
  title: string;
  hiTitle: string;
  tagline: string;
  hiTagline: string;
  heroHeadline: string;
  heroSubhead: string;
  metaTitle: string;
  metaDesc: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICE_PAGES_DATA: Record<string, ServicePageInfo> = {
  "house-maid-in-agra": {
    slug: "house-maid-in-agra",
    serviceId: "house-maid-hourly",
    title: "House Maid & Home Cooking Service in Agra",
    hiTitle: "आगरा में घरेलू मेड व कुक सेवा",
    tagline: "100% Police-Verified Daily Housemaids & Home Cooks at Same Affordable Rates",
    hiTagline: "100% पुलिस-सत्यापित घरेलू मेड व कुक - झाड़ू-पोछा, बर्तन और ताजा खाना समान दरों पर",
    heroHeadline: "Trusted & Verified House Maid & Cooking Service in Agra",
    heroSubhead: "Hire experienced, police-verified daily domestic helpers for sweeping, mopping, dusting, utensil scrub, and fresh home cooking with zero advance payment and free instant replacement guarantee.",
    metaTitle: "House Maid & Cook in Agra | Verified Helpers at Same Rates - MaidPro",
    metaDesc: "Hire 100% police-verified housemaids & home cooks in Agra at the exact same transparent rates. Flexible 1-hr to 24-hr shifts, sweeping, mopping, cooking & instant free replacement.",
    faqs: [
      {
        question: "Are maid and cooking services provided at the same rates?",
        answer: "Yes! At MaidPro Agra, both house maid (sweeping/mopping/dishes) and home cooking (roti, sabzi, dal) are offered under the same transparent hourly and monthly salary slabs."
      },
      {
        question: "How are housemaids and cooks background verified in Agra?",
        answer: "Every maid and cook undergoes mandatory UIDAI Aadhaar verification, local address verification, and police verification before being assigned to any home."
      },
      {
        question: "What if the maid or cook takes leaves or is absent?",
        answer: "We offer an instant backup replacement within 24 hours at zero additional cost whenever your regular helper is unwell or unavailable."
      },
      {
        question: "What are the typical charges for housemaids & cooks in Agra?",
        answer: "Monthly salary slabs range transparently: 2 hours daily costs ₹5,000/month, 3 hours ₹6,000–₹7,000/month, 4 hours ₹7,000–₹8,000/month, 5–6 hours ₹8,000–₹10,000/month, 8–10 hours ₹11,000–₹14,000/month, and 24-hr live-in ₹22,000–₹25,000/month. Dedicated Home Cooks start at ₹2,000/month (1 meal, 1 person; +₹1,500 per extra person) and ₹3,000/month (2 meals, 1 person; +₹2,000 per extra adult)."
      }
    ]
  },
  "deep-cleaning-agra": {
    slug: "deep-cleaning-agra",
    serviceId: "deep-clean",
    title: "Deep House Cleaning in Agra",
    hiTitle: "आगरा में डीप हाउस क्लीनिंग सेवा",
    tagline: "Hospital-Grade Intensive Cleaning, Kitchen & Bathroom Descaling",
    hiTagline: "अस्पताल-ग्रेड गहन सफाई, किचन व बाथरूम डीप सैनिटाइजेशन",
    heroHeadline: "Professional Deep House Cleaning in Agra",
    heroSubhead: "Transform your home with industrial single-disc floor scrubbers, high-pressure steam machines, and eco-friendly chemicals. 100% satisfaction guaranteed.",
    metaTitle: "Deep House Cleaning in Agra | 100% Sanitized & Scrubbed - MaidPro",
    metaDesc: "Professional deep cleaning service in Agra for 1BHK to 5BHK villas. Intensive bathroom descaling, kitchen degreasing, sofa & floor scrubbing with modern machines.",
    faqs: [
      {
        question: "Do you bring your own cleaning machines and chemicals?",
        answer: "Yes, our deep cleaning team brings heavy-duty single-disc scrubbers, industrial wet & dry vacuums, steam cleaners, and Diversey eco-friendly cleaning chemicals."
      },
      {
        question: "How much time does a full house deep cleaning take?",
        answer: "A standard 2BHK/3BHK apartment takes approximately 4 to 6 hours with a dedicated team of 3 to 4 trained cleaning professionals."
      },
      {
        question: "Can I book same-day deep cleaning in Agra?",
        answer: "Yes! We can dispatch a cleaning team within 2 to 4 hours across Khandari, Dayalbagh, Kamla Nagar, Sanjay Place, and other major Agra areas."
      }
    ]
  },
  "cook-in-agra": {
    slug: "cook-in-agra",
    serviceId: "house-maid-hourly",
    title: "Home Cook & Kitchen Service in Agra",
    hiTitle: "आगरा में घरेलू रसोइया व कुक सेवा",
    tagline: "Hygienic Home Cooks & Maids at the Same Affordable Hourly & Monthly Rates",
    hiTagline: "स्वच्छ शाकाहारी व स्वादिष्ट भोजन बनाने वाले रसोइये - मेड की समान दरों पर",
    heroHeadline: "Experienced Home Cooks & Kitchen Helpers in Agra",
    heroSubhead: "Enjoy delicious, hygienic home-cooked meals (rotis, sabzi, dal, rice) prepared by verified cooks. Morning, evening, or all-day cooking shifts with kitchen cleaning included at the same rates as housemaids.",
    metaTitle: "Home Cook in Agra | Hire Verified Domestic Cooks - MaidPro",
    metaDesc: "Hire hygienic, verified domestic cooks & kitchen helpers in Agra at same rates as maid services. North Indian home meals, breakfast & dinner with complete kitchen cleanliness.",
    faqs: [
      {
        question: "Are home cooks charged at the same rate as housemaids?",
        answer: "Yes, our on-demand hourly services start from ₹799 (minimum 2 hours booking), and dedicated monthly Home Cook plans start at ₹2,000/month (1 meal for 1 person, +₹1,500 per extra person) and ₹3,000/month (2 meals for 1 person, +₹2,000 per extra adult)."
      },
      {
        question: "Are your cooks trained in hygienic kitchen practices?",
        answer: "Yes. All cooks wear clean aprons and follow strict hand washing, fresh ingredient prep, and post-cooking stove & counter sanitization."
      },
      {
        question: "Can I request a trial before hiring a monthly cook?",
        answer: "Absolutely! We arrange a 1-day cooking trial at your home so you can taste and approve the flavor and hygiene."
      }
    ]
  },
  "babysitter-in-agra": {
    slug: "babysitter-in-agra",
    serviceId: "baby-nanny-care",
    title: "Babysitter & Nanny Care in Agra",
    hiTitle: "आगरा में बेबीसिटर व नानी केयर सेवा",
    tagline: "Compassionate, Verified Nannies & Infant Caretakers in Agra",
    hiTagline: "अनुभवी व स्नेहपूर्ण बेबीसिटर - शिशु देखभाल और सुरक्षा",
    heroHeadline: "Loving & Verified Babysitters in Agra",
    heroSubhead: "Trained child-care attendants who handle infant feeding, diaper changing, bedtime stories, and playful engagement so working parents have total peace of mind.",
    metaTitle: "Babysitter in Agra | Verified Nannies & Child Care - MaidPro",
    metaDesc: "Hire background-verified babysitters and nannies in Agra. Compassionate infant and toddler care, flexible 4 to 12 hour daytime and live-in shifts.",
    faqs: [
      {
        question: "What are the qualifications of your babysitters?",
        answer: "Our nannies have proven prior experience in infant handling, hygiene, bottle sterilization, and undergo complete police background checks."
      }
    ]
  },
  "elderly-care-in-agra": {
    slug: "elderly-care-in-agra",
    serviceId: "elderly-patient-care",
    title: "Elderly & Patient Care in Agra",
    hiTitle: "आगरा में बुजुर्ग व पेशेंट केयर सेवा",
    tagline: "Respectful, Compassionate Attendants for Senior Citizens & Bedridden Patients",
    hiTagline: "बुजुर्गों और मरीजों की समर्पित देखभाल के लिए प्रशिक्षित सहायक",
    heroHeadline: "Compassionate Elderly Care & Patient Attendants in Agra",
    heroSubhead: "Experienced caregivers assisting with mobility, timely medication reminders, feeding, sponge baths, and companionship 12-hour or 24-hour shifts.",
    metaTitle: "Elderly Care in Agra | Patient Attendants & Senior Care - MaidPro",
    metaDesc: "Find compassionate, verified senior citizens caregivers and patient attendants in Agra. 12-hr & 24-hr live-in support with medication and mobility assistance.",
    faqs: [
      {
        question: "Do you offer 24-hour live-in elderly attendants?",
        answer: "Yes, we provide 24-hour live-in attendants as well as 12-hour day/night shift caregivers across Agra."
      }
    ]
  },
  "move-in-cleaning-agra": {
    slug: "move-in-cleaning-agra",
    serviceId: "moving-cleaning",
    title: "Move-In & Shifting Cleaning in Agra",
    hiTitle: "आगरा में शिफ्टिंग व मूव-इन क्लीनिंग सेवा",
    tagline: "Turn New or Vacated Flats Sparkling Clean Before You Move In",
    hiTagline: "नये या खाली घर में शिफ्ट होने से पहले संपूर्ण डीप क्लीनिंग",
    heroHeadline: "Complete Move-In / Move-Out Deep Cleaning in Agra",
    heroSubhead: "Deep vacuuming, paint spot removal, kitchen cabinet degreasing, and bathroom sanitization so you step into a 100% fresh, germ-free home.",
    metaTitle: "Move-In Cleaning in Agra | Shifting Deep Cleaning Service - MaidPro",
    metaDesc: "Book move-in / move-out house cleaning in Agra. Deep scrubbing of floors, wardrobes, kitchen cabinets & sanitized washrooms before you shift.",
    faqs: [
      {
        question: "Does move-in cleaning cover inside cabinets and wardrobes?",
        answer: "Yes, our move-in package includes thorough interior and exterior wipe-down and vacuuming of all kitchen cabinets, bedroom wardrobes, and lofts."
      }
    ]
  },
  "office-cleaning-agra": {
    slug: "office-cleaning-agra",
    serviceId: "office-cleaning",
    title: "Office & Commercial Cleaning in Agra",
    hiTitle: "आगरा में ऑफिस व कार्यस्थल सफाई सेवा",
    tagline: "Professional Sanitization for Corporate Offices, Clinics & Retail Stores",
    hiTagline: "कॉर्पोरेट ऑफिस, क्लीनिक और दुकानों के लिए पेशेवर सफाई सेवा",
    heroHeadline: "Commercial Office Cleaning Services in Agra",
    heroSubhead: "Keep your workstations, meeting rooms, pantry, and washrooms spotless with trained janitorial staff and GST-compliant corporate invoices.",
    metaTitle: "Office Cleaning in Agra | Commercial Housekeeping & Janitorial - MaidPro",
    metaDesc: "Professional office cleaning and commercial janitorial services in Sanjay Place, Civil Lines & across Agra. GST invoicing & verified staff.",
    faqs: [
      {
        question: "Do you provide GST invoices for office cleaning in Agra?",
        answer: "Yes, we provide full GST compliant invoices and flexible daily/monthly corporate service contracts."
      }
    ]
  },
  "hotel-restaurant-cook-agra": {
    slug: "hotel-restaurant-cook-agra",
    serviceId: "hotel-restaurant-cook",
    title: "Restaurant & Hotel Professional Cook in Agra",
    hiTitle: "आगरा में रेस्टोरेंट व होटल प्रोफेशनल कुक सेवा",
    tagline: "Skilled Commercial Chefs for Restaurants & Hotels (North & South Indian)",
    hiTagline: "होटल, रेस्टोरेंट व क्लाउड किचन के लिए पेशेवर शेफ व कुक",
    heroHeadline: "Professional Restaurant & Hotel Chefs in Agra",
    heroSubhead: "Hire verified commercial master cooks & chefs for restaurants, hotels, cafes & cloud kitchens. Authentic North Indian & South Indian cuisines with flexible 6hr (₹12k), 8hr (₹14k), 10hr (₹16k), 12hr (₹18k) & 24hr live-in (₹28k) shifts.",
    metaTitle: "Restaurant & Hotel Cook in Agra | North & South Indian Chefs - MaidPro",
    metaDesc: "Hire professional restaurant, hotel & cloud kitchen cooks in Agra. Authentic North & South Indian food, 6hr (12k), 8hr (14k), 10hr (16k), 12hr (18k) & 24hr live-in (28k).",
    faqs: [
      {
        question: "What cuisines do your hotel & restaurant cooks specialize in?",
        answer: "Our commercial chefs specialize in authentic North Indian (Tandoor, Curries, Biryani, Mughlai) and South Indian (Dosa varieties, Idli, Sambhar, Vada, Chutneys, Thalis) with bulk preparation and commercial kitchen hygiene."
      },
      {
        question: "What are the shift timings and monthly salary rates for restaurant cooks?",
        answer: "We offer transparent monthly slabs: 6 Hours (₹12,000/mo), 8 Hours (₹14,000/mo), 10 Hours (₹16,000/mo), 12 Hours (₹18,000/mo), and 24-Hour Live-in Master Chef (₹28,000/mo)."
      },
      {
        question: "Can we conduct a skill test or trial cooking session?",
        answer: "Yes, we arrange an on-site commercial cooking trial session at your restaurant or hotel kitchen before you finalize the hiring."
      }
    ]
  },
  "house-maid-in-indore": {
    slug: "house-maid-in-indore",
    serviceId: "house-maid-hourly",
    cityName: "Indore",
    title: "House Maid & Home Cooking Service in Indore",
    hiTitle: "इंदौर में घरेलू मेड व कुक सेवा",
    tagline: "100% Aadhaar & Police-Verified Daily Housemaids & Home Cooks Across Indore",
    hiTagline: "इंदौर के विजय नगर, पलासिया, साकेत और सुपर कॉरिडोर में 100% सत्यापित मेड व कुक",
    heroHeadline: "Trusted & Verified House Maid & Cooking Service in Indore",
    heroSubhead: "Hire background-verified daily housemaids, all-in-one helpers, and 24-hour live-in domestic staff across Vijay Nagar, Palasia, Saket Nagar, Mahalaxmi Nagar, Super Corridor & Bicholi Mardana with zero advance fee before trial.",
    metaTitle: "House Maid & Cook in Indore (Vijay Nagar, Palasia) | Verified Helpers - MaidPro",
    metaDesc: "Hire 100% Aadhaar & police-verified housemaids & cooks in Indore starting ₹5,000/mo (2 hrs) or ₹799 single-day. Serving Vijay Nagar, Palasia, Saket, Mahalaxmi Nagar & Rau.",
    faqs: [
      {
        question: "What are the monthly charges for housemaids in Indore?",
        answer: "In Indore, transparent monthly slabs are ₹5,000/mo (2 hrs), ₹6,000–₹7,000/mo (3 hrs), ₹7,000–₹8,000/mo (4 hrs), ₹8,000–₹10,000/mo (5–6 hrs), ₹11,000–₹14,000/mo (8–10 hrs), and ₹22,000–₹25,000/mo for 24-hr live-in house help."
      },
      {
        question: "Which localities in Indore do you cover?",
        answer: "We cover Vijay Nagar, Palasia, Saket Nagar, Super Corridor, Mahalaxmi Nagar (Nipania), Annapurna Road, Rau (Silicon City), Bengali Square, Rajendra Nagar, Bicholi Mardana, and Sudama Nagar."
      },
      {
        question: "Do you offer a trial and free replacement in Indore?",
        answer: "Yes! Every monthly placement starts with a candidate introduction and 3-day working trial, backed by a 3-month free replacement guarantee."
      }
    ]
  },
  "cook-in-indore": {
    slug: "cook-in-indore",
    serviceId: "house-maid-hourly",
    cityName: "Indore",
    title: "Home Cook & Kitchen Helper Service in Indore",
    hiTitle: "इंदौर में घरेलू रसोइया व कुक सेवा",
    tagline: "Hygienic Pure-Veg (Malwa / Jain) & North Indian Home Cooks in Indore",
    hiTagline: "इंदौर में शुद्ध शाकाहारी (मालवा/जैन) व नॉर्थ इंडियन घरेलू कुक — ₹2,000/माह से शुरू",
    heroHeadline: "Experienced & Hygienic Home Cooks in Indore",
    heroSubhead: "Hire verified home cooks for fresh breakfast, tiffin, lunch, and dinner across Vijay Nagar, Palasia, Saket Nagar, Mahalaxmi Nagar, Super Corridor, and Bicholi Mardana.",
    metaTitle: "Home Cook in Indore | Veg, Jain & North Indian Cooks from ₹2,000/mo - MaidPro",
    metaDesc: "Hire verified home cooks in Indore from ₹2,000/mo (1 meal, 1 person; +₹1,500/extra person) and ₹3,000/mo (2 meals, 1 person; +₹2,000/extra adult). Cooking trial & free replacement.",
    faqs: [
      {
        question: "What are monthly home cook charges in Indore?",
        answer: "Dedicated Home Cook plans in Indore start at ₹2,000/month for 1 meal daily (1 person base; +₹1,500 per extra person) and ₹3,000/month for 2 meals daily (1 person base; +₹2,000 per extra adult)."
      },
      {
        question: "Do your Indore cooks prepare pure vegetarian and Jain meals?",
        answer: "Yes, we match families with experienced pure-veg, Jain, and Malwa/North Indian home cooks who follow strict kitchen hygiene."
      }
    ]
  },
  "babysitter-in-indore": {
    slug: "babysitter-in-indore",
    serviceId: "baby-nanny-care",
    cityName: "Indore",
    title: "Babysitter, Nanny & Japa Maid Care in Indore",
    hiTitle: "इंदौर में बेबीसिटर, नानी व जापा मेड सेवा",
    tagline: "Caring, Verified Infant Nannies, Day Babysitters & Postnatal Japa Maids in Indore",
    hiTagline: "इंदौर में शिशु देखभाल, डे नानी और जच्चा-बच्चा (जापा) सेवा",
    heroHeadline: "Trusted Babysitters, Nannies & Japa Maids in Indore",
    heroSubhead: "Hire loving, Aadhaar-verified babysitters, part-time nannies, full-day child caretakers, and experienced Japa maids across Vijay Nagar, Palasia, Saket, Mahalaxmi Nagar & Bicholi Mardana.",
    metaTitle: "Babysitter, Nanny & Japa Maid in Indore | Verified Caregivers - MaidPro",
    metaDesc: "Hire verified babysitters, 8–10 hr nannies, 24-hr live-in nannies (₹23,000–₹25,000/mo) & Japa maids in Indore with 3-day trial & 3-month free replacement.",
    faqs: [
      {
        question: "What is the cost of a 24-hr live-in nanny or Japa maid in Indore?",
        answer: "In Indore, 4-hr part-time nannies start at ₹6,000–₹7,500/mo, 8–10 hr day nannies cost ₹10,000–₹12,000/mo, 24-hr live-in nannies cost ₹23,000–₹25,000/mo, and specialized Japa maids cost ₹23,000–₹28,000/mo."
      }
    ]
  },
  "deep-cleaning-indore": {
    slug: "deep-cleaning-indore",
    serviceId: "deep-clean",
    cityName: "Indore",
    title: "Deep House & Shifting Cleaning in Indore",
    hiTitle: "इंदौर में डीप हाउस व शिफ्टिंग क्लीनिंग सेवा",
    tagline: "Complete 1 BHK to 4 BHK Deep Home, Kitchen, Bathroom & Move-In Cleaning in Indore",
    hiTagline: "इंदौर में 1 BHK से 4 BHK घर, किचन, बाथरूम व मूव-इन डीप क्लीनिंग",
    heroHeadline: "Professional Deep House & Shifting Cleaning in Indore",
    heroSubhead: "Book transparent full-home, kitchen degreasing, bathroom descaling, and move-in shifting cleaning across Vijay Nagar, Palasia, Super Corridor, Mahalaxmi Nagar & Rau.",
    metaTitle: "Deep House & Move-In Cleaning in Indore | Starts ₹1,499 - MaidPro",
    metaDesc: "Book deep house cleaning & move-in shifting cleaning in Indore starting ₹1,499 (1 BHK), ₹2,199 (2 BHK), ₹2,999 (3 BHK). Kitchen & bathroom sanitization across Indore.",
    faqs: [
      {
        question: "How much does 2 BHK or 3 BHK deep house cleaning cost in Indore?",
        answer: "Full home deep cleaning in Indore costs ₹1,499 (1 BHK), ₹2,199 (2 BHK), ₹2,999 (3 BHK), ₹3,999 (4 BHK/Villa), Kitchen deep clean ₹999, and Bathroom ₹599/bath."
      }
    ]
  }
};

export const ALL_SERVICE_PAGES = Object.values(SERVICE_PAGES_DATA);
