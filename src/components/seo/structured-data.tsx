import { faqItems } from "@/data/faqs.data";
import {
  OG_IMAGE_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";

/** Renders JSON-LD @graph structured data for SEO, AEO, Sitelinks, and Video indexing. */
export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        image: `${SITE_URL}${OG_IMAGE_PATH}`,
        description: SITE_DESCRIPTION,
        founder: {
          "@type": "Person",
          name: "Ritik Singh",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Lucknow" },
          { "@type": "Country", name: "India" },
          "Worldwide",
        ],
        serviceType: [
          "YouTube Business Growth",
          "YouTube Lead Generation",
          "YouTube Content Strategy",
          "High-Retention Video Editing",
          "Done-For-You Channel Management",
        ],
        potentialAction: {
          "@type": "ReserveAction",
          name: "Book a Call",
          target: `${SITE_URL}/#strategy-call`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#sitelinks`,
        name: "Primary Navigation",
        itemListElement: [
          {
            "@type": "SiteNavigationElement",
            position: 1,
            name: "Book a Call",
            description:
              "Apply for a strategy call and custom YouTube business growth plan.",
            url: `${SITE_URL}/#strategy-call`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 2,
            name: "FAQs",
            description:
              "Answers on eligibility, client workflow, timeline, and pricing.",
            url: `${SITE_URL}/#faqs`,
          },
        ],
      },
      {
        "@type": "VideoObject",
        "@id": `${SITE_URL}/#intro-video`,
        name: "YouTooGrow — Grow Your Business Through YouTube",
        description: SITE_DESCRIPTION,
        thumbnailUrl: `${SITE_URL}${OG_IMAGE_PATH}`,
        contentUrl: `${SITE_URL}/videos/youtoogrow-intro.mp4`,
        uploadDate: "2026-12-18T00:00:00+05:30",
        duration: "PT27S",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
