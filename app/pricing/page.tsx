import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, PHONE_URL, WHATSAPP_URL, SITE_URL } from "@/lib/constants";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import LeadForm from "@/components/ui/LeadForm";
import PricingCalculator from "@/components/ui/PricingCalculator";

export const metadata: Metadata = {
  title: "Safety Nets Price in Coimbatore (2026 Rate Card) | Starting ₹18/sq.ft | 7708414857",
  description:
    "Complete safety nets cost guide in Coimbatore. Balcony nets (₹18–₹32/sq.ft), pigeon nets (₹16–₹28), SS 316 invisible grills (₹130–₹180). Free site measurement & 5-year warranty. Call 7708414857.",
  keywords: [
    "safety nets price in Coimbatore",
    "balcony safety nets cost per sq ft Coimbatore",
    "pigeon safety nets price Coimbatore",
    "invisible grills cost Coimbatore",
    "safety net installation charges Coimbatore",
    "anti bird net rate Coimbatore",
    "child safety net price Coimbatore",
    "safety net price list 2026",
    "பால்கனி பாதுகாப்பு வலை விலை",
    "புறா வலை விலை கோயம்புத்தூர்",
  ],
  alternates: { canonical: `${SITE_URL}/pricing/` },
  openGraph: {
    title: "Safety Nets Price in Coimbatore | 2026 Transparent Rate Card",
    description:
      "Honest square foot pricing for safety nets and invisible grills across Coimbatore. Starting ₹18/sq.ft. Free measurement & 5-year warranty.",
    url: `${SITE_URL}/pricing/`,
    images: [
      {
        url: `${SITE_URL}/images/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "Kovai Safety Nets Pricing Guide Coimbatore",
      },
    ],
  },
};

const PRICING_TABLE = [
  {
    service: "Balcony Safety Nets",
    material: "UV-Stabilised HDPE / Virgin Nylon",
    priceRange: "₹18 – ₹32 / sq.ft",
    warranty: "5 Years",
    lifespan: "7 – 10 Years",
    idealFor: "Apartments, child safety, pet protection",
    slug: "balcony-safety-nets",
  },
  {
    service: "Pigeon & Anti-Bird Nets",
    material: "Translucent Monofilament Nylon",
    priceRange: "₹16 – ₹28 / sq.ft",
    warranty: "3 – 5 Years",
    lifespan: "6 – 8 Years",
    idealFor: "Balconies, AC outdoor units, open ducts",
    slug: "pigeon-safety-nets",
  },
  {
    service: "SS 316 Marine Invisible Grills",
    material: "316 Grade Stainless Steel + Teflon Sleeve",
    priceRange: "₹130 – ₹180 / sq.ft",
    warranty: "5 Years Structural",
    lifespan: "15+ Years",
    idealFor: "Luxury apartments, panoramic views, high-rises",
    slug: "balcony-invisible-grills",
  },
  {
    service: "Child Fall Protection Nets",
    material: "2.5 mm High-Density Braided Nylon",
    priceRange: "₹22 – ₹35 / sq.ft",
    warranty: "5 Years",
    lifespan: "8 – 10 Years",
    idealFor: "Families with toddlers, high-floor balconies",
    slug: "child-safety-nets",
  },
  {
    service: "Pet & Cat Balcony Nets",
    material: "Scratch-Proof Reinforced Nylon Mesh",
    priceRange: "₹20 – ₹34 / sq.ft",
    warranty: "5 Years",
    lifespan: "7 – 9 Years",
    idealFor: "Cat parents, high-rise syndrome prevention",
    slug: "pet-safety-nets",
  },
  {
    service: "Duct Area Safety Nets",
    material: "Industrial UV-Treated Polyethylene",
    priceRange: "₹16 – ₹26 / sq.ft",
    warranty: "5 Years",
    lifespan: "8+ Years",
    idealFor: "Apartment ventilation shafts, commercial shafts",
    slug: "duct-area-safety-nets",
  },
  {
    service: "Staircase Safety Nets",
    material: "Braided Nylon with SS Anchor Screws",
    priceRange: "₹20 – ₹30 / sq.ft",
    warranty: "5 Years",
    lifespan: "10 Years",
    idealFor: "Duplex villas, schools, indoor staircase voids",
    slug: "staircase-safety-nets",
  },
  {
    service: "Coconut Tree Fall Nets",
    material: "Heavy-Duty Weather-Proof Nylon",
    priceRange: "₹18 – ₹26 / sq.ft",
    warranty: "3 Years",
    lifespan: "5 – 7 Years",
    idealFor: "Parking lots, residential gardens, villas",
    slug: "coconut-tree-safety-nets",
  },
  {
    service: "Cricket Practice & Sports Turf Nets",
    material: "Heavy Impact Polyethylene Mesh",
    priceRange: "₹18 – ₹28 / sq.ft",
    warranty: "3 Years",
    lifespan: "6 – 8 Years",
    idealFor: "Box cricket, terrace practice, schools",
    slug: "sports-safety-nets",
  },
];

const PRICING_FAQS = [
  {
    question: "What is the average cost of balcony safety nets for a 2BHK/3BHK in Coimbatore?",
    answer:
      "A typical 2BHK or 3BHK apartment in Coimbatore has 1 to 2 balconies measuring roughly 100 to 180 square feet total. At ₹18 to ₹30 per sq.ft, complete installation typically costs between ₹2,200 and ₹4,800 total, including all SS 304 hooks, corner anchors, and labour with a 5-year warranty.",
  },
  {
    question: "Are there any hidden charges like measurement fees or labour costs?",
    answer:
      "No. At Kovai Safety Nets, our square-foot quotation is 100% all-inclusive. Free on-site inspection, high-grade SS 304 stainless steel wall hooks, weather-proof silicone sealing, and expert labour are included. You only pay for the exact measured square footage.",
  },
  {
    question: "How does the price of invisible grills compare to nylon safety nets?",
    answer:
      "Nylon safety nets cost between ₹18 and ₹32 per sq.ft and are the most cost-effective solution for preventing child falls and pigeon roosting. Invisible grills use marine-grade SS 316 cables and aerospace aluminium tracks, costing ₹130 to ₹180 per sq.ft. Invisible grills offer an unobstructed panoramic view, zero maintenance, and a sleek modern aesthetic.",
  },
  {
    question: "Do you offer group discounts for apartment societies (RWAs) in Coimbatore?",
    answer:
      "Yes! When 3 or more apartment units in the same building or gated community book together, we offer a special society bulk discount of 10% to 15% off standard rates, along with complimentary duct area assessments.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept all major payment modes: Google Pay, PhonePe, UPI, Net Banking, Credit/Debit cards, and Cash upon satisfactory installation completion.",
  },
  {
    question: "கோவையில் பால்கனி பாதுகாப்பு வலை விலை எவ்வளவு? (Tamil FAQ)",
    answer:
      "கோயம்புத்தூரில் பால்கனி பாதுகாப்பு வலை ஒரு சதுர அடிக்கு ₹18 முதல் ₹32 வரை தொடங்குகிறது. புறா வலைகள் ₹16 முதல் ₹28 வரையிலும், இன்விசிபிள் கிரில்ஸ் ₹130 முதல் ₹180 வரையிலும் கிடைக்கும். இலவச நேரடி ஆய்வு மற்றும் 5 வருட உத்தரவாதம் வழங்கப்படுகிறது. அழைக்க: 7708414857.",
  },
];

export default function PricingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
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
        name: "Pricing",
        item: `${SITE_URL}/pricing/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Header */}
      <section data-theme="dark" className="section-dark relative overflow-hidden -mt-24 pt-32 md:pt-40 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <BreadcrumbNav
            items={[
              { label: "Home", href: "/" },
              { label: "Pricing", href: "/pricing/" },
            ]}
          />
          <div className="pill-badge-dark inline-flex mt-6 mb-4">
            <span className="text-emerald-400">₹</span> 100% Transparent Coimbatore Rate Card
          </div>
          <h1 className="headline-display text-white mb-4">
            Safety Nets Price in <span style={{ color: "var(--accent)" }}>Coimbatore</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Direct-from-manufacturer rates starting at <strong className="text-white">₹18/sq.ft</strong>. No hidden charges, free on-site measurement, and a 5-year replacement warranty.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
              ✅ Free Measurement Visit
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
              ✅ SS 304 Rust-Proof Hardware
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
              ✅ Same-Day Installation
            </span>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Calculator */}
      <section data-theme="dark" className="section-dark py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <PricingCalculator />
        </div>
      </section>

      {/* Section 3: Detailed Price Card Table */}
      <section data-theme="light" className="section-light py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="pill-badge inline-flex mb-3">Service Comparison</span>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Safety Net Installation Rates in Coimbatore (Per Sq. Ft.)
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Rates depend on net thickness, tensile strength, and anchoring requirements. Compare all solutions below:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white mb-12">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-50 text-slate-900 text-xs uppercase font-bold tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-4 px-5">Safety Solution</th>
                  <th className="py-4 px-5">Mesh Material</th>
                  <th className="py-4 px-5 text-orange-600">Rate / Sq. Ft.</th>
                  <th className="py-4 px-5">Warranty</th>
                  <th className="py-4 px-5">Expected Life</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PRICING_TABLE.map((item, idx) => (
                  <tr key={item.service} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                    <td className="py-4 px-5 font-semibold text-slate-900">
                      <Link
                        href={`/services/${item.slug}/`}
                        className="text-slate-900 hover:text-orange-600 transition"
                      >
                        {item.service}
                      </Link>
                    </td>
                    <td className="py-4 px-5 text-slate-600 text-xs sm:text-sm">{item.material}</td>
                    <td className="py-4 px-5 font-bold text-orange-600">{item.priceRange}</td>
                    <td className="py-4 px-5">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                        {item.warranty}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-slate-600 text-xs sm:text-sm">{item.lifespan}</td>
                    <td className="py-4 px-5 text-right">
                      <Link
                        href={`/services/${item.slug}/`}
                        className="text-xs font-semibold text-orange-600 hover:text-orange-700 underline"
                      >
                        Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing Factors Explained */}
          <div className="grid md:grid-cols-3 gap-6 pt-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-2xl mb-3">📐</div>
              <h3 className="font-bold text-slate-900 mb-2">Total Square Footage</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Larger balcony areas and multi-balcony bookings qualify for higher volume discounts. We provide exact on-site laser measurements.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-2xl mb-3">🔩</div>
              <h3 className="font-bold text-slate-900 mb-2">Hardware &amp; Wall Anchoring</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We use marine-grade Grade 304 and 316 stainless steel hooks. We anchor into concrete beams — never through ceramic tiles.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-2xl mb-3">🏢</div>
              <h3 className="font-bold text-slate-900 mb-2">Floor Height &amp; Accessibility</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Whether you live on the 2nd floor or the 25th floor of a high-rise apartment, our trained technicians install with full harness safety gear at standard rates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Society Discount Banner */}
      <section data-theme="dark" className="section-dark py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-r from-orange-950/60 to-slate-900 border border-orange-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider block mb-1">
                Apartment Welfare Associations (RWA)
              </span>
              <h3 className="text-2xl font-bold text-white mb-2">
                Get up to 15% Society Group Discount in Coimbatore
              </h3>
              <p className="text-sm text-slate-300 max-w-xl">
                Pool balcony or duct netting orders with your apartment neighbors (Sobha, Casagrand, Puravankara, etc.) to enjoy bulk rates and unified installation.
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-dark shrink-0 py-3.5 px-6 font-bold"
            >
              Enquire Society Discount
            </a>
          </div>
        </div>
      </section>

      {/* Section 5: FAQs */}
      <section data-theme="light" className="section-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="pill-badge inline-flex mb-3">Frequently Asked Questions</span>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Safety Net Pricing FAQs in Coimbatore
            </h2>
            <p className="text-slate-600 text-sm">
              Clear answers to the most common questions about costs, warranties, and installation in Coimbatore.
            </p>
          </div>

          <div className="space-y-4">
            {PRICING_FAQS.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl bg-white border border-slate-200 p-6 open:shadow-md transition"
              >
                <summary className="font-semibold text-slate-900 text-base cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="text-orange-500 text-xl font-bold transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Book Free Site Visit Form */}
      <section data-theme="dark" className="section-dark py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card-dark p-8 md:p-12">
            <LeadForm
              heading="Lock In Your Free On-Site Measurement"
              subheading="No obligation. Our Coimbatore safety technician will visit, measure your balcony, and provide an exact fixed price quote."
              formId="pricing-page-lead-form"
              source="pricing_page"
            />
          </div>
        </div>
      </section>
    </>
  );
}
