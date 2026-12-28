import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { getFaqs } from "@/data/landing";

export const metadata: Metadata = {
  title: "Website Designing Company in Gurgaon",
  description:
    "Grox Media designs, develops and launches complete business websites in Gurgaon: business, e-commerce, redesign and landing pages. Call +91 92668 06477.",
  keywords: [
    "website designing company in gurgaon",
    "web design agency gurgaon",
    "ui ux design company cyber city gurgaon",
    "website designer sector 44 gurgaon",
    "responsive web design gurgaon",
    "brand identity design gurgaon",
    "landing page design gurgaon",
    "premium web design company gurgaon",
  ],
  alternates: {
    canonical: "/website-designing-company-in-gurgaon",
  },
  openGraph: {
    title: "Website Designing Company in Gurgaon | Grox Media",
    description:
      "Grox Media designs, develops and launches complete business websites in Gurgaon: business, e-commerce, redesign and landing pages.",
    url: "https://groxmedia.in/website-designing-company-in-gurgaon",
    siteName: "Grox Media",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Website designing company in Gurgaon - Grox Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Designing Company in Gurgaon | Grox Media",
    description:
      "Grox Media designs, develops and launches complete business websites in Gurgaon: business, e-commerce, redesign and landing pages.",
    images: ["/og-image.jpg"],
  },
};

export default function WebsiteDesigningGurgaonPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Grox Media LLP",
      description:
        "Grox Media designs, develops and launches complete business websites in Gurgaon: business, e-commerce, redesign and landing pages.",
      url: "https://groxmedia.in",
      telephone: "+919266806477",
      email: "info@groxmedia.in",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Unit No. 604, 6th Floor, Tower B, Bhutani Alphathum, Sector 90",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201305",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Gurgaon" },
        { "@type": "City", name: "Noida" },
        { "@type": "City", name: "Delhi" },
        { "@type": "City", name: "Pune" },
        { "@type": "City", name: "Mumbai" },
      ],
      serviceType: [
        "Website Designing",
        "Website Development",
        "E-commerce Website Development",
        "Website Redesign",
        "Landing Page Design",
      ],
      sameAs: [
        "https://www.instagram.com/groxmedia1",
        "https://www.linkedin.com/in/manish-kumar-7a757b211/",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Website Designing in Gurgaon",
      provider: {
        "@type": "Organization",
        name: "Grox Media LLP",
        url: "https://groxmedia.in",
      },
      areaServed: { "@type": "City", name: "Gurgaon" },
      description:
        "Grox Media designs, develops and launches complete business websites in Gurgaon: business, e-commerce, redesign and landing pages.",
      serviceType: "Website Designing",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: getFaqs("Gurgaon").map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://groxmedia.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://groxmedia.in/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Website Designing Company in Gurgaon",
          item: "https://groxmedia.in/website-designing-company-in-gurgaon",
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage city="Gurgaon" />
    </>
  );
}
