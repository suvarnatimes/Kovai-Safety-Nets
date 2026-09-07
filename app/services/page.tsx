import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SERVICES } from "@/lib/services";
import { BUSINESS, PHONE_URL, WHATSAPP_URL, SITE_URL } from "@/lib/constants";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import LeadForm from "@/components/ui/LeadForm";

export const metadata: Metadata = {
  title: "Safety Net Services in Coimbatore | Balcony, Pigeon Nets & Invisible Grills | 7708414857",
  description:
    "Explore full-spectrum safety net installation services in Coimbatore by Kovai Safety Nets. Pigeon nets, balcony nets, SS 316 invisible grills, child fall protection, pet nets, coconut tree nets & sports turf netting. Call 7708414857.",
  alternates: { canonical: `${SITE_URL}/services/` },
  openGraph: {
    title: "Safety Net Services in Coimbatore | Kovai Safety Nets",
    description:
      "Full range of safety net installations across Coimbatore: Balcony nets, pigeon exclusion netting, invisible grills, child & pet safety nets. Free quote & 5-year warranty.",
    url: `${SITE_URL}/services/`,
    images: [
      {
        url: `${SITE_URL}/images/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "Kovai Safety Nets Services Coimbatore",
      },
    ],
  },
};

export default function ServicesIndexPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Safety Net Services in Coimbatore",
    description:
      "Comprehensive list of professional safety netting and invisible grill installation services in Coimbatore, Tamil Nadu.",
    numberOfItems: SERVICES.length,
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${service.title} in Coimbatore`,
      url: `${SITE_URL}/services/${service.slug}/`,
      description: service.description,
      image: `${SITE_URL}${service.image}`,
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
        name: "Services",
        item: `${SITE_URL}/services/`,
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
              { label: "Services", href: "/services/" },
            ]}
          />
          <div className="pill-badge-dark mt-6 mb-4 inline-flex">
            <span>🛡️</span>
            <span>Comprehensive Protection Solutions</span>
          </div>
          <h1 className="headline-display text-white mt-2 mb-4">
            Professional Safety Net Services in Coimbatore
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
            From balcony fall prevention and anti-pigeon netting to marine-grade SS 316 invisible grills and sports turfs, we deliver certified safety installations across all Coimbatore neighborhoods.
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
              <span>WhatsApp Free Quote</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid (LIGHT) */}
      <section data-theme="light" className="section-light py-20" aria-label="All Safety Net Services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="pill-badge-light inline-flex mb-3">All Services</div>
            <h2 className="headline-section" style={{ color: "#14161a" }}>
              Tailored Protection for Every Space
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-3 text-sm md:text-base">
              Explore our 13 specialized safety netting and grill solutions. Installed with zero-damage anchoring, UV-resistant materials, and up to 5 years warranty.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="glass-card-light rounded-3xl overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={`${service.title} in Coimbatore`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md rounded-full px-3 py-1 text-xs font-bold text-slate-900 shadow flex items-center gap-1.5">
                    <span>{service.icon}</span>
                    <span>{service.shortTitle}</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3
                    className="text-xl font-bold mb-2 group-hover:text-orange-600 transition-colors"
                    style={{ color: "#14161a", fontFamily: "var(--font-display)" }}
                  >
                    <Link href={`/services/${service.slug}/`}>
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                    {service.description}
                  </p>

                  <div className="pt-4 border-t border-black/5 flex items-center justify-between mt-auto">
                    <Link
                      href={`/services/${service.slug}/`}
                      className="text-orange-600 font-bold text-sm hover:text-orange-700 transition-colors flex items-center gap-1"
                    >
                      <span>Explore Details</span>
                      <span>→</span>
                    </Link>
                    <a
                      href={PHONE_URL}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                      title="Call for instant quote"
                    >
                      📞 7708414857
                    </a>
                  </div>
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
              heading="Book a Free On-Site Inspection in Coimbatore"
              subheading="Need custom measurements for your balcony, windows, or building ducts? Submit your details for a same-day visit."
              formId="services-index-lead-form"
            />
          </div>
        </div>
      </section>
    </>
  );
}
