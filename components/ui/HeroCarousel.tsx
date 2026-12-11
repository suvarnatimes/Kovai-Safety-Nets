"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const HERO_SLIDES = [
  {
    src: "/images/services/balcony-safety-nets-2.webp",
    alt: "Balcony safety net installation for apartments in Coimbatore",
    title: "Balcony Safety Nets",
    subtitle: "100% UV-Stabilised Nylon Mesh",
  },
  {
    src: "/images/services/balcony-invisible-grills-2.webp",
    alt: "Stainless steel invisible grill installation in Coimbatore",
    title: "Invisible Grills",
    subtitle: "SS 316 Marine Grade Cables",
  },
  {
    src: "/images/services/pigeon-safety-nets-2.webp",
    alt: "Pigeon safety net installation for balconies in Coimbatore",
    title: "Pigeon Safety Nets",
    subtitle: "Humane Bird Exclusion Mesh",
  },
  {
    src: "/images/services/pet-safety-nets-2.webp",
    alt: "Pet safety net for cats and dogs in Coimbatore",
    title: "Pet Safety Nets",
    subtitle: "Cat & Dog Escape-Proof Nets",
  },
  {
    src: "/images/services/child-safety-nets-2.webp",
    alt: "Child safety net installation on balcony in Coimbatore",
    title: "Child Safety Nets",
    subtitle: "Fine Mesh Fall Protection",
  },
  {
    src: "/images/services/staircase-safety-nets-2.webp",
    alt: "Staircase safety net installation in Coimbatore",
    title: "Staircase Safety Nets",
    subtitle: "Duplex & Villa Fall Protection",
  },
  {
    src: "/images/services/apartment-safety-nets-3.webp",
    alt: "Comprehensive apartment and shaft safety nets in Coimbatore",
    title: "Apartment Safety Nets",
    subtitle: "Society Wide Netting Solutions",
  },
  {
    src: "/images/services/sports-safety-nets-2.webp",
    alt: "Sports and cricket turf netting in Coimbatore",
    title: "Sports Safety Nets",
    subtitle: "High-Impact Turf & Practice Nets",
  },
  {
    src: "/images/services/cloth-hangers-2.webp",
    alt: "Ceiling mounted dry clothes hanger in Coimbatore",
    title: "Dry Clothes Hangers",
    subtitle: "Pulley-Operated Ceiling Systems",
  },
  {
    src: "/images/services/bird-spikes-2.webp",
    alt: "Anti-bird spikes installation on ledges in Coimbatore",
    title: "Bird Spikes",
    subtitle: "Weatherproof Polycarbonate & SS",
  },
  {
    src: "/images/services/car-parking-nets-2.webp",
    alt: "Car parking safety net installation in Coimbatore",
    title: "Car Parking Nets",
    subtitle: "Vehicle & Shade Protection",
  },
  {
    src: "/images/services/terrace-cover-nets-2.webp",
    alt: "Terrace cover and monkey protection net in Coimbatore",
    title: "Terrace Cover Nets",
    subtitle: "Full Open-Area Protection",
  },
];

interface HeroCarouselProps {
  mode: "horizontal" | "vertical";
}

export default function HeroCarousel({ mode }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const total = HERO_SLIDES.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 2800);
    return () => clearInterval(timer);
  }, [total]);

  // 3D Horizontal Cover Flow (Mobile)
  const getHorizontalStyle = (index: number) => {
    let offset = index - active;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const absOffset = Math.abs(offset);
    if (absOffset > 2) {
      return {
        opacity: 0,
        pointerEvents: "none" as const,
        transform: "perspective(800px) rotateY(0deg) translateX(0) scale(0)",
        zIndex: 0,
      };
    }

    const sign = offset < 0 ? -1 : offset > 0 ? 1 : 0;

    if (offset === 0) {
      return {
        transform: "perspective(800px) rotateY(0deg) translateX(0) scale(1)",
        opacity: 1,
        zIndex: 10,
        filter: "brightness(1) drop-shadow(0 20px 35px rgba(0,0,0,0.65))",
      };
    }

    if (absOffset === 1) {
      return {
        transform: `perspective(800px) rotateY(${sign * -48}deg) translateX(${sign * 62}%) scale(0.82)`,
        opacity: 0.75,
        zIndex: 7,
        filter: "brightness(0.55)",
      };
    }

    return {
      transform: `perspective(800px) rotateY(${sign * -62}deg) translateX(${sign * 95}%) scale(0.65)`,
      opacity: 0.35,
      zIndex: 4,
      filter: "brightness(0.35)",
    };
  };

  // 3D Vertical Cover Flow (Desktop)
  const getVerticalStyle = (index: number) => {
    let offset = index - active;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const absOffset = Math.abs(offset);
    if (absOffset > 2) {
      return {
        opacity: 0,
        pointerEvents: "none" as const,
        transform: "perspective(1000px) rotateX(0deg) translateY(0) scale(0)",
        zIndex: 0,
      };
    }

    const sign = offset < 0 ? -1 : offset > 0 ? 1 : 0;

    if (offset === 0) {
      return {
        transform: "perspective(1000px) rotateX(0deg) translateY(0) scale(1)",
        opacity: 1,
        zIndex: 10,
        filter: "brightness(1) drop-shadow(0 25px 45px rgba(0,0,0,0.7))",
      };
    }

    if (absOffset === 1) {
      return {
        transform: `perspective(1000px) rotateX(${sign * 42}deg) translateY(${sign * 55}%) scale(0.84)`,
        opacity: 0.72,
        zIndex: 7,
        filter: "brightness(0.5)",
      };
    }

    return {
      transform: `perspective(1000px) rotateX(${sign * 58}deg) translateY(${sign * 88}%) scale(0.68)`,
      opacity: 0.3,
      zIndex: 4,
      filter: "brightness(0.3)",
    };
  };

  if (mode === "horizontal") {
    return (
      <div className="relative w-full h-[230px] sm:h-[260px] flex items-center justify-center overflow-hidden py-2">
        <div className="relative w-full h-full flex items-center justify-center">
          {HERO_SLIDES.map((slide, i) => {
            const style = getHorizontalStyle(i);
            const isActive = i === active;

            return (
              <div
                key={i}
                className="absolute w-[80%] max-w-[340px] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ease-out border border-white/20 bg-slate-900"
                style={{
                  ...style,
                  transformStyle: "preserve-3d",
                }}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="350px"
                  className="object-cover"
                  priority={i === 0}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex flex-col justify-end p-3 sm:p-4">
                  {isActive && (
                    <div className="animate-fade-up">
                      <span className="text-[10px] sm:text-xs font-extrabold text-orange-400 uppercase tracking-widest block mb-0.5">
                        {slide.title}
                      </span>
                      <p className="text-xs text-white/90 font-medium truncate">
                        {slide.subtitle}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[440px] flex items-center justify-center overflow-hidden py-4">
      <div className="relative w-full h-full flex items-center justify-center">
        {HERO_SLIDES.map((slide, i) => {
          const style = getVerticalStyle(i);
          const isActive = i === active;

          return (
            <div
              key={i}
              className="absolute w-[90%] max-w-[460px] aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 ease-out border border-white/20 bg-slate-900"
              style={{
                ...style,
                transformStyle: "preserve-3d",
              }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="460px"
                className="object-cover"
                priority={i === 0}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-5">
                {isActive && (
                  <div className="bg-black/50 backdrop-blur-md rounded-2xl p-4 border border-white/15 max-w-xs animate-fade-up">
                    <span className="inline-block px-2.5 py-0.5 bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider rounded-md mb-1">
                      ⭐ Kovai Safety Nets
                    </span>
                    <h3 className="text-base font-bold text-white mb-0.5">
                      {slide.title}
                    </h3>
                    <p className="text-xs text-blue-200">{slide.subtitle}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute top-2 right-2 bg-orange-500 rounded-2xl p-3 shadow-2xl text-white text-center rotate-3 pointer-events-none z-20">
        <p className="text-2xl font-black leading-none">10+</p>
        <p className="text-[10px] font-bold uppercase tracking-wider">Years Trust</p>
      </div>
    </div>
  );
}
