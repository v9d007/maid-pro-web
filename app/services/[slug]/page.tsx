import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_PAGES_DATA, ALL_SERVICE_PAGES } from "@/data/servicePagesData";
import { SERVICES } from "@/data/services";
import { ServicePageClient } from "./ServicePageClient";
import { SITE_URL } from "@/utils/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_SERVICE_PAGES.map((srv) => ({
    slug: srv.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pageInfo = SERVICE_PAGES_DATA[slug];

  if (!pageInfo) {
    return {
      title: "Service Not Found | Maid Pro Solution 4 You",
    };
  }

  const url = `${SITE_URL}/services/${pageInfo.slug}`;
  const targetCity = pageInfo.cityName || "Agra";

  return {
    title: pageInfo.metaTitle,
    description: pageInfo.metaDesc,
    keywords: [
      pageInfo.title,
      `${pageInfo.title} ${targetCity}`,
      `Verified ${pageInfo.title}`,
      `Best ${pageInfo.title} in ${targetCity}`,
      "Maid Pro Solution 4 You",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: pageInfo.metaTitle,
      description: pageInfo.metaDesc,
      url: url,
      siteName: "Maid Pro Solution 4 You",
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const pageInfo = SERVICE_PAGES_DATA[slug];

  if (!pageInfo) {
    notFound();
  }

  const service = SERVICES.find((s) => s.id === pageInfo.serviceId) || SERVICES[0];
  const targetCity = pageInfo.cityName || "Agra";
  const cityBreadcrumbItem = pageInfo.cityName
    ? `${SITE_URL}/${pageInfo.cityName.toLowerCase()}#services`
    : `${SITE_URL}/#services`;

  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/services/${pageInfo.slug}#service`,
        name: pageInfo.title,
        description: pageInfo.metaDesc,
        provider: {
          "@type": "HomeAndConstructionBusiness",
          name: "Maid Pro Solution 4 You",
          telephone: "+919321034262",
          url: SITE_URL,
        },
        areaServed: {
          "@type": "City",
          name: targetCity,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: pageInfo.serviceId === "cooking" ? "2000" : "5000",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/services/${pageInfo.slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageInfo.cityName ? `${pageInfo.cityName} Services` : "Services",
            item: cityBreadcrumbItem,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: pageInfo.title,
            item: `${SITE_URL}/services/${pageInfo.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/services/${pageInfo.slug}#faqs`,
        mainEntity: pageInfo.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />
      <ServicePageClient pageInfo={pageInfo} service={service} />
    </>
  );
}
