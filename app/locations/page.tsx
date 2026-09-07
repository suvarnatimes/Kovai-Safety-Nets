import type { Metadata } from "next";
import Link from "next/link";
import { LOCATIONS } from "@/lib/locations";
import { BUSINESS, PHONE_URL, WHATSAPP_URL, SITE_URL } from "@/lib/constants";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import LeadForm from "@/components/ui/LeadForm";

export const metadata: Metadata = {
  title: "Safety Net Installation Areas in Coimbatore | 14+ Localities | 7708414857",
  description:
    "Professional safety net installation across all major Coimbatore neighborhoods: RS Puram, Gandhipuram, Saibaba Colony, Peelamedu, Singanallur, Vadavalli, Saravanampatti, Thudiyalur, Ganapathy, Ramanathapuram, Kuniyamuthur, Kovaipudur, Sulur & Pollachi. Call 7708414857.",
  alternates: { canonical: `${SITE_URL}/locations/` },
  openGraph: {
    title: "Safety Net Installation Areas in Coimbatore | Kovai Safety Nets",
    description:
      "Same-day safety net installation and site inspection across 14+ neighborhoods in Coimbatore, Tamil Nadu. Free quote & 5-year warranty.",
    url: `${SITE_URL}/locations/`,
    images: [
      {
        url: `${SITE_URL}/images/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "Safety Net Installation Areas Coimbatore",
      },
    ],
  },
};

export default function LocationsIndexPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Safety Net Installation Areas in Coimbatore",
    description:
      "Localities and neighborhoods served by Kovai Safety Nets across Coimbatore, Tamil Nadu.",
    numberOfItems: LOCATIONS.length,
    itemListElement: LOCATIONS.map((loc, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Safety Nets in ${loc.name}, Coimbatore`,
      url: `${SITE_URL}/locations/${loc.slug}/`,
      description: loc.description,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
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
        name: "Locations",
        item: `${SITE_URL}/locations/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero (DARK) */}
      <section data-theme="dark" className="section-dark relative overflow-hidden -mt-24 pt-32 md:pt-40 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <BreadcrumbNav
            items={[
              { label: "Home", href: "/" },
              { label: "Locations", href: "/locations/" },
            ]}
          />
          <div className="pill-badge-dark mt-6 mb-4 inline-flex">
            <span>📍</span>
            <span>Coimbatore &amp; Surrounding Towns</span>
          </div>
          <h1 className="headline-display text-white mt-2 mb-4">
            Safety Net Installation Across Coimbatore
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
            We provide fast, same-day inspection and professional safety net installation across 14+ major residential hubs, IT corridors, and suburban belts in Coimbatore district.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a href={PHONE_URL} className="btn-primary-dark">
              <span>📞</span>
              <span>Call: {BUSINESS.phone}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark"
            >
              <span>💬</span>
              <span>WhatsApp Your Location</span>
            </a>
          </div>
        </div>
      </section>

      {/* Locations Grid (LIGHT) */}
      <section data-theme="light" className="section-light py-20" aria-label="Coimbatore Service Locations">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="pill-badge-light inline-flex mb-3">Coverage Network</div>
            <h2 className="headline-section" style={{ color: "#14161a" }}>
              Our Coimbatore Service Neighborhoods
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-3 text-sm md:text-base">
              Select your neighborhood below to view locality-specific safety net solutions, common balcony risks, local landmark coverage, and request a free on-site measurement.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger">
            {LOCATIONS.map((loc) => (
              <article
                key={loc.slug}
                className="glass-card-light rounded-3xl p-7 flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="pill-badge-light text-xs font-bold text-orange-600">
                    📍 {loc.district}
                  </span>
                  <span className="text-slate-400 text-xs font-semibold">
                    Same-Day Available
                  </span>
                </div>

                <h3
                  className="text-2xl font-bold mb-3 group-hover:text-orange-600 transition-colors"
                  style={{ color: "#14161a", fontFamily: "var(--font-display)" }}
                >
                  <Link href={`/locations/${loc.slug}/`}>
                    {loc.name}
                  </Link>
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                  {loc.description}
                </p>

                {/* Landmarks */}
                <div className="mb-6 pt-4 border-t border-black/5">
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Key Landmarks:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {loc.landmarks.map((lm) => (
                      <span
                        key={lm}
                        className="bg-slate-100 text-slate-700 text-[11px] font-medium px-2.5 py-1 rounded-lg"
                      >
                        {lm}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-black/5 flex items-center justify-between mt-auto">
                  <Link
                    href={`/locations/${loc.slug}/`}
                    className="text-orange-600 font-bold text-sm hover:text-orange-700 transition-colors flex items-center gap-1"
                  >
                    <span>View Location Services</span>
                    <span>→</span>
                  </Link>
                  <a
                    href={PHONE_URL}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                    title="Call for instant visit"
                  >
                    📞 7708414857
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Form Section (DARK) */}
      <section data-theme="dark" className="section-dark py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card-dark p-8 md:p-12">
            <LeadForm
              heading="Request a Same-Day Site Inspection in Your Area"
              subheading="Select your location and our installation supervisor will visit your site within hours for precision measurements and a free quote."
              formId="locations-index-lead-form"
            />
          </div>
        </div>
      </section>
    </>
  );
}
