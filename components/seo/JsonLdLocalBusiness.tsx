import { BUSINESS, SITE_URL } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

export default function JsonLdLocalBusiness() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS.name,
        legalName: BUSINESS.legalName,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/logo.webp`,
          width: 200,
          height: 60,
        },
        image: `${SITE_URL}/images/og-image.webp`,
        description: BUSINESS.description,
        telephone: BUSINESS.phoneE164,
        email: BUSINESS.email,
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, Google Pay, PhonePe, Net Banking, Credit Card",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.address.streetAddress,
          addressLocality: BUSINESS.address.addressLocality,
          addressRegion: BUSINESS.address.addressRegion,
          postalCode: BUSINESS.address.postalCode,
          addressCountry: BUSINESS.address.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.geo.latitude,
          longitude: BUSINESS.geo.longitude,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "08:00",
            closes: "20:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday"],
            opens: "09:00",
            closes: "18:00",
          },
        ],
        priceRange: BUSINESS.priceRange,
        areaServed: BUSINESS.areaServed.map((area) => ({
          "@type": "City",
          name: `${area}, Tamil Nadu`,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Safety Net Installation Services in Coimbatore",
          itemListElement: SERVICES.map((service, index) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${service.title} in Coimbatore`,
              description: service.description,
              url: `${SITE_URL}/services/${service.slug}/`,
              image: `${SITE_URL}${service.image}`,
            },
            position: index + 1,
          })),
        },
        knowsAbout: [
          "Pigeon Safety Nets",
          "Balcony Safety Netting",
          "Stainless Steel Invisible Grills",
          "Child Safety Netting",
          "Pet Safety Netting",
          "Monkey Protection Nets",
          "Coconut Tree Safety Nets",
          "Cricket Practice Turf Nets",
          "Duct Area Safety Nets",
          "Construction Fall Arrest Nets",
          "Balcony Cloth Drying Hangers",
        ],
        hasMap: `https://www.google.com/maps?q=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}`,
        sameAs: BUSINESS.socialLinks,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "9",
          bestRating: "5",
          worstRating: "1",
        },
        review: [
          {
            "@type": "Review",
            author: { "@type": "Person", name: "Priya Chandrasekaran" },
            datePublished: "2024-03-15",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
            reviewBody:
              "Excellent service! The balcony safety nets were installed neatly in under 2 hours. My toddler can now play safely on the balcony without me worrying every second. The finish is super clean and the net is barely visible. Highly recommended to all parents in Coimbatore!",
          },
          {
            "@type": "Review",
            author: { "@type": "Person", name: "Karthik Rajendran" },
            datePublished: "2024-01-20",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
            reviewBody:
              "Got invisible grills fitted for our 8th floor apartment. The view is totally unobstructed and the cables are barely visible from inside. The team was punctual and professional. No mess left behind. Completed in one day.",
          },
          {
            "@type": "Review",
            author: { "@type": "Person", name: "Meena Subramaniam" },
            datePublished: "2023-11-10",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
            reviewBody:
              "Installed monkey nets for our house near the Maruthamalai road. No more monkey menace! The net is strong, well-anchored, and has held up through two monsoon seasons. Great pricing too — much cheaper than I expected.",
          },
          {
            "@type": "Review",
            author: { "@type": "Person", name: "Suresh Kumar" },
            datePublished: "2023-10-05",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
            reviewBody:
              "We have two cats and were terrified they would jump off our balcony. The cat safety nets from Kovai Safety Nets have completely solved this problem. The mesh is fine enough that they cannot push through, and it's removable for cleaning.",
          },
          {
            "@type": "Review",
            author: { "@type": "Person", name: "Anitha Rajan" },
            datePublished: "2023-09-18",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
            reviewBody:
              "My 3-year-old son was constantly trying to climb the balcony railings. After the child safety net was installed, he can play freely on the balcony and I don't have to hover over him. The installation was quick, neat, and affordable.",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS.name,
        description: BUSINESS.description,
        publisher: { "@id": `${SITE_URL}/#business` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
