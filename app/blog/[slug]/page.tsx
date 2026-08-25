import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL, BUSINESS, PHONE_URL, WHATSAPP_URL } from "@/lib/constants";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import connectToDatabase from "@/lib/db";
import BlogPost from "@/lib/models/BlogPost";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";

export const revalidate = 60; // Cache page for 60 seconds (ISR with instant revalidation on update)

const FALLBACK_POSTS: Record<string, { title: string; content: string }> = {
  "balcony-safety-net-vs-invisible-grill-coimbatore": {
    title: "Balcony Safety Net vs Invisible Grill in Coimbatore: Which is Best for Your Apartment?",
    content: `When moving into a multi-storey apartment or high-rise complex in Coimbatore, ensuring balcony safety is a top priority for families with children, elderly parents, and pets. Two modern solutions dominate the market: [Balcony Safety Nets](/services/balcony-safety-nets/) and [Invisible Grills](/services/balcony-invisible-grills/).

Both options provide reliable fall protection, but they differ significantly in aesthetics, cost, materials, maintenance, and suitability for different building styles. In this comprehensive guide, we compare nylon safety nets and stainless steel invisible grills to help you make the best decision for your Coimbatore home.

## 1. Material and Structural Design

The fundamental difference lies in the engineering materials:

- **Balcony Safety Nets**: Made from high-density polyethylene (HDPE) or virgin nylon twines with UV-stabilisation. They are tensioned across a stainless steel perimeter border rope and anchored into concrete slabs using SS eye bolts. The mesh is flexible, soft, and transparent or black.
- **Invisible Grills**: Constructed using high-tensile 316 marine-grade stainless steel wire cables (typically 3mm diameter with transparent nylon casing). The cables are strung vertically or horizontally between heavy-duty powder-coated aluminium tracks anchored to the top ceiling and floor slab.

## 2. Aesthetic Appeal and Panoramic Views

In modern residential hubs like [Saravanampatti](/locations/saravanampatti/) and [Peelamedu](/locations/peelamedu/), apartment owners often have scenic views of the Western Ghats or Coimbatore city skyline.

- **Invisible Grills**: Deliver an unobstructed 99% transparent panoramic view. From inside the room or street level, the slim 3mm SS cables are barely perceptible, preserving the modern architectural facade of premium apartment complexes.
- **Safety Nets**: Transparent or black 25mm to 30mm nylon mesh is virtually invisible from street level, but slightly visible up close on the balcony.

## 3. Child and Pet Fall Protection

Both systems are engineered for high safety, but accommodate different household needs:

- **Balcony Safety Nets**: The smaller mesh size (25mm for child nets, 30mm for pet nets) creates an impenetrable barrier that stops toddlers from tossing small toys or curiosity items over the railing. For cat owners, the soft mesh prevents paws from squeezing through.
- **Invisible Grills**: The standard 75mm to 100mm cable spacing meets strict IS building safety codes and easily prevents children and adults from falling. However, very small kittens or small pets might slip between 100mm cables unless 50mm spacing is specifically requested.

## 4. Cost Comparison and Budgeting

Cost is often a key deciding factor:

- **Safety Nets**: Highly economical and budget-friendly. Standard residential balcony safety net installations are quick, cost-effective, and provide exceptional value with a 5+ year lifespan.
- **Invisible Grills**: Represent a premium architectural investment. Because they use SS 316 marine-grade tensile cables and custom-extruded aluminium framing tracks, the initial installation cost is higher, but they last 15+ years with zero rust.

## 5. Summary Recommendation for Coimbatore Residents

- **Choose Invisible Grills if**: You own a premium high-floor apartment in areas like [Saravanampatti](/locations/saravanampatti/) or [RS Puram](/locations/rs-puram/), want uninterrupted panoramic balcony views, and desire a permanent, maintenance-free architectural upgrade.
- **Choose Balcony Safety Nets if**: You need fast, budget-friendly fall protection, live in a rented apartment, have small kittens or toddlers requiring fine mesh protection, or require a removable netting solution.

At Kovai Safety Nets, our certified technicians offer free on-site measurements and honest consultations across Coimbatore. Contact us today at 7708414857 for same-day quotes!`,
  },
  "is-balcony-safety-net-safe-for-cats": {
    title: "Is a Balcony Safety Net Safe for Cats? Complete Feline Balcony Protection Guide",
    content: `Living in a multi-storey apartment with a curious cat can be stressful. Felines love basking in the fresh air and watching birds from high vantage points, but 'High-Rise Syndrome'—where cats slip, lose balance, or jump after insects—is a common veterinary emergency.

Many cat parents in Coimbatore ask: **Is a balcony safety net truly safe for cats?**

The short answer is: **Yes, high-grade nylon [Pet Safety Nets](/services/pet-safety-nets/) are the safest, most veterinary-recommended protection method for apartment balconies and windows.** Here is everything you need to know about feline-safe netting.

## Why Cats Need Specialized Balcony Safety Netting

Unlike dogs, cats are agile climbers with flexible bodies. Traditional balcony railings with vertical iron bars usually have 4 to 6-inch gaps, which an adult cat or kitten can easily squeeze through.

Furthermore, when cats fixate on a passing pigeon or butterfly, their natural predatory reflex overrides their fear of heights, leading to accidental slips from high-floor balconies in areas like [RS Puram](/locations/rs-puram/) and [Saibaba Colony](/locations/saibaba-colony/).

## Key Safety Features of Feline Netting

When installing safety nets for cats, specific technical specifications ensure 100% pet safety:

- **Optimal Mesh Size (30mm Knotted Mesh)**: Standard bird nets (50mm) have openings too large for curious kittens. Our pet safety nets utilize a tight 30mm × 30mm diamond mesh that prevents cats from putting their heads through or getting tangled.
- **Soft & Non-Toxic HDPE Material**: The netting is woven from smooth, UV-stabilised high-density polyethylene (HDPE). It contains no toxic coatings and has no sharp wire ends that could cut delicate paw pads or irritate your cat's mouth if chewed.
- **High Tensile & Claw Resistance**: High-grade braided nylon twines withstand aggressive claw scratching and sudden body impacts up to 50 kg without tearing or fraying.
- **Full-Height Floor-to-Ceiling Enclosure**: Unlike simple railing wraps, professional feline installation anchors the net from the railing floor up to the ceiling slab, eliminating any top gap that an agile cat could jump over.

## Can the Net Be Removed for Balcony Cleaning?

Yes! At Kovai Safety Nets, we install pet nets using stainless steel spring hooks and perimeter tension ropes. This allows apartment owners to easily unhook sections for deep cleaning, plant maintenance, or painting, and re-fasten them securely in minutes.

## How to Get Your Balcony Cat-Proofed in Coimbatore

Whether you live on the 3rd floor in [Peelamedu](/locations/peelamedu/) or the 10th floor in [Saravanampatti](/locations/saravanampatti/), cat-proofing your balcony brings complete peace of mind.

Contact Kovai Safety Nets at 7708414857 for a free site inspection and customized cat safety net installation!`,
  },
  "how-much-does-apartment-wide-safety-netting-cost-housing-society": {
    title: "How Much Does Apartment-Wide Safety Netting Cost for a Housing Society in Coimbatore?",
    content: `As Coimbatore experiences rapid high-rise residential development, Resident Welfare Associations (RWAs) and apartment society management committees face increasing safety obligations. Ensuring child fall protection on balconies, sealing open duct ventilation shafts, and preventing bird infestation across large residential complexes requires comprehensive planning.

If your housing society in Coimbatore is planning complex-wide safety netting, understanding pricing variables, bulk discounts, and quality specifications is critical. Here is a complete cost and budgeting guide.

## Key Cost Factors for Society-Wide Safety Netting

The total cost of safety netting for a multi-unit housing society depends on several distinct parameters:

- **Total Square Footage & Unit Count**: The overall area of balconies, utility service balconies, duct openings, and staircase banisters across all blocks.
- **Material Specification**: Premium UV-stabilised HDPE nylon nets (1.2mm to 1.5mm thickness with a 5-year warranty) vs lower-grade commercial netting.
- **Hardware & Fasteners**: Marine-grade SS 304 eye bolts and expansion fasteners ensure long-term exterior durability without rust streaks running down the building facade.
- **Building Height & Access**: High-rise towers requiring scaffolding, boom lifts, or certified rope-access technicians for exterior duct shaft netting.

## Bulk Discounting for Housing Societies

Contracting an entire building complex together provides massive cost savings compared to individual flat owners hiring safety net contractors separately:

- **25% to 40% Cost Savings**: Bulk material sourcing and consolidated scaffolding labor dramatically lower the per-square-foot cost.
- **Uniform Building Aesthetics**: A single contracted installation ensures all nets have consistent color (translucent or black), uniform tensioning, and neat border lines across the entire facade.
- **Coordinated Scheduling**: The installation team works floor-by-floor with dedicated project managers to minimize disruption to residents in busy communities like [Singanallur](/locations/singanallur/) and [Peelamedu](/locations/peelamedu/).

## Common Areas Covered in Society Projects

A comprehensive society project typically includes:

- **Individual Apartment Balconies**: [Balcony Safety Nets](/services/balcony-safety-nets/) for child and pet fall protection.
- **Building Duct Area Shafts**: [Duct Area Safety Nets](/services/duct-area-safety-nets/) to prevent pigeon nesting, foul odors, and catastrophic fall hazards into internal utility voids.
- **Common Staircase Voids**: [Staircase Safety Nets](/services/staircase-safety-nets/) covering open banister risers in duplexes and clubhouse facilities.

## National Building Code (NBC) Compliance & Warranties

Reputable safety net contractors provide:

- **IS 1432 & NBC Compliance**: Ensuring anchors withstand multi-point load tests.
- **Written 1-Year Installation Warranty**: Covering fastener integrity and tension adjustments.
- **3 to 5-Year UV Manufacturer Warranty**: Guaranteeing the netting will not degrade or become brittle under Coimbatore's sun.
- **Annual Maintenance Contracts (AMC)**: Routine inspections and tension tune-ups for housing associations.

## Request a Free Society Site Survey in Coimbatore

Kovai Safety Nets has completed apartment safety netting for over 2,000+ homes and dozens of residential complexes across Coimbatore, including [Gandhipuram](/locations/gandhipuram/), [Singanallur](/locations/singanallur/), and [RS Puram](/locations/rs-puram/).

Contact our commercial team at 7708414857 for a free on-site survey and formal quotation for your association committee!`,
  },
  "how-to-protect-balcony-from-monkeys-in-coimbatore": {
    title: "How to Protect Your Balcony from Monkeys in Coimbatore: Hillside Suburbs Guide",
    content: `Coimbatore's picturesque western and southern suburbs are bordered by the lush Western Ghats and forest fringes. While localities like [Vadavalli](/locations/vadavalli/), [Kovaipudur](/locations/kovaipudur/), and Maruthamalai Road offer tranquil living, they also experience severe monkey intrusion issues.

Troops of bonnet macaques frequently enter residential communities, raiding open balconies, tearing clothes, stealing food from kitchen utility areas, damaging water pipes, and occasionally intimidating children and elderly residents.

Here is a practical, humane guide on how to protect your balcony and home from monkeys in Coimbatore.

## Why Traditional DIY Methods Fail Against Monkeys

Many homeowners initially attempt DIY monkey deterrents, which almost always fail within a few days:

- **Plastic Spikes or CD Reflectors**: Intelligent monkeys quickly recognize non-threatening objects and step around or dismantle them.
- **Ultrasonic Sound Devices**: Monkeys quickly habituate to repetitive audio frequencies.
- **Lightweight Bird Nets**: Monkeys possess immense physical strength and sharp teeth; lightweight bird netting is easily torn open.

## The Only Permanent Solution: Heavy-Duty Anti-Monkey Safety Nets

The proven, permanent method to monkey-proof your home is installing high-tensile [Monkey Safety Nets](/services/monkey-safety-nets/).

Engineered specifically for wildlife deterrence, professional monkey nets feature:

- **Heavy-Duty Polypropylene (PP) Braided Twine**: 5mm knotted twine with high impact resistance and chew resistance.
- **50mm Tight Mesh**: Large enough to allow maximum sunlight and natural air circulation, but small enough that monkeys cannot insert their hands or climb through.
- **6mm Stainless Steel Wire Rope Frame**: The net is laced to a rigid 6mm SS 304 wire rope frame anchored directly into concrete wall pillars and ceiling slabs using heavy expansion bolts.
- **Locking Carabiner Hook System**: Ensures zero sag even when multiple adult monkeys pull or jump against the barrier.

## 100% Humane & Wildlife-Safe

Monkey nets provide a humane, non-lethal physical barrier. In accordance with the Wildlife Protection Act and local municipal guidelines, our nets protect property and family safety without injuring or trapping the animals. When monkeys discover an impenetrable physical barrier, they naturally redirect their movement away from your building.

## Complete Home Coverage Checklist

For complete protection in hillside suburbs like [Vadavalli](/locations/vadavalli/) and [Kovaipudur](/locations/kovaipudur/), consider covering:

- Main living room balconies and sit-outs
- Open kitchen utility and washing machine service balconies
- Terrace access doors and stairwell lightwells
- Overhead water tank perimeter zones

## Book a Same-Day Site Inspection in Coimbatore

Kovai Safety Nets is Coimbatore's leading specialist in monkey safety nets, serving villas, gated communities, and apartments across Vadavalli, Kovaipudur, Maruthamalai, and Thondamuthur.

Call us today at 7708414857 for an immediate free site visit and estimate!`,
  },
};

function parseBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="text-slate-900 font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function parseInlineMarkdown(text: string): React.ReactNode {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(parseBold(text.slice(lastIndex, match.index)));
    }
    const label = match[1];
    const href = match[2];
    const isInternal = href.startsWith("/");
    if (isInternal) {
      parts.push(
        <Link
          key={`${match.index}-${href}`}
          href={href}
          className="text-orange-600 font-semibold underline hover:text-orange-700 transition-colors"
        >
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a
          key={`${match.index}-${href}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-600 font-semibold underline hover:text-orange-700 transition-colors"
        >
          {label}
        </a>
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(parseBold(text.slice(lastIndex)));
  }
  return parts.length > 0 ? parts : parseBold(text);
}

export async function generateStaticParams() {
  try {
    await connectToDatabase();
    const posts = await BlogPost.find({ status: "published" }, "slug").lean();
    if (posts && posts.length > 0) {
      return posts.map((post: any) => ({ slug: post.slug }));
    }
  } catch (err) {
    console.warn("generateStaticParams blog fetch fallback:", err);
  }
  return Object.keys(FALLBACK_POSTS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let title = "Safety Net Article | Kovai Safety Nets Blog";
  let excerpt = "Read safety net tips and advice from Kovai Safety Nets Coimbatore.";
  let coverImageUrl = undefined;

  try {
    await connectToDatabase();
    const post = await BlogPost.findOne({ slug, status: "published" }).lean();
    if (post) {
      title = `${post.title} | Kovai Safety Nets Blog`;
      excerpt = post.content.replace(/##\s+/g, "").slice(0, 160) + "...";
      coverImageUrl = post.coverImageUrl || undefined;
    }
  } catch (err) {
    if (FALLBACK_POSTS[slug]) {
      title = `${FALLBACK_POSTS[slug].title} | Kovai Safety Nets Blog`;
    }
  }

  return {
    title,
    description: excerpt,
    alternates: { canonical: `${SITE_URL}/blog/${slug}/` },
    openGraph: {
      type: "article",
      title,
      description: excerpt,
      url: `${SITE_URL}/blog/${slug}/`,
      images: coverImageUrl ? [{ url: coverImageUrl }] : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post: any = null;

  try {
    await connectToDatabase();
    post = await BlogPost.findOne({ slug, status: "published" }).lean();
  } catch (err) {
    console.error("Blog item DB fetch fallback triggered:", err);
  }

  if (!post && FALLBACK_POSTS[slug]) {
    post = {
      title: FALLBACK_POSTS[slug].title,
      content: FALLBACK_POSTS[slug].content,
      createdAt: new Date().toISOString(),
    };
  }

  if (!post) {
    notFound();
  }

  const date = post.createdAt ? new Date(post.createdAt).toISOString().split("T")[0] : new Date().toISOString().split("T")[0];
  const contentBlocks = (post.content || "").split("\n\n").filter(Boolean);

  return (
    <>
      {/* Hero (DARK) */}
      <section data-theme="dark" className="section-dark relative overflow-hidden -mt-24 pt-32 md:pt-40 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <BreadcrumbNav
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog/" },
              { label: post.title, href: `/blog/${slug}/` },
            ]}
          />
          <div className="flex items-center gap-3 mt-6 mb-4">
            <span className="pill-badge-dark text-xs" style={{ color: "var(--accent)" }}>
              Safety Guide
            </span>
            <span className="text-slate-300 text-xs font-semibold">5 min read</span>
          </div>
          <h1 className="headline-display text-white mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
            <span>✍️ {BUSINESS.name} Team</span>
            <span>·</span>
            <time dateTime={date}>
              {new Date(date).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>
        </div>
      </section>

      {/* Content (LIGHT) */}
      <article data-theme="light" className="section-light py-16" style={{ color: "#14161a" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {post.coverImageUrl && (
            <div className="mb-10 rounded-2xl overflow-hidden shadow-lg border border-black/5 bg-slate-100">
              <img
                src={optimizeCloudinaryUrl(post.coverImageUrl, { width: 1000 })}
                alt={post.title}
                decoding="async"
                className="w-full max-h-[450px] object-cover"
              />
            </div>
          )}
          <div className="prose prose-lg max-w-none text-slate-800">
            {contentBlocks.map((block: string, i: number) => {
              if (block.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="text-2xl font-bold mt-10 mb-4 tracking-tight"
                    style={{ color: "#14161a", fontFamily: "var(--font-display)" }}
                  >
                    {block.replace("## ", "")}
                  </h2>
                );
              }
              if (block.startsWith("### ")) {
                return (
                  <h3
                    key={i}
                    className="text-xl font-bold mt-8 mb-3 tracking-tight text-slate-900"
                  >
                    {block.replace("### ", "")}
                  </h3>
                );
              }
              if (block.startsWith("- ") || block.startsWith("* ")) {
                const items = block.split("\n").filter((line) => line.trim().startsWith("- ") || line.trim().startsWith("* "));
                return (
                  <ul key={i} className="my-6 space-y-2">
                    {items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-700 text-base md:text-lg leading-relaxed">
                        <span className="text-orange-500 font-bold mt-0.5">•</span>
                        <span>{parseInlineMarkdown(item.replace(/^[-*]\s+/, ""))}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-slate-700 leading-relaxed mb-6 text-base md:text-lg">
                  {parseInlineMarkdown(block)}
                </p>
              );
            })}
          </div>

          {/* CTA Box */}
          <div className="mt-12 p-8 glass-card-light rounded-[24px]">
            <h3 className="text-xl font-bold mb-2" style={{ color: "#14161a" }}>
              Need expert help? We&apos;re a call away.
            </h3>
            <p className="text-slate-600 text-sm mb-6">
              Kovai Safety Nets provides free site visits and quotes across Coimbatore. Same-day service available.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={PHONE_URL} className="btn-primary-light text-xs sm:text-sm">
                📞 Call {BUSINESS.phone}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-light text-xs sm:text-sm"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link href="/blog/" className="btn-secondary-light">
              ← Back to Blog
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
