"use client";

import { useState, useMemo } from "react";
import { BUSINESS, PHONE_URL, WHATSAPP_URL } from "@/lib/constants";
import LeadForm from "./LeadForm";

interface NetOption {
  id: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  description: string;
  warranty: string;
  material: string;
  popular?: boolean;
}

const NET_OPTIONS: NetOption[] = [
  {
    id: "balcony-safety-nets",
    name: "Balcony Safety Nets",
    minPrice: 18,
    maxPrice: 32,
    description: "UV-stabilized virgin nylon net preventing child and pet falls from high-rise balconies.",
    warranty: "5 Years",
    material: "1.2mm - 2.5mm HDPE Garware Nylon",
    popular: true,
  },
  {
    id: "pigeon-safety-nets",
    name: "Pigeon & Anti-Bird Nets",
    minPrice: 16,
    maxPrice: 28,
    description: "Translucent monofilament bird exclusion netting. Blocks pigeons without darkening rooms.",
    warranty: "3 - 5 Years",
    material: "0.8mm - 1.2mm Monofilament Nylon",
    popular: true,
  },
  {
    id: "invisible-grills",
    name: "SS 316 Marine Invisible Grills",
    minPrice: 130,
    maxPrice: 180,
    description: "High-tensile stainless steel invisible cables. Complete safety with 100% unobstructed view.",
    warranty: "5 Years Structural",
    material: "Grade 316 Marine SS with Teflon Membrane",
    popular: true,
  },
  {
    id: "child-safety-nets",
    name: "Child Fall Protection Nets",
    minPrice: 22,
    maxPrice: 35,
    description: "Double-reinforced high load capacity mesh built specifically for curious toddlers.",
    warranty: "5 Years",
    material: "Heavy-duty 2.5mm Braided Nylon",
  },
  {
    id: "pet-safety-nets",
    name: "Pet & Cat Balcony Nets",
    minPrice: 20,
    maxPrice: 34,
    description: "Bite-resistant and claw-proof netting protecting cats and dogs from balcony jumps.",
    warranty: "5 Years",
    material: "Scratch-resistant Nylon Mesh",
  },
  {
    id: "cricket-sports-nets",
    name: "Cricket & Sports Turf Nets",
    minPrice: 18,
    maxPrice: 28,
    description: "High-impact ball stoppage netting for terraces, box cricket turfs, and school grounds.",
    warranty: "3 Years",
    material: "Impact-tested Polyethylene / Nylon",
  },
  {
    id: "coconut-tree-nets",
    name: "Coconut Tree Fall Nets",
    minPrice: 18,
    maxPrice: 26,
    description: "Sturdy canopy nets preventing falling coconuts from damaging cars, roofs, and people.",
    warranty: "3 Years",
    material: "Heavy-duty Weatherproof Braided Net",
  },
  {
    id: "duct-area-nets",
    name: "Duct Area Building Shaft Nets",
    minPrice: 16,
    maxPrice: 26,
    description: "Encloses internal building duct shafts to stop pigeons, foul smells, and waste buildup.",
    warranty: "5 Years",
    material: "UV-treated HDPE Net",
  },
];

export default function PricingCalculator() {
  const [selectedNetId, setSelectedNetId] = useState<string>("balcony-safety-nets");
  const [calculationMode, setCalculationMode] = useState<"dimensions" | "area">("dimensions");
  const [width, setWidth] = useState<number>(15);
  const [height, setHeight] = useState<number>(8);
  const [directArea, setDirectArea] = useState<number>(120);
  const [balconyCount, setBalconyCount] = useState<number>(1);
  const [showLeadForm, setShowLeadForm] = useState<boolean>(false);

  const selectedNet = useMemo(() => {
    return NET_OPTIONS.find((n) => n.id === selectedNetId) || NET_OPTIONS[0];
  }, [selectedNetId]);

  const totalArea = useMemo(() => {
    if (calculationMode === "dimensions") {
      return Math.max(1, width * height * balconyCount);
    }
    return Math.max(1, directArea * balconyCount);
  }, [calculationMode, width, height, directArea, balconyCount]);

  const estimatedMin = useMemo(() => {
    return Math.round(totalArea * selectedNet.minPrice);
  }, [totalArea, selectedNet.minPrice]);

  const estimatedMax = useMemo(() => {
    return Math.round(totalArea * selectedNet.maxPrice);
  }, [totalArea, selectedNet.maxPrice]);

  const whatsappInquiryUrl = useMemo(() => {
    const msg = `Hi Kovai Safety Nets! I used your online calculator:
Service: ${selectedNet.name}
Total Area: ${totalArea} sq.ft (${balconyCount} unit${balconyCount > 1 ? "s" : ""})
Estimated Cost: ₹${estimatedMin.toLocaleString("en-IN")} - ₹${estimatedMax.toLocaleString("en-IN")}

Please confirm availability and schedule a free site visit in Coimbatore.`;
    return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [selectedNet, totalArea, balconyCount, estimatedMin, estimatedMax]);

  return (
    <div className="w-full bg-[#111622] border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="pill-badge-dark inline-flex mb-3">
            <span className="text-emerald-400">⚡</span> Instant Price Estimator
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Calculate Safety Net Installation Cost in Coimbatore
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Transparent pricing based on real square footage. Includes free site visit, SS 304 hardware, and certified fitting.
          </p>
        </div>

        {/* Step 1: Select Net Type */}
        <div className="mb-8">
          <label className="block text-xs uppercase tracking-wider font-bold text-slate-300 mb-3">
            1. Select Safety Solution
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {NET_OPTIONS.map((net) => {
              const isSelected = net.id === selectedNetId;
              return (
                <button
                  key={net.id}
                  type="button"
                  onClick={() => setSelectedNetId(net.id)}
                  className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between ${
                    isSelected
                      ? "bg-orange-500/15 border-orange-500 text-white shadow-lg"
                      : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm sm:text-base text-white">
                      {net.name}
                    </span>
                    {net.popular && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500 text-white font-bold shrink-0">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-orange-400 font-semibold">
                    ₹{net.minPrice} – ₹{net.maxPrice} / sq.ft
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Dimensions */}
        <div className="mb-8 p-6 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <label className="text-xs uppercase tracking-wider font-bold text-slate-300">
              2. Enter Dimensions or Square Footage
            </label>
            <div className="flex rounded-lg bg-black/40 p-1 border border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setCalculationMode("dimensions")}
                className={`px-3 py-1 rounded-md transition ${
                  calculationMode === "dimensions"
                    ? "bg-orange-500 text-white font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                By Length × Height
              </button>
              <button
                type="button"
                onClick={() => setCalculationMode("area")}
                className={`px-3 py-1 rounded-md transition ${
                  calculationMode === "area"
                    ? "bg-orange-500 text-white font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                By Total Sq. Ft
              </button>
            </div>
          </div>

          {calculationMode === "dimensions" ? (
            <div className="grid sm:grid-cols-2 gap-5 mb-4">
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                  <span>Width / Length (Feet)</span>
                  <span className="font-bold text-white text-sm">{width} ft</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="50"
                  step="1"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>4 ft</span>
                  <span>50 ft</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                  <span>Height (Feet)</span>
                  <span className="font-bold text-white text-sm">{height} ft</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="20"
                  step="1"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>3 ft</span>
                  <span>20 ft</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-4">
              <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                <span>Total Approximate Area</span>
                <span className="font-bold text-white text-sm">{directArea} sq.ft</span>
              </div>
              <input
                type="range"
                min="30"
                max="1000"
                step="10"
                value={directArea}
                onChange={(e) => setDirectArea(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>30 sq.ft</span>
                <span>1,000 sq.ft</span>
              </div>
            </div>
          )}

          {/* Number of balconies/openings */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-300">
              Number of Balconies / Windows:
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setBalconyCount(Math.max(1, balconyCount - 1))}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition"
              >
                -
              </button>
              <span className="text-white font-bold text-sm w-5 text-center">
                {balconyCount}
              </span>
              <button
                type="button"
                onClick={() => setBalconyCount(balconyCount + 1)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Step 3: Estimated Calculation Display */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-orange-950/40 via-slate-900 to-slate-950 border-2 border-orange-500/40 shadow-xl mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs uppercase tracking-wider text-orange-400 font-bold block mb-1">
                Estimated Price Range
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                ₹{estimatedMin.toLocaleString("en-IN")}{" "}
                <span className="text-slate-400 text-2xl font-normal">–</span>{" "}
                ₹{estimatedMax.toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Based on <strong className="text-slate-200">{totalArea} sq.ft</strong> total mesh coverage
              </p>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <div className="text-xs text-slate-400">
                Material: <span className="text-white font-medium">{selectedNet.material}</span>
              </div>
              <div className="text-xs text-slate-400">
                Warranty: <span className="text-emerald-400 font-bold">{selectedNet.warranty}</span>
              </div>
              <div className="text-xs text-slate-400">
                Site Visit: <span className="text-emerald-400 font-bold">100% Free</span>
              </div>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm text-center flex items-center justify-center gap-2 transition shadow-lg"
            >
              <span>💬 Lock Rate on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setShowLeadForm(!showLeadForm)}
              className="py-3.5 px-4 rounded-xl btn-primary-dark font-bold text-sm text-center flex items-center justify-center gap-2"
            >
              <span>📋 {showLeadForm ? "Close Form" : "Book Free Inspection"}</span>
            </button>
          </div>
        </div>

        {/* Expandable Lead Form */}
        {showLeadForm && (
          <div className="p-6 rounded-2xl bg-slate-900 border border-white/20 animate-fade-in mb-8">
            <LeadForm
              heading="Book Free On-Site Measurement in Coimbatore"
              subheading={`Our technician will visit your location to measure ${totalArea} sq.ft and confirm exact pricing with zero obligation.`}
              formId="calculator-lead-form"
              source="pricing_calculator"
            />
          </div>
        )}

        {/* Benefits Footnote */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs text-slate-300">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="block text-lg mb-1">🔍</span>
            <span>Free On-Site Inspection</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="block text-lg mb-1">🔩</span>
            <span>SS 304/316 Hardware</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="block text-lg mb-1">⏱️</span>
            <span>2-Hour Rapid Fitting</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="block text-lg mb-1">🛡️</span>
            <span>5-Year UV Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
}
