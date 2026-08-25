import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/constants";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import connectToDatabase from "@/lib/db";
import BlogPost from "@/lib/models/BlogPost";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";

export const revalidate = 60; // Cache page for 60 seconds (ISR with instant revalidation on update)

export const metadata: Metadata = {
  title: "Safety Net Guides & Tips | Kovai Safety Nets Blog",
  description:
    "Expert guides on safety nets, invisible grills, pet safety, and apartment netting for Coimbatore residents. Read tips from Kovai Safety Nets.",
  alternates: { canonical: `${SITE_URL}/blog/` },
};

const DEFAULT_BLOG_POSTS = [
  {
    _id: "post-1",
    slug: "balcony-safety-net-vs-invisible-grill-coimbatore",
    title: "Balcony Safety Net vs Invisible Grill in Coimbatore: Which is Best for Your Apartment?",
    content:
      "Comparing nylon balcony safety nets vs SS 316 invisible grills for Coimbatore apartments. Find the right choice for cost, aesthetics, child safety, and high-floor wind durability.",
    createdAt: "2024-03-20",
  },
  {
    _id: "post-2",
    slug: "is-balcony-safety-net-safe-for-cats",
    title: "Is a Balcony Safety Net Safe for Cats? Complete Feline Balcony Protection Guide",
    content:
      "Discover why HDPE nylon safety nets are 100% safe for cats and kittens in Coimbatore high-rises. Learn about mesh sizes, claw resistance, and full-enclosure setups.",
    createdAt: "2024-03-10",
  },
  {
    _id: "post-3",
    slug: "how-much-does-apartment-wide-safety-netting-cost-housing-society",
    title: "How Much Does Apartment-Wide Safety Netting Cost for a Housing Society in Coimbatore?",
    content:
      "A complete budgeting guide for Coimbatore housing societies and RWAs planning complex-wide safety netting for balconies, ducts, staircases, and open terraces.",
    createdAt: "2024-02-28",
  },
  {
    _id: "post-4",
    slug: "how-to-protect-balcony-from-monkeys-in-coimbatore",
    title: "How to Protect Your Balcony from Monkeys in Coimbatore: Hillside Suburbs Guide",
    content:
      "Effective, humane solutions to stop monkey troops invading your balcony and kitchen in Coimbatore hillside localities like Vadavalli, Kovaipudur, and Maruthamalai.",
    createdAt: "2024-02-15",
  },
];

export default async function BlogIndexPage() {
  let dbPosts: any[] = [];

  try {
    await connectToDatabase();
    dbPosts = await BlogPost.find({ status: "published" }, "title slug content coverImageUrl createdAt")
      .sort({ createdAt: -1 })
      .lean();
  } catch (err) {
    console.error("Blog DB fetch fallback triggered:", err);
  }

  const postsToRender = dbPosts.length > 0 ? dbPosts : DEFAULT_BLOG_POSTS;

  return (
    <>
      {/* Hero (DARK) */}
      <section data-theme="dark" className="section-dark relative overflow-hidden -mt-24 pt-32 md:pt-40 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <BreadcrumbNav
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog/" },
            ]}
          />
          <h1 className="headline-display text-white mt-6 mb-4">
            Safety Net Tips &amp; Resources
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl">
            Expert advice on home safety, net types, and local guides for Coimbatore homeowners.
          </p>
        </div>
      </section>

      {/* Blog Grid (LIGHT) */}
      <section data-theme="light" className="section-light py-20" aria-label="Blog posts">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 stagger">
            {postsToRender.map((post: any) => {
              const excerpt =
                post.content
                  .replace(/##\s+/g, "")
                  .replace(/\n+/g, " ")
                  .slice(0, 160) + "...";

              return (
                <article
                  key={post._id.toString()}
                  className="glass-card-light group flex flex-col p-6 rounded-[24px] overflow-hidden"
                >
                  {post.coverImageUrl && (
                    <div className="aspect-[16/9] w-full mb-4 rounded-xl overflow-hidden bg-slate-100">
                      <img
                        src={optimizeCloudinaryUrl(post.coverImageUrl, { width: 700 })}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2 mb-3">
                    <span className="pill-badge-light text-xs" style={{ color: "var(--accent)" }}>
                      Safety Guide
                    </span>
                  </div>

                  <h2
                    className="text-lg md:text-xl font-bold mb-3 leading-snug tracking-tight hover:text-orange-500 transition-colors"
                    style={{ color: "#14161a" }}
                  >
                    <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                  </h2>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">{excerpt}</p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/5">
                    <time className="text-xs font-semibold text-slate-500" dateTime={new Date(post.createdAt).toISOString()}>
                      {new Date(post.createdAt).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="text-orange-500 text-xs font-bold hover:text-orange-600 transition-colors"
                    >
                      Read Article →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
