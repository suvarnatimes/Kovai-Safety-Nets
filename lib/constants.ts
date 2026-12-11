export const BUSINESS = {
  name: "Kovai Safety Nets",
  legalName: "Kovai Safety Nets",
  description:
    "Leading safety net installation services in Coimbatore, Tamil Nadu. Specializing in pigeon safety nets, balcony safety nets, SS 316 invisible grills, child fall protection, pet safety nets, coconut tree nets, and sports nets with same-day site visits & 5-year warranty.",
  phone: "7708414857",
  phoneE164: "+917708414857",
  whatsappNumber: "917708414857",
  whatsappMessage:
    "Hi! I'm interested in your safety net installation services in Coimbatore. Please share a free quotation.",
  email: "kovaisafetynets@gmail.com",
  address: {
    streetAddress: "Coimbatore",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641001",
    addressCountry: "IN",
  },
  geo: {
    latitude: "11.0168",
    longitude: "76.9558",
  },
  url: "https://www.kovaisafetynets.in",
  logo: "/images/logo.svg",
  openingHours: ["Mo-Sa 08:00-20:00", "Su 09:00-18:00"],
  openingHoursDisplay: {
    "Monday – Saturday": "8:00 AM – 8:00 PM",
    Sunday: "9:00 AM – 6:00 PM",
  },
  socialLinks: [],
  areaServed: [
    "Coimbatore",
    "RS Puram",
    "Saibaba Colony",
    "Gandhipuram",
    "Peelamedu",
    "Singanallur",
    "Vadavalli",
    "Saravanampatti",
    "Kalapatti",
    "Keeranatham",
    "Kovaipudur",
    "Thudiyalur",
    "Ganapathy",
    "Ramanathapuram",
    "Kuniyamuthur",
    "Sundarapuram",
    "Hope College",
    "Town Hall",
    "Ondipudur",
    "Pollachi",
    "Sulur",
  ],
  priceRange: "₹18 - ₹180 per sq ft",
} as const;

export const WHATSAPP_URL = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
  BUSINESS.whatsappMessage
)}`;

export const PHONE_URL = `tel:${BUSINESS.phone}`;

export const SITE_URL = BUSINESS.url;
