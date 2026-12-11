"use client";

import { useState } from "react";
import { BUSINESS, PHONE_URL, WHATSAPP_URL } from "@/lib/constants";

interface LeadFormProps {
  heading?: string;
  subheading?: string;
  formId?: string;
  serviceOptions?: string[];
  source?: string;
}

export default function LeadForm({
  heading = "Get a Free Quote",
  subheading = "Fill in your details and our safety specialist will call you back within 30 minutes.",
  formId = "lead-form",
  serviceOptions,
  source = "lead_form",
}: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    locality: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const services = serviceOptions ?? [
    "Balcony Safety Nets",
    "Pigeon Safety Nets",
    "Balcony Invisible Grills",
    "Staircase Safety Nets",
    "Apartment Safety Nets",
    "Cricket / Sports Turf Nets",
    "Duct Area Safety Nets",
    "Pet Safety Nets",
    "Child Safety Nets",
    "Monkey Safety Nets",
    "Coconut Tree Safety Nets",
    "Cloth Drying Hangers",
    "Other / Not sure",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          locality: formData.locality,
          service: formData.service,
          notes: formData.message,
          source: `${source}_${formId}`,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to submit your quote request.");
      }

      setIsSubmitted(true);

      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "quote_form_submit", {
          event_category: "lead_generation",
          event_label: heading,
        });
      }
    } catch (err: any) {
      setErrorMessage(
        err.message || "Something went wrong. Please call us directly at 7708414857."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhoneClick = () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "click_to_call", {
        event_category: "contact",
        event_label: `lead_form_${formId}`,
      });
    }
  };

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "whatsapp_click", {
        event_category: "contact",
        event_label: `lead_form_${formId}`,
      });
    }
  };

  const whatsappQuoteUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `Hi Kovai Safety Nets! My name is ${formData.name || "Customer"}. I need a quote for ${
      formData.service || "Safety Nets"
    } in ${formData.locality || "Coimbatore"}. Can you share pricing and free site visit slots?`
  )}`;

  return (
    <div aria-labelledby={`${formId}-heading`}>
      <h2
        id={`${formId}-heading`}
        className="text-2xl md:text-3xl font-bold text-white mb-2"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {heading}
      </h2>
      <p className="text-sm mb-6" style={{ color: "var(--dark-text-secondary)" }}>
        {subheading}
      </p>

      {/* WhatsApp Fast Quote Banner */}
      <div className="mb-6 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">📸</span>
          <div className="text-xs">
            <span className="font-semibold text-emerald-300 block">Want a quote in 15 mins?</span>
            <span className="text-slate-300">Send a photo of your balcony on WhatsApp</span>
          </div>
        </div>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppClick}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shrink-0 transition"
        >
          Send Photo
        </a>
      </div>

      {isSubmitted ? (
        <div className="rounded-2xl bg-emerald-900/30 border border-emerald-500/40 p-6 text-center space-y-4 animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>
          <h3 className="text-xl font-bold text-white">Quotation Request Received!</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Thank you <strong className="text-white">{formData.name}</strong>. Our Coimbatore technician has received your request for{" "}
            <strong className="text-orange-300">{formData.service}</strong> in{" "}
            <strong className="text-white">{formData.locality}</strong> and will call you at{" "}
            <strong className="text-white">{formData.phone}</strong> within 30 minutes.
          </p>

          <div className="pt-2">
            <a
              href={whatsappQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition shadow-lg"
            >
              <span>💬 Confirm on WhatsApp &amp; Send Photo</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({ name: "", phone: "", locality: "", service: "", message: "" });
            }}
            className="text-xs text-slate-400 hover:text-white underline pt-2 block mx-auto transition"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form id={formId} onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-200 text-xs">
              {errorMessage}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${formId}-name`} className="block text-xs font-semibold text-slate-300 mb-1">
                Your Name <span className="text-orange-400" aria-label="required">*</span>
              </label>
              <input
                type="text"
                id={`${formId}-name`}
                name="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="E.g. Priya Sharma"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-orange-400 transition"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor={`${formId}-phone`} className="block text-xs font-semibold text-slate-300 mb-1">
                Phone Number <span className="text-orange-400" aria-label="required">*</span>
              </label>
              <input
                type="tel"
                id={`${formId}-phone`}
                name="phone"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="E.g. 9876543210"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-orange-400 transition"
                autoComplete="tel"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${formId}-locality`} className="block text-xs font-semibold text-slate-300 mb-1">
              Your Area / Locality <span className="text-orange-400" aria-label="required">*</span>
            </label>
            <input
              type="text"
              id={`${formId}-locality`}
              name="locality"
              required
              value={formData.locality}
              onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
              placeholder="E.g. RS Puram, Saravanampatti, Peelamedu"
              className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-orange-400 transition"
            />
          </div>

          <div>
            <label htmlFor={`${formId}-service`} className="block text-xs font-semibold text-slate-300 mb-1">
              Service Needed <span className="text-orange-400" aria-label="required">*</span>
            </label>
            <select
              id={`${formId}-service`}
              name="service"
              required
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full rounded-xl bg-slate-900 border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-400 transition cursor-pointer"
            >
              <option value="">Select a service…</option>
              {services.map((s) => (
                <option key={s} value={s} className="bg-slate-900 text-white">
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${formId}-message`} className="block text-xs font-semibold text-slate-300 mb-1">
              Additional Details (Optional)
            </label>
            <textarea
              id={`${formId}-message`}
              name="message"
              rows={2}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="E.g. 2 balconies on 5th floor, pigeon issue, need invisible grills…"
              className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-orange-400 transition resize-none"
            />
          </div>

          <button
            type="submit"
            id={`${formId}-submit`}
            disabled={isSubmitting}
            className="btn-primary-dark w-full py-4 text-base font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting Request…" : "📋 Request Free Quote & Site Visit"}
          </button>

          <p className="text-xs text-center pt-2" style={{ color: "var(--dark-text-tertiary)" }}>
            Direct Contact:{" "}
            <a
              href={PHONE_URL}
              onClick={handlePhoneClick}
              style={{ color: "var(--accent)" }}
              className="font-semibold hover:underline"
            >
              📞 {BUSINESS.phone}
            </a>{" "}
            ·{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="text-emerald-400 font-semibold hover:underline"
            >
              💬 WhatsApp
            </a>
          </p>
        </form>
      )}
    </div>
  );
}
