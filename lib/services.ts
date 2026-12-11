export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  longDescription: string;
  benefits: string[];
  materials: { name: string; detail: string }[];
  installationSteps: { step: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  image: string;
  images?: string[];
  icon: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "balcony-safety-nets",
    title: "Balcony Safety Nets",
    shortTitle: "Balcony Safety Nets",
    tagline: "Protect your loved ones from balcony falls",
    description:
      "High-quality nylon safety nets installed on balconies to prevent accidental falls of children, pets, and adults in apartments and houses across Coimbatore.",
    longDescription:
      "Balcony safety nets are one of our most requested services in Coimbatore. Our UV-stabilised nylon nets are tensioned tightly across your balcony opening, making them virtually invisible from the street while providing a robust barrier that can support significant impact loads. Whether you live on the 2nd floor or the 20th, our certified installers anchor the net frame securely into the wall and slab — no drilling into tiles. We offer custom sizing for any balcony shape, including L-shaped, curved, and extended balconies.",
    benefits: [
      "Prevents accidental falls of children and elderly",
      "Keeps pets safe and contained on the balcony",
      "UV-stabilised nets resist sun bleaching for 5+ years",
      "Transparent mesh — does not block light or views",
      "Rust-proof stainless steel frame and hooks",
      "Easy removable design for deep cleaning",
      "Pigeons and birds kept out naturally",
    ],
    materials: [
      {
        name: "HDPE Nylon Net",
        detail: "High-density polyethylene, UV-stabilised, 1.2 mm thickness",
      },
      {
        name: "Stainless Steel Hooks & Eye Bolts",
        detail: "Grade 304 SS, corrosion-resistant, load-tested",
      },
      {
        name: "Nylon Rope Border",
        detail: "6 mm braided nylon rope border for a clean finished edge",
      },
    ],
    installationSteps: [
      {
        step: "Site Survey",
        detail:
          "We measure the balcony opening precisely and assess anchor points.",
      },
      {
        step: "Frame Anchoring",
        detail:
          "Stainless steel eye bolts are installed at measured intervals into the wall and slab.",
      },
      {
        step: "Net Tensioning",
        detail:
          "The pre-cut net is laced tightly into the frame, eliminating any sag.",
      },
      {
        step: "Quality Inspection",
        detail:
          "We test pull-strength at multiple points and hand over a completion certificate.",
      },
    ],
    faqs: [
      {
        question: "How long does balcony safety net installation take?",
        answer:
          "A standard single balcony takes 1–2 hours. Larger or multi-balcony apartments may take 3–4 hours.",
      },
      {
        question: "Will the net damage my tiles or wall paint?",
        answer:
          "No. We drill only into the concrete wall or slab edges, avoiding tiles. Holes are sealed with weatherproof sealant after installation.",
      },
      {
        question: "What is the warranty on balcony safety nets?",
        answer:
          "We provide a 1-year installation warranty and our UV-stabilised nets carry a 3-year manufacturer warranty.",
      },
      {
        question: "Can the net be removed temporarily?",
        answer:
          "Yes. The net is designed with a lace-and-hook system that allows removal and re-installation in under 30 minutes.",
      },
      {
        question: "What colours are available?",
        answer:
          "We offer nets in black, white, dark green, and transparent. Black is the most popular as it blends with shadows.",
      },
    ],
    image: "/images/services/balcony-safety-nets.webp",
    images: [
      "/images/services/balcony-safety-nets.webp",
      "/images/services/balcony-safety-nets-2.webp",
      "/images/services/balcony-safety-nets-3.webp",
    ],
    icon: "🏠",
    metaTitle: "Balcony Safety Nets in Coimbatore | Child & Pet Fall Protection | 7708414857",
    metaDescription:
      "Certified balcony safety net installation in Coimbatore. UV-stabilised nylon nets for child, pet & elderly fall prevention. Free measurement & 5-year warranty. Call 7708414857.",
    keywords: [
      "balcony safety nets Coimbatore",
      "balcony net installation Coimbatore",
      "safety nets for balcony",
      "child balcony safety nets Coimbatore",
      "apartment balcony netting Kovai",
      "balcony safety net price per sq ft Coimbatore",
    ],
  },
  {
    slug: "pigeon-safety-nets",
    title: "Pigeon Safety Nets",
    shortTitle: "Pigeon Nets",
    tagline: "Protect your balconies, AC units & windows from bird nuisance",
    description:
      "Professional pigeon safety net installation in Coimbatore. UV-stabilised transparent copolymer nets to permanently exclude pigeons and birds from apartment balconies and ducts.",
    longDescription:
      "Pigeons roosting on apartment balconies, AC outdoor compressors, and window ledges are one of the most frustrating hygiene and health hazards for Coimbatore residents. Pigeon droppings carry harmful pathogens like histoplasmosis and psittacosis, while acidic droppings cause permanent paint and masonry discoloration. Kovai Safety Nets provides professional, zero-damage pigeon safety net installations across Coimbatore. Our UV-stabilised copolymer nylon nets are virtually invisible, humane (100% bird-safe), weather-resistant, and installed with stainless steel anchor hooks that do not crack your tiles or plaster. Keep your home hygienic, odor-free, and bird-nuisance free with our guaranteed solutions.",
    benefits: [
      "100% permanent pigeon & bird exclusion without harming birds",
      "UV-stabilised transparent copolymer mesh — completely unobtrusive view",
      "Eliminates respiratory allergens, pigeon mites, and unpleasant droppings",
      "Marine-grade SS 304 anchor hooks — zero rust or wall damage",
      "Protects AC outdoor units, balconies, and duct shafts from nesting",
      "Withstands harsh Coimbatore sun and heavy monsoon downpours",
      "5-Year UV Manufacturer Warranty & Free Same-Day Site Inspection",
    ],
    materials: [
      {
        name: "Garware UV-Stabilised Copolymer Net",
        detail: "0.8mm to 1.2mm thickness, 25mm to 30mm square mesh, translucent/black",
      },
      {
        name: "SS 304 Grade Eye Hooks",
        detail: "Corrosion-proof anchor fixtures with heavy-duty nylon rawl plugs",
      },
      {
        name: "4mm Braided Border Rope",
        detail: "UV-coated nylon border rope for taut perimeter tension",
      },
    ],
    installationSteps: [
      {
        step: "Balcony & Opening Survey",
        detail: "Precise dimension measurement and identification of bird roosting points.",
      },
      {
        step: "Perimeter Anchor Fitting",
        detail: "Drilling precision anchor holes every 12 inches using concrete bits with zero tile cracking.",
      },
      {
        step: "Custom Mesh Lacing",
        detail: "Cutting net to exact dimensions and threading through high-tension border rope.",
      },
      {
        step: "Tensioning & Finishing",
        detail: "Securing net tautly so no bird entry gap remains, leaving balcony spotless.",
      },
    ],
    faqs: [
      {
        question: "Why are pigeon safety nets essential in Coimbatore apartments?",
        answer:
          "Coimbatore's rapid high-rise growth in areas like Gandhipuram, Peelamedu, and RS Puram has driven pigeons to nest on apartment balconies. Pigeon droppings harbor fungal spores (histoplasmosis) and bird mites, making exclusion nets essential for family health and hygiene.",
      },
      {
        question: "Does the pigeon net block sunlight or mountain views?",
        answer:
          "No. Our copolymer nylon nets feature fine translucent mesh that is virtually invisible from 5 meters away, allowing 100% natural breeze and sunlight into your home.",
      },
      {
        question: "How long do pigeon safety nets last in Coimbatore weather?",
        answer:
          "Our UV-stabilised nets are rated for 5+ years of outdoor exposure without becoming brittle, sun-bleached, or tearing.",
      },
      {
        question: "Will pigeon nets harm or trap the birds?",
        answer:
          "No. Our nets act as a gentle physical barrier that harmlessly redirects pigeons away from roosting ledges. It is 100% humane and eco-friendly.",
      },
      {
        question: "What is the cost of pigeon safety net installation in Coimbatore?",
        answer:
          "Pricing typically ranges between ₹18 and ₹30 per square foot depending on balcony size and access height. We provide a free site inspection and instant quote across Coimbatore.",
      },
    ],
    image: "/images/services/pigeon-safety-nets.webp",
    images: [
      "/images/services/pigeon-safety-nets.webp",
      "/images/services/pigeon-safety-nets-2.webp",
      "/images/services/pigeon-safety-nets-3.webp",
    ],
    icon: "🕊️",
    metaTitle: "Pigeon Safety Nets in Coimbatore | Anti-Bird Balcony Nets | 7708414857",
    metaDescription:
      "Expert pigeon safety nets in Coimbatore for apartment balconies & AC units. UV-stabilised, translucent, 5-yr warranty. Free same-day visit. Call 7708414857.",
    keywords: [
      "pigeon safety nets Coimbatore",
      "balcony pigeon nets Coimbatore",
      "anti bird nets Coimbatore",
      "bird netting services Coimbatore",
      "pigeon control nets Kovai",
      "pigeon spikes Coimbatore",
      "bird protection nets for balcony",
    ],
  },
  {
    slug: "balcony-invisible-grills",
    title: "Balcony Invisible Grills",
    shortTitle: "Invisible Grills",
    tagline: "Modern protection with an unobstructed view",
    description:
      "Stainless steel cable invisible grills for balconies that provide strong security without blocking your view. Sleek, modern, and extremely durable.",
    longDescription:
      "Invisible grills use tensioned stainless steel cables run vertically or horizontally between top and bottom tracks, creating a nearly invisible barrier that is structurally superior to traditional iron grills. With a cable gap of just 75–100 mm, they meet all child safety standards while delivering a premium modern look that complements any apartment design. Kovai Safety Nets is one of the leading invisible grill installers in Coimbatore, serving residential and commercial clients.",
    benefits: [
      "Unobstructed panoramic views from your balcony",
      "Stronger than iron grills — 316-grade SS cables",
      "No rust, no paint, no maintenance required",
      "Child-safe: cable spacing complies with IS safety standards",
      "Increases property aesthetic and resale value",
      "Available in straight and curved rail profiles",
      "5-year structural warranty",
    ],
    materials: [
      {
        name: "SS 316 Wire Cables",
        detail: "Marine-grade 316 stainless steel, 3 mm diameter, 7×7 strand",
      },
      {
        name: "Aluminium Channel Track",
        detail:
          "Powder-coated aluminium top and bottom tracks, available in silver/black",
      },
      {
        name: "SS Turnbuckles",
        detail: "Stainless steel turnbuckles for precise cable tension adjustment",
      },
    ],
    installationSteps: [
      {
        step: "Measurement & Design",
        detail:
          "Precise measurements of height and width for track fabrication.",
      },
      {
        step: "Track Fixing",
        detail:
          "Aluminium tracks are anchored to top slab and floor with SS bolts.",
      },
      {
        step: "Cable Threading",
        detail:
          "Individual cables are threaded through track holes at 75 mm spacing.",
      },
      {
        step: "Tensioning & Finishing",
        detail:
          "Each cable is tensioned uniformly with turnbuckles; caps and covers are fitted.",
      },
    ],
    faqs: [
      {
        question: "Are invisible grills safe for children?",
        answer:
          "Yes. Our cable spacing of 75–100 mm prevents children from squeezing through, and each cable is rated for 300 kg tensile load.",
      },
      {
        question: "How do invisible grills differ from safety nets?",
        answer:
          "Invisible grills use rigid stainless steel cables and are permanent fixtures. Safety nets use flexible nylon and can be removed. Grills offer a cleaner aesthetic; nets offer full enclosure.",
      },
      {
        question: "Will invisible grills rust or corrode?",
        answer:
          "No. We use marine-grade SS 316 cables and powder-coated aluminium tracks — both are designed for outdoor use in humid climates.",
      },
      {
        question: "What is the price range for invisible grills in Coimbatore?",
        answer:
          "Pricing depends on balcony size and cable count. Contact us at 7708414857 for a free on-site measurement and quote.",
      },
    ],
    image: "/images/services/balcony-invisible-grills.webp",
    images: [
      "/images/services/balcony-invisible-grills.webp",
      "/images/services/balcony-invisible-grills-2.webp",
      "/images/services/balcony-invisible-grills-3.webp",
    ],
    icon: "🔒",
    metaTitle: "Invisible Grills Coimbatore | SS Balcony Grills",
    metaDescription:
      "Marine-grade SS 316 invisible grills for Coimbatore balconies. Modern, rust-free & child-safe with panoramic views. Call 7708414857.",
    keywords: [
      "invisible grills Coimbatore",
      "balcony invisible grills",
      "SS cable grills Coimbatore",
    ],
  },
  {
    slug: "staircase-safety-nets",
    title: "Staircase Safety Nets",
    shortTitle: "Staircase Nets",
    tagline: "Safe stairways for children and elderly",
    description:
      "Durable nylon safety nets installed along staircase banisters and open sides to prevent children and pets from falling through railings.",
    longDescription:
      "Open staircase railings are one of the most common accident spots in homes and apartment complexes. Our staircase safety nets are installed along the inner side of the banister and around any open voids, using a concealed stainless steel wire rope frame that is tensioned and fixed to the floor and ceiling. The net itself is fine-mesh nylon that is invisible from a few feet away yet strong enough to stop a toddler or pet from squeezing through. Ideal for duplex homes, villas, and apartment common staircases in Coimbatore.",
    benefits: [
      "Prevents toddlers from falling through stair railings",
      "Pets safely contained on their floor",
      "Fine mesh — does not affect airflow or light",
      "Minimal visual impact; net blends with railings",
      "Fast installation with minimal disruption",
      "Covers open risers and side voids",
      "Durable — handles impact without tearing",
    ],
    materials: [
      {
        name: "HDPE Net",
        detail: "0.8 mm thick high-density polyethylene, 25 mm × 25 mm mesh",
      },
      {
        name: "SS Wire Rope",
        detail: "3 mm SS 304 wire rope for the border frame",
      },
      {
        name: "Hook & Lace System",
        detail: "Stainless steel hooks with nylon lacing cord",
      },
    ],
    installationSteps: [
      {
        step: "Assessment",
        detail: "We map all open staircase sections and banister heights.",
      },
      {
        step: "Frame Installation",
        detail:
          "Wire rope is anchored at top, bottom, and intermediate points of the staircase.",
      },
      {
        step: "Net Fitting",
        detail: "Net is laced to wire rope frame and tensioned for zero sag.",
      },
      {
        step: "Edge Finishing",
        detail:
          "All exposed edges are covered with protective sleeves for a clean finish.",
      },
    ],
    faqs: [
      {
        question: "Can staircase nets be installed in apartments with marble railings?",
        answer:
          "Yes. We use non-invasive clamps for marble and glass railings to avoid drilling and damage.",
      },
      {
        question: "How do I clean the staircase safety net?",
        answer:
          "Simply wipe with a damp cloth. The net can also be removed, washed, and reinstalled in under an hour.",
      },
      {
        question: "Will the net sag over time?",
        answer:
          "No. We use a wire rope frame that maintains tension. The nylon net is attached under tension to prevent any sag.",
      },
    ],
    image: "/images/services/staircase-safety-nets.webp",
    images: [
      "/images/services/staircase-safety-nets.webp",
      "/images/services/staircase-safety-nets-2.webp",
      "/images/services/staircase-safety-nets-3.webp",
    ],
    icon: "🪜",
    metaTitle: "Staircase Safety Nets Coimbatore | Kovai Safety Nets",
    metaDescription:
      "Durable staircase safety net installation in Coimbatore for duplex homes & apartments. Banister void fall protection. Call 7708414857.",
    keywords: [
      "staircase safety nets Coimbatore",
      "staircase net installation",
      "banister safety net",
    ],
  },
  {
    slug: "apartment-safety-nets",
    title: "Apartment Safety Nets",
    shortTitle: "Apartment Nets",
    tagline: "Comprehensive apartment-wide safety net solutions",
    description:
      "Complete safety net installations for apartments covering balconies, windows, terraces, and common areas — one-stop solution for housing societies.",
    longDescription:
      "Apartment safety nets from Kovai Safety Nets offer a complete solution for housing complexes and multi-storey apartments in Coimbatore. We work directly with apartment associations and builders to cover all open areas — balconies, windows, terraces, swimming pool fencing, and play areas. Our team can handle bulk installations efficiently, offering discounted rates for full-complex projects. All installations comply with NBC (National Building Code) safety guidelines.",
    benefits: [
      "One vendor for the entire complex",
      "Bulk pricing for housing associations",
      "Covers balconies, windows, terraces, and common areas",
      "NBC-compliant installations",
      "Minimal disruption to residents",
      "Uniform appearance across the building facade",
      "Annual maintenance contracts available",
    ],
    materials: [
      {
        name: "UV-Stabilised HDPE Net",
        detail: "5-year UV warranty, available in multiple mesh sizes",
      },
      {
        name: "Galvanised Steel Frame",
        detail:
          "Hot-dip galvanised steel for long-term corrosion resistance on building exteriors",
      },
      {
        name: "SS Fasteners",
        detail: "Grade 304 stainless steel anchors, rated for 500 kg pull-out",
      },
    ],
    installationSteps: [
      {
        step: "Project Survey",
        detail:
          "Full building survey and floor-by-floor measurement of all open areas.",
      },
      {
        step: "Proposal & Approval",
        detail:
          "Detailed quotation with material specs submitted to the association committee.",
      },
      {
        step: "Phased Installation",
        detail:
          "Floor-by-floor installation with minimal corridor access requirements.",
      },
      {
        step: "Inspection & Handover",
        detail:
          "Final inspection of every unit and common area; completion report issued.",
      },
    ],
    faqs: [
      {
        question: "Do you offer group/bulk discounts for apartment complexes?",
        answer:
          "Yes. We offer significant discounts for housing association orders of 10 or more units. Contact us for a customised quote.",
      },
      {
        question: "Can you coordinate with our building management?",
        answer:
          "Absolutely. We work directly with facility managers and RWAs to schedule installation with minimum disruption to residents.",
      },
      {
        question: "Do you provide maintenance after installation?",
        answer:
          "Yes. We offer annual maintenance contracts (AMC) for apartment complexes covering inspection, repairs, and replacements.",
      },
    ],
    image: "/images/services/apartment-safety-nets.webp",
    images: [
      "/images/services/apartment-safety-nets.webp",
      "/images/services/apartment-safety-nets-2.webp",
      "/images/services/apartment-safety-nets-3.webp",
    ],
    icon: "🏢",
    metaTitle: "Apartment Safety Nets Coimbatore | Society Solutions",
    metaDescription:
      "Complete apartment safety net solutions for housing societies in Coimbatore. Balcony, duct & window nets at bulk rates. Call 7708414857.",
    keywords: [
      "apartment safety nets Coimbatore",
      "housing complex safety nets",
      "apartment net installation",
    ],
  },
  {
    slug: "sports-safety-nets",
    title: "Sports Safety Nets",
    shortTitle: "Sports Nets",
    tagline: "High-impact protection nets for sports grounds, courts & turfs",
    description:
      "Heavy-duty HDPE nylon sports safety nets for cricket practice nets, football turfs, volleyball courts, and sports complexes across Coimbatore.",
    longDescription:
      "Sports safety nets are essential for sports complexes, box cricket turfs, schools, colleges, and residential compounds in Coimbatore. Kovai Safety Nets provides custom-fitted, high-tensile sports netting systems designed to withstand powerful impacts from cricket balls, footballs, and tennis balls. Our nets prevent balls from straying into adjacent properties, roads, or windows, ensuring non-stop play and peace of mind. We offer UV-stabilised HDPE nets with reinforced border ropes, installed on robust galvanised steel pipe structures.",
    benefits: [
      "High impact resistance for cricket, football, and tennis",
      "UV-stabilised HDPE nets designed for outdoor weather",
      "Custom mesh sizes (25mm to 100mm) for different sports",
      "Heavy-duty galvanised steel frame & wire rope tensioning",
      "Protects surrounding vehicles, windows, and spectators",
      "Ideal for Box Cricket, Turf grounds, Schools & Apartment courts",
      "3-Year UV Manufacturer Warranty",
    ],
    materials: [
      {
        name: "High-Tenacity HDPE Net",
        detail: "UV-stabilised braided nylon/HDPE netting, 2 mm – 4 mm twine thickness",
      },
      {
        name: "Galvanised Steel Pole Structure",
        detail: "GI pipes & powder-coated frame posts engineered for high wind loads",
      },
      {
        name: "SS Wire Rope & Turnbuckles",
        detail: "Stainless steel border wire rope with turnbuckles for tight tensioning",
      },
    ],
    installationSteps: [
      {
        step: "Court Survey & Design",
        detail:
          "Precise measurement of court length, width, and height requirements.",
      },
      {
        step: "Frame & Pole Fixing",
        detail:
          "Galvanised steel poles anchored to concrete base foundations.",
      },
      {
        step: "Wire Cable Tensioning",
        detail:
          "Perimeter wire ropes threaded and tensioned with heavy-duty turnbuckles.",
      },
      {
        step: "Net Fitting & Handover",
        detail:
          "Sports net panels laced tightly to perimeter frame; impact pull test conducted.",
      },
    ],
    faqs: [
      {
        question: "Can sports nets withstand hard cricket ball impacts?",
        answer:
          "Yes. Our cricket practice nets use high-density braided HDPE twines engineered to absorb hard leather ball impacts without tearing.",
      },
      {
        question: "What mesh sizes are available for different sports?",
        answer:
          "We supply 25–40 mm mesh for cricket & golf practice, 50 mm for tennis/volleyball, and 80–100 mm mesh for football turfs.",
      },
      {
        question: "Do you install sports nets for apartment sports courts?",
        answer:
          "Yes. We regularly install sports perimeter nets for apartment complexes, gated communities, and box cricket turfs across Coimbatore.",
      },
    ],
    image: "/images/services/sports-safety-nets.webp",
    images: [
      "/images/services/sports-safety-nets.webp",
      "/images/services/sports-safety-nets-2.webp",
      "/images/services/sports-safety-nets-3.webp",
    ],
    icon: "⚽",
    metaTitle: "Sports Safety Nets Coimbatore | Turf & Cricket Nets",
    metaDescription:
      "Heavy-duty sports safety nets in Coimbatore for cricket practice, football turfs & sports complexes. UV-stabilised HDPE. Call 7708414857.",
    keywords: [
      "sports safety nets Coimbatore",
      "cricket practice nets Coimbatore",
      "turf safety nets",
      "sports ground nets",
    ],
  },
  {
    slug: "duct-area-safety-nets",
    title: "Duct Area Safety Nets",
    shortTitle: "Duct Area Nets",
    tagline: "Seal open building ducts safely and invisibly",
    description:
      "Safety nets for building ventilation shafts, air ducts, and open duct areas to prevent accidents and keep birds and rodents out.",
    longDescription:
      "Open duct shafts in apartment buildings and commercial properties are a major safety hazard — both for residents who may accidentally fall in and for pest infiltration. Kovai Safety Nets installs custom-fitted safety nets across the top of duct openings using a lightweight aluminium frame anchored to the duct walls. Our nets are UV-stabilised and weatherproof, designed to last outdoors even in rain and sun without sagging. We serve housing complexes and commercial properties across Coimbatore.",
    benefits: [
      "Prevents accidental falls into open duct shafts",
      "Keeps birds, rodents, and pigeons out of ducts",
      "Lightweight aluminium frame — no structural load on duct walls",
      "Weatherproof UV-stabilised net lasts 5+ years",
      "Improves hygiene and air quality in apartment ducts",
      "Fast installation — typically completed in a few hours per duct",
      "Available in custom sizes for any duct dimension",
    ],
    materials: [
      {
        name: "HDPE Fine Mesh Net",
        detail:
          "20 mm × 20 mm fine mesh to exclude birds while allowing airflow",
      },
      {
        name: "Aluminium Frame",
        detail: "Lightweight powder-coated aluminium channel frame",
      },
      {
        name: "SS Expansion Bolts",
        detail: "Stainless steel expansion anchors for duct wall fixing",
      },
    ],
    installationSteps: [
      {
        step: "Duct Survey",
        detail: "Measure each duct opening and assess wall anchor points.",
      },
      {
        step: "Frame Fabrication",
        detail: "Custom aluminium frame fabricated to exact duct dimensions.",
      },
      {
        step: "Frame & Net Installation",
        detail:
          "Frame is anchored to duct walls; net is fitted and tensioned within frame.",
      },
      {
        step: "Waterproofing",
        detail:
          "All anchor points sealed with weatherproof sealant to prevent water ingress.",
      },
    ],
    faqs: [
      {
        question: "Will the duct safety net restrict ventilation?",
        answer:
          "No. We use 20 mm mesh which allows full airflow while excluding birds and pests.",
      },
      {
        question: "Can duct nets be installed in existing buildings?",
        answer:
          "Yes. All our duct area nets are retro-fitted into existing buildings without structural modifications.",
      },
      {
        question: "How do I clean the duct safety net?",
        answer:
          "Annual hosing down from above is usually sufficient. We also offer cleaning as part of our maintenance contracts.",
      },
    ],
    image: "/images/services/duct-area-safety-nets.webp",
    images: [
      "/images/services/duct-area-safety-nets.webp",
      "/images/services/duct-area-safety-nets-2.webp",
      "/images/services/duct-area-safety-nets-3.webp",
    ],
    icon: "🏛️",
    metaTitle: "Duct Area Safety Nets Coimbatore | Building Shaft Nets",
    metaDescription:
      "Duct area safety net installation in Coimbatore. Seal open building ventilation shafts, prevent falls & keep birds out. Call 7708414857.",
    keywords: [
      "duct area safety nets Coimbatore",
      "building shaft safety nets",
      "duct net installation",
    ],
  },
  {
    slug: "pet-safety-nets",
    title: "Pet Safety Nets",
    shortTitle: "Pet Safety Nets",
    tagline: "Keep your pets safe and secure at home",
    description:
      "Specially designed safety nets for cat and dog owners to prevent pets from jumping off balconies, windows, and open areas in apartments.",
    longDescription:
      "Cats are notoriously curious and agile — they can squeeze through balcony railings and jump from surprising heights. Dogs can also panic and fall from open balconies. Our pet safety nets are designed with a finer mesh size (30 mm for cats, 50 mm for dogs) and stronger tensile strength to contain even the most determined pets. The net is non-toxic, soft, and will not injure your pet if they press against it. Kovai Safety Nets has installed pet nets for hundreds of cat and dog owners across Coimbatore.",
    benefits: [
      "Cat-proof 30 mm mesh — no escape gaps",
      "Soft nylon will not injure curious pets",
      "Full balcony coverage including the ceiling if needed",
      "Non-toxic, pet-safe materials throughout",
      "Quick removable design for cleaning access",
      "Invisible from street level — preserves apartment aesthetics",
      "Tested up to 50 kg impact load",
    ],
    materials: [
      {
        name: "Soft Nylon Pet Net",
        detail: "30 mm mesh for cats, 50 mm for dogs — UV-stabilised nylon",
      },
      {
        name: "SS Spring Hooks",
        detail: "Stainless steel spring hooks for removable installation",
      },
      {
        name: "Nylon Rope Border",
        detail: "Soft 6 mm nylon rope border; no sharp edges",
      },
    ],
    installationSteps: [
      {
        step: "Pet Type Assessment",
        detail:
          "We assess your pet size and behaviour to select the appropriate mesh size.",
      },
      {
        step: "Full Coverage Measurement",
        detail:
          "All gaps — sides, top, and bottom — are measured for complete enclosure.",
      },
      {
        step: "Net Installation",
        detail:
          "Net is anchored with SS hooks and laced tightly with no gaps greater than 30 mm.",
      },
      {
        step: "Safety Check",
        detail:
          "We inspect every corner and connection point before leaving the site.",
      },
    ],
    faqs: [
      {
        question: "Is the pet net strong enough to hold a large dog?",
        answer:
          "Yes. Our nets are rated for 50 kg impact load, suitable for most domestic dog breeds.",
      },
      {
        question: "Will my cat be able to scratch through the net?",
        answer:
          "No. The nylon mesh is abrasion-resistant and designed to withstand normal cat scratching behaviour.",
      },
      {
        question: "Can I remove the net when I want to use the balcony?",
        answer:
          "Yes. We install a removable panel system so you can take down and reinstall the net easily.",
      },
      {
        question: "Is the netting material safe if my pet chews on it?",
        answer:
          "The nylon material is non-toxic. However, we do not recommend the net as a chew toy — if your pet is a persistent chewer, a heavier-gauge net can be specified.",
      },
    ],
    image: "/images/services/pet-safety-nets.webp",
    images: [
      "/images/services/pet-safety-nets.webp",
      "/images/services/pet-safety-nets-2.webp",
      "/images/services/pet-safety-nets-3.webp",
    ],
    icon: "🐾",
    metaTitle: "Pet Safety Nets Coimbatore | Cat & Dog Balcony Nets",
    metaDescription:
      "Pet safety nets for cats & dogs in Coimbatore apartments. Soft, non-toxic, escape-proof balcony & window nets. Call 7708414857 for quote.",
    keywords: [
      "pet safety nets Coimbatore",
      "cat safety nets",
      "dog safety nets Coimbatore",
    ],
  },
  {
    slug: "child-safety-nets",
    title: "Child Safety Nets",
    shortTitle: "Child Safety Nets",
    tagline: "Extra protection for your most precious ones",
    description:
      "Heavy-duty safety nets for windows, balconies, and terraces specifically designed to protect toddlers and young children from falling hazards.",
    longDescription:
      "Young children are naturally fearless and explore their environment without an awareness of danger. Child safety nets from Kovai Safety Nets provide a strong, reliable barrier on balconies, windows, and open terraces that will stop even an actively pushing toddler. Our child nets use a smaller 25 mm mesh and are installed with a reinforced edge rope and additional intermediate tie-off points to prevent any localised bulging. We are trusted by hundreds of families across Coimbatore and surrounding areas.",
    benefits: [
      "25 mm fine mesh — no gaps for small hands or feet",
      "Reinforced edge rope and additional tie points",
      "Passes IS 1432 child restraint load test",
      "Soft finish — no sharp edges that could injure children",
      "Bright colour option available for child-friendly aesthetics",
      "Covers windows, balconies, and open terraces",
      "Non-toxic, CE-marked materials",
    ],
    materials: [
      {
        name: "Fine Mesh Nylon Net",
        detail: "25 mm × 25 mm mesh, 1.5 mm knotted nylon — child-safe specification",
      },
      {
        name: "Reinforced Edge Rope",
        detail: "8 mm braided polyester edge rope for extra strength",
      },
      {
        name: "Double-Lock SS Hooks",
        detail: "Stainless steel double-lock carabiner hooks at all anchor points",
      },
    ],
    installationSteps: [
      {
        step: "Hazard Assessment",
        detail:
          "We walk through the property and identify all fall risk areas for children.",
      },
      {
        step: "Custom Net Fabrication",
        detail:
          "Nets are cut and edge-roped to precise dimensions of each opening.",
      },
      {
        step: "High-Strength Installation",
        detail:
          "Double anchor points at all four corners and intermediate points every 500 mm.",
      },
      {
        step: "Child-Safety Inspection",
        detail:
          "We test for gaps, sag, and anchor strength before completing the installation.",
      },
    ],
    faqs: [
      {
        question: "How strong is the child safety net?",
        answer:
          "Our child safety nets are tested to IS 1432 standards and can withstand a 75 kg body-form impact without failure.",
      },
      {
        question: "Can my child grab and pull the net?",
        answer:
          "Yes — that is exactly the load case we design for. The net and anchors are rated for sustained pulling and pushing by children.",
      },
      {
        question: "Do you offer window safety nets for ground floor homes?",
        answer:
          "Yes. We install nets on windows of all floors — even ground floor windows to prevent children from climbing out.",
      },
    ],
    image: "/images/services/child-safety-nets.webp",
    images: [
      "/images/services/child-safety-nets.webp",
      "/images/services/child-safety-nets-2.webp",
      "/images/services/child-safety-nets-3.webp",
    ],
    icon: "👶",
    metaTitle: "Child Safety Nets Coimbatore | Balcony & Window Nets",
    metaDescription:
      "Child safety nets in Coimbatore for balconies, windows & terraces. 25mm fine mesh, IS 1432 tested & non-toxic. Protect toddlers: 7708414857.",
    keywords: [
      "child safety nets Coimbatore",
      "baby proofing nets",
      "kids safety nets Coimbatore",
    ],
  },
  {
    slug: "monkey-safety-nets",
    title: "Monkey Safety Nets",
    shortTitle: "Monkey Nets",
    tagline: "Stop monkey intrusions at your home or business",
    description:
      "Robust anti-monkey nets for homes and commercial properties near forest areas and hillside localities in Coimbatore to prevent monkey entry and property damage.",
    longDescription:
      "Coimbatore is surrounded by forested areas and hillside communities like Kovaipudur and Vadavalli where monkey intrusions are a serious problem. Monkeys can enter kitchens through open windows, destroy property, and even attack residents. Kovai Safety Nets installs heavy-duty monkey-proof nets on windows, doors, balconies, and terraces using a steel cable frame and high-tenacity polypropylene net that can withstand the strength and persistence of macaque monkeys. Our nets are approved by wildlife protection guidelines — they deter without harming the animals.",
    benefits: [
      "Prevents monkey entry through windows, balconies, and doors",
      "Heavy-duty PP net — monkey-proof tested",
      "Steel cable frame withstands monkey weight and pulling",
      "Protects food, kitchens, and valuables from monkey raids",
      "Humane — deters without harming wildlife",
      "Ideal for hillside properties in Kovaipudur, Vadavalli, and Madukarai",
      "Long-lasting — 5-year outdoor warranty",
    ],
    materials: [
      {
        name: "High-Tenacity PP Net",
        detail:
          "Heavy-duty 50 mm mesh polypropylene, 5 mm knotted rope — monkey-resistant",
      },
      {
        name: "6 mm SS Wire Rope Frame",
        detail: "Stainless steel 304, 6 mm wire rope frame for high load resistance",
      },
      {
        name: "SS Thimbles & Clamps",
        detail: "Grade 304 SS thimbles and wire rope clamps for secure frame joints",
      },
    ],
    installationSteps: [
      {
        step: "Property Survey",
        detail:
          "Assessment of all entry points and monkey movement patterns.",
      },
      {
        step: "Frame Engineering",
        detail:
          "Heavy-duty wire rope frame designed to withstand repeated monkey loading.",
      },
      {
        step: "Net Installation",
        detail:
          "PP net laced to frame with no gaps and secured with locking carabiners.",
      },
      {
        step: "Perimeter Check",
        detail:
          "Full perimeter walk to ensure no accessible gaps remain.",
      },
    ],
    faqs: [
      {
        question: "Will monkey nets harm the monkeys?",
        answer:
          "No. Our nets are a physical barrier only — the animals are turned away without injury. We comply with the Wildlife Protection Act.",
      },
      {
        question: "How strong are monkey nets compared to pet nets?",
        answer:
          "Monkey nets use heavier 5 mm rope and a steel cable frame rated for significantly higher loads than standard pet nets.",
      },
      {
        question: "Which areas of Coimbatore need monkey nets most?",
        answer:
          "Hillside localities including Kovaipudur, Vadavalli, Madukarai, and areas adjacent to the Nilgiri Biosphere commonly face monkey intrusions.",
      },
    ],
    image: "/images/services/terrace-cover-nets.webp",
    images: [
      "/images/services/terrace-cover-nets.webp",
      "/images/services/terrace-cover-nets-2.webp",
      "/images/services/terrace-cover-nets-3.webp",
    ],
    icon: "🐒",
    metaTitle: "Monkey Safety Nets Coimbatore | Anti-Monkey Nets",
    metaDescription:
      "Heavy-duty monkey safety nets for hillside homes in Coimbatore. Prevent monkey intrusions through balconies & windows. Free quote: 7708414857.",
    keywords: [
      "monkey nets Coimbatore",
      "anti-monkey nets",
      "monkey safety nets Coimbatore",
    ],
  },
  {
    slug: "cloth-hangers",
    title: "Balcony Cloth Drying Hangers",
    shortTitle: "Cloth Hangers",
    tagline: "Smart space-saving solutions for drying clothes",
    description:
      "Wall-mounted and ceiling-mounted cloth drying hangers for balconies and terraces — rust-proof, durable, and space-efficient solutions for apartments.",
    longDescription:
      "Limited balcony space in modern apartments makes cloth drying a daily challenge. Kovai Safety Nets installs wall-mounted and ceiling-mounted cloth drying hanger systems that maximise your drying space without clutter. Our hangers are made from powder-coated mild steel or stainless steel rods, mounted on wall brackets or ceiling hooks with precision. We offer pull-out systems, fold-flat systems, and automated electric hangers for convenience. Popular across apartments in Coimbatore, our cloth hangers are designed to last for years without rusting.",
    benefits: [
      "Maximises limited balcony space",
      "Rust-proof powder-coated or SS material",
      "Pull-out and fold-flat systems available",
      "Can hold 15–25 kg of wet clothes",
      "Multiple rod configurations (4-rod, 6-rod, 8-rod)",
      "Works on both wall and ceiling mounting",
      "Easy to use — glide out, hang clothes, push back",
    ],
    materials: [
      {
        name: "MS Powder-Coated Rods",
        detail:
          "25 mm diameter mild steel rods, powder-coated in white/grey — standard option",
      },
      {
        name: "SS 304 Rods",
        detail: "25 mm SS 304 rods — premium rust-proof option for coastal areas",
      },
      {
        name: "Wall/Ceiling Brackets",
        detail: "Heavy-gauge MS or SS brackets with epoxy anchor bolts",
      },
    ],
    installationSteps: [
      {
        step: "Space Assessment",
        detail:
          "We assess your balcony dimensions and suggest the best hanger configuration.",
      },
      {
        step: "Bracket Fixing",
        detail:
          "Brackets are anchored to the wall or ceiling slab with epoxy bolts.",
      },
      {
        step: "Hanger Assembly",
        detail:
          "Rods are assembled onto brackets and tested for smooth operation.",
      },
      {
        step: "Demo & Handover",
        detail:
          "We demonstrate the pull-out / fold mechanism and hand over care instructions.",
      },
    ],
    faqs: [
      {
        question: "How many clothes can the hanger hold?",
        answer:
          "Our standard 6-rod system can hold up to 20 kg of wet clothes — equivalent to a full washing machine load.",
      },
      {
        question: "Will the hanger rust in rainy weather?",
        answer:
          "Our standard option uses powder-coated mild steel which resists normal rain. For heavy coastal humidity, we recommend the SS 304 rod upgrade.",
      },
      {
        question: "Can you install hangers on a false ceiling?",
        answer:
          "Yes, but we install them through the false ceiling into the actual slab for structural strength.",
      },
    ],
    image: "/images/services/cloth-hangers.webp",
    images: [
      "/images/services/cloth-hangers.webp",
      "/images/services/cloth-hangers-2.webp",
      "/images/services/cloth-hangers-3.webp",
    ],
    icon: "👕",
    metaTitle: "Balcony Cloth Drying Hangers Coimbatore | Ceiling Hanger Fitting",
    metaDescription:
      "Balcony cloth drying hanger installation in Coimbatore. Wall & ceiling mounted rust-proof pulley & pull-out hangers for apartments. Call 7708414857.",
    keywords: [
      "cloth hangers Coimbatore",
      "balcony cloth drying hanger Coimbatore",
      "ceiling cloth hanger installation",
      "pulley cloth hanger Coimbatore",
    ],
  },
  {
    slug: "coconut-tree-safety-nets",
    title: "Coconut Tree Safety Nets",
    shortTitle: "Coconut Tree Nets",
    tagline: "Protect vehicles, pedestrians & property from falling coconuts",
    description:
      "Heavy-duty HDPE coconut tree safety nets installed under coconut palms in Coimbatore and Pollachi to catch falling coconuts and dry fronds before they hit the ground.",
    longDescription:
      "In regions like Coimbatore, Pollachi, Kovaipudur, and Anaimalai, coconut trees around residences, car porches, resorts, and gated villas pose serious hazards from suddenly falling mature coconuts and heavy fronds. A single falling coconut from 30+ feet can shatter car windshields, dent vehicle roofs, and cause life-threatening head trauma to pedestrians and children. Kovai Safety Nets engineers and installs heavy-duty, UV-stabilized coconut tree safety nets suspended beneath palm canopies. Our sloping suspension design guides falling nuts safely to the outer perimeter or collection pockets without damaging trees or property.",
    benefits: [
      "Prevents vehicle damage in car parking areas and driveways",
      "Protects children, pets, pedestrians, and garden pathways from falling nuts",
      "Heavy-duty high-tenacity HDPE braided twine with 200+ kg impact rating",
      "Sloping perimeter tensioning system directs fallen nuts safely",
      "UV-stabilized to withstand tropical sun and torrential rains for 5+ years",
      "Tree-friendly non-invasive strapping — does not strangle palm trunks",
      "Custom installation for residential compounds, farmhouses, and resorts",
    ],
    materials: [
      {
        name: "Braided HDPE Knotted Netting",
        detail: "2.5mm to 3.5mm twine diameter, 50mm to 75mm diamond mesh, UV-treated",
      },
      {
        name: "Galvanized / SS 304 Wire Rope",
        detail: "High-tensile perimeter suspension cables with 500 kg breaking strength",
      },
      {
        name: "Heavy-Duty Turnbuckles & D-Shackles",
        detail: "Marine-grade tensioning hardware for high-altitude wind load resistance",
      },
    ],
    installationSteps: [
      {
        step: "Canopy & Drop Zone Mapping",
        detail: "Assessing tree height, fruit clusters, car parking, and pathways below.",
      },
      {
        step: "Non-Invasive Anchor Fitting",
        detail: "Mounting tree-safe trunk collars and perimeter wall or pole tension points.",
      },
      {
        step: "Wire Cable Suspension",
        detail: "Installing high-strength perimeter wire ropes with turnbuckles for tight tensioning.",
      },
      {
        step: "Net Fitting & Drop Testing",
        detail: "Lacing netting to wire frame with slope angle for gravity-assisted nut containment.",
      },
    ],
    faqs: [
      {
        question: "Can coconut tree safety nets withstand the impact of a falling heavy coconut?",
        answer:
          "Yes. Our coconut tree nets are fabricated from 2.5mm to 3.5mm thick braided HDPE twines engineered to absorb impact energies exceeding 350 Joules — equivalent to multiple heavy coconuts dropping from 40 feet.",
      },
      {
        question: "Does the net installation damage or strangle the coconut tree?",
        answer:
          "Absolutely not. We use tree-friendly padded brackets or non-invasive perimeter pole structures that allow the palm trunk to expand and grow naturally without constriction.",
      },
      {
        question: "Which areas in and around Coimbatore need coconut tree nets most?",
        answer:
          "Properties in Pollachi, Kovaipudur, Perur, Vadavalli, Thudiyalur, and farm villas across the Anaimalai foothills frequently experience coconut falling hazards.",
      },
      {
        question: "How often do coconut tree nets need maintenance?",
        answer:
          "Inspecting tension once a year (especially before the monsoon) is sufficient. We also offer scheduled cleaning and inspection visits across Coimbatore.",
      },
    ],
    image: "/images/services/bird-spikes.webp",
    images: [
      "/images/services/bird-spikes.webp",
      "/images/services/bird-spikes-2.webp",
      "/images/services/bird-spikes-3.webp",
    ],
    icon: "🥥",
    metaTitle: "Coconut Tree Safety Nets in Coimbatore & Pollachi | Kovai Nets",
    metaDescription:
      "Heavy-duty coconut tree safety nets in Coimbatore & Pollachi. Prevent car damage & pedestrian injuries from falling coconuts. 5-yr warranty. Call 7708414857.",
    keywords: [
      "coconut tree safety nets Coimbatore",
      "coconut drop safety nets Pollachi",
      "coconut net for car parking",
      "anti coconut fall net",
      "safety nets Pollachi Coimbatore",
    ],
  },
  {
    slug: "construction-safety-nets",
    title: "Construction Safety Nets",
    shortTitle: "Construction Nets",
    tagline: "Heavy-duty fall protection and debris containment for building sites",
    description:
      "Certified construction safety nets, scaffolding fall arrest nets, and debris containment netting for commercial and residential high-rise projects across Coimbatore.",
    longDescription:
      "Worker fall accidents and falling debris pose tremendous risks on multi-storey construction sites across Coimbatore's rapid urban expansion. Kovai Safety Nets supplies and installs certified construction safety nets complying with IS 5175 / EN 1263-1 national safety standards. We provide personnel fall arrest safety nets (System S horizontal nets) and vertical perimeter debris containment netting for building scaffolding, elevator shafts, and external slab perimeters. Serving leading builders, contractors, and industrial plants across Coimbatore, Tirupur, and the western Tamil Nadu industrial corridor.",
    benefits: [
      "Meets IS 5175 and NBC Indian construction safety compliance standards",
      "High-impact personnel fall arrest capability (tested up to 100 kg drop test from 6m)",
      "Micro-mesh debris overlay prevents falling tools, bricks, and concrete fragments",
      "UV-stabilized virgin HDPE / PP material engineered for rugged outdoor construction",
      "Modular border rope design allows rapid repositioning as building floors advance",
      "Safeguards workers, ground pedestrians, and surrounding properties",
      "Available for purchase or full turnkey installation with testing certificates",
    ],
    materials: [
      {
        name: "IS 5175 Certified Polypropylene Net",
        detail: "4mm to 6mm twine thickness, 100mm mesh, high energy-absorption capacity",
      },
      {
        name: "Fine Debris Knitted Overlay",
        detail: "High-density knitted HDPE with 50-70% shade factor to contain dust and debris",
      },
      {
        name: "12mm Polyamide Border Rope",
        detail: "High-tensile perimeter containment rope with 30 kN minimum breaking strength",
      },
    ],
    installationSteps: [
      {
        step: "Structural Risk Assessment",
        detail: "Identifying high-hazard working edges, floor openings, and building shafts.",
      },
      {
        step: "Anchor Bracket & Cable Rigging",
        detail: "Fixing heavy-duty steel safety brackets to structural concrete beams.",
      },
      {
        step: "Horizontal & Vertical Net Spanning",
        detail: "Suspending certified safety nets with tested locking carabiners and border ropes.",
      },
      {
        step: "Drop Impact Clearance & Handover",
        detail: "Verifying sag allowance, completing tension check, and issuing compliance certificate.",
      },
    ],
    faqs: [
      {
        question: "Do your construction safety nets comply with Indian building standards?",
        answer:
          "Yes. Our personnel fall arrest nets and scaffolding safety nets strictly adhere to IS 5175:2014 and EN 1263-1 standards, accepted by safety inspectors, PMC consultants, and RERA projects.",
      },
      {
        question: "What is the difference between personnel nets and debris nets?",
        answer:
          "Personnel fall arrest nets use heavy 4mm-6mm twines with 100mm mesh to catch falling workers, while debris nets feature fine knitted mesh to stop small tools, concrete dust, and bricks from dropping to ground level. We often supply dual-layer combination netting.",
      },
      {
        question: "Can you handle large multi-storey residential projects in Coimbatore?",
        answer:
          "Yes. We have equipped commercial IT parks in Saravanampatti, university buildings in Peelamedu, and multi-tower residential townships across Coimbatore and Tirupur.",
      },
    ],
    image: "/images/services/car-parking-nets.webp",
    images: [
      "/images/services/car-parking-nets.webp",
      "/images/services/car-parking-nets-2.webp",
      "/images/services/car-parking-nets-3.webp",
    ],
    icon: "🏗️",
    metaTitle: "Construction Safety Nets in Coimbatore | Scaffolding & Debris Nets",
    metaDescription:
      "IS 5175 certified construction safety nets in Coimbatore. Personnel fall arrest nets & debris containment for high-rise buildings. Call 7708414857.",
    keywords: [
      "construction safety nets Coimbatore",
      "scaffolding safety nets Coimbatore",
      "debris containment nets",
      "industrial safety nets Coimbatore",
      "building fall protection nets",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return SERVICES.map((s) => s.slug);
}
