import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/services";
import { SITE_URL, PHONE_URL, WHATSAPP_URL } from "@/lib/constants";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import connectToDatabase from "@/lib/db";
import GalleryImage from "@/lib/models/GalleryImage";
import cloudinary, { optimizeCloudinaryUrl } from "@/lib/cloudinary";

import GalleryClient from "@/components/ui/GalleryClient";

export const revalidate = 60; // Cache page for 60 seconds (ISR with instant revalidation on update)

export const metadata: Metadata = {
  title: "Safety Nets Installation Gallery | Real Work Photos in Coimbatore",
  description:
    "View our recent safety net installations across Coimbatore: Balcony safety nets, anti-bird pigeon nets, SS 316 invisible grills, staircase nets & sports netting.",
  keywords: [
    "safety nets photos Coimbatore",
    "balcony net installation gallery",
    "invisible grills photos Coimbatore",
    "pigeon nets images Coimbatore",
    "safety net installation work Coimbatore",
  ],
  alternates: { canonical: `${SITE_URL}/gallery/` },
  openGraph: {
    title: "Safety Net Installations Gallery | Kovai Safety Nets Coimbatore",
    description:
      "Browse real installation photos of balcony nets, invisible grills, pigeon nets, and pet protection in Coimbatore.",
    url: `${SITE_URL}/gallery/`,
  },
};

export default async function GalleryPage() {
  let galleryItems: { id: string; src: string; caption: string; category?: string }[] = [];

  // Method 1: Query MongoDB Atlas
  try {
    await connectToDatabase();
    const dbImages = await GalleryImage.find({}, "imageUrl caption uploadedAt")
      .sort({ uploadedAt: -1 })
      .limit(100)
      .lean();

    if (dbImages && dbImages.length > 0) {
      galleryItems = dbImages.map((img: any) => ({
        id: img._id.toString(),
        src: img.imageUrl,
        caption: img.caption || "Safety Net Installation",
      }));
    }
  } catch (err) {
    console.warn("Gallery MongoDB fetch error/fallback:", err);
  }

  // Method 2: If MongoDB Atlas has no records or fails to connect, query Cloudinary API directly
  if (galleryItems.length === 0) {
    try {
      const cldRes = await cloudinary.api.resources({ max_results: 60 });
      if (cldRes && cldRes.resources && cldRes.resources.length > 0) {
        galleryItems = cldRes.resources.map((item: any) => {
          const basename = item.public_id.split("/").pop() || item.public_id;
          const cleanCaption = basename
            .replace(/\.[^/.]+$/, "")
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, (l: string) => l.toUpperCase());

          return {
            id: item.public_id,
            src: item.secure_url,
            caption: cleanCaption || "Safety Net Installation",
          };
        });
      }
    } catch (cldErr) {
      console.warn("Direct Cloudinary API fetch error:", cldErr);
    }
  }

  // Method 3: Fallback to initial service images if Cloudinary & DB are both empty
  if (galleryItems.length === 0) {
    const extraGalleries = [
      { slug: "pigeon-safety-nets", title: "Bird Spikes", base: "bird-spikes" },
      { slug: "apartment-safety-nets", title: "Car Parking Safety Nets", base: "car-parking-nets" },
      { slug: "balcony-safety-nets", title: "Terrace Cover Nets", base: "terrace-cover-nets" },
    ];
    galleryItems = [
      ...SERVICES.flatMap((service) =>
        (service.images && service.images.length > 0 ? service.images : [service.image]).map((imgSrc, idx) => ({
          id: `${service.slug}-${idx + 1}`,
          src: imgSrc,
          caption: `${service.title} installation in Coimbatore (Example ${idx + 1})`,
          category: service.slug,
        }))
      ),
      ...extraGalleries.flatMap((extra) =>
        ["", "-2", "-3"].map((suffix, idx) => ({
          id: `${extra.base}-${idx + 1}`,
          src: `/images/services/${extra.base}${suffix}.webp`,
          caption: `${extra.title} installation in Coimbatore (Example ${idx + 1})`,
          category: extra.slug,
        }))
      ),
    ];
  }

  const serviceCategories = SERVICES.map((s) => ({
    slug: s.slug,
    shortTitle: s.shortTitle,
    icon: s.icon,
  }));

  return (
    <>
      {/* Hero (DARK) */}
      <section data-theme="dark" className="section-dark relative overflow-hidden -mt-24 pt-32 md:pt-40 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <BreadcrumbNav
            items={[
              { label: "Home", href: "/" },
              { label: "Gallery", href: "/gallery/" },
            ]}
          />
          <h1 className="headline-display text-white mt-6 mb-4">
            Our Work Gallery
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl">
            Browse real installations by Kovai Safety Nets across Coimbatore homes, apartments, and businesses.
          </p>
        </div>
      </section>

      {/* Interactive Gallery with Instant Filters, Batch Loading, and Lightbox */}
      <GalleryClient items={galleryItems} services={serviceCategories} />

      {/* CTA (DARK) */}
      <section data-theme="dark" className="section-dark py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="headline-section text-white mb-3">
            Want a Similar Installation?
          </h2>
          <p className="text-slate-300 mb-6 text-sm sm:text-base">
            Call us for a free site visit and quote across Coimbatore.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={PHONE_URL} className="btn-primary-dark text-xs sm:text-sm">
              📞 Call Now
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark text-xs sm:text-sm"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
