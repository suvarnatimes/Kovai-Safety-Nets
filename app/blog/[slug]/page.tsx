import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL, BUSINESS, PHONE_URL, WHATSAPP_URL } from "@/lib/constants";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import connectToDatabase from "@/lib/db";
import BlogPost from "@/lib/models/BlogPost";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { BLOG_POSTS, getBlogPostBySlug, getAllBlogPostSlugs } from "@/lib/blog-data";

export const revalidate = 60; // Cache page for 60 seconds (ISR with instant revalidation on update)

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
    const dbPosts = await BlogPost.find({ status: "published" }, "slug").lean();
    if (dbPosts && dbPosts.length > 0) {
      const dbSlugs = dbPosts.map((p: any) => p.slug);
      const allSlugs = Array.from(new Set([...dbSlugs, ...getAllBlogPostSlugs()]));
      return allSlugs.map((slug) => ({ slug }));
    }
  } catch (err) {
    console.warn("generateStaticParams blog fetch fallback:", err);
  }
  return getAllBlogPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const staticPost = getBlogPostBySlug(slug);

  let title = staticPost?.metaTitle || `${staticPost?.title || "Safety Guide"} | Kovai Safety Nets Blog`;
  let description = staticPost?.metaDescription || staticPost?.excerpt || "Expert safety netting tips from Kovai Safety Nets Coimbatore.";
  let coverImageUrl = staticPost?.coverImageUrl || undefined;
  const keywords = staticPost?.keywords || ["safety nets Coimbatore", "balcony safety nets"];

  try {
    await connectToDatabase();
    const post = await BlogPost.findOne({ slug, status: "published" }).lean();
    if (post) {
      title = `${post.title} | Kovai Safety Nets Blog`;
      description = post.content.replace(/##\s+/g, "").slice(0, 160) + "...";
      coverImageUrl = post.coverImageUrl || coverImageUrl;
    }
  } catch (err) {
    // staticPost fallback already configured
  }

  const ogImageUrl = coverImageUrl
    ? coverImageUrl.startsWith("http")
      ? coverImageUrl
      : `${SITE_URL}${coverImageUrl}`
    : `${SITE_URL}/images/og-image.webp`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: `${SITE_URL}/blog/${slug}/` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${SITE_URL}/blog/${slug}/`,
      images: [{ url: ogImageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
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

  const staticPost = getBlogPostBySlug(slug);

  if (!post && staticPost) {
    post = {
      ...staticPost,
      createdAt: staticPost.createdAt,
    };
  }

  if (!post) {
    notFound();
  }

  const date = post.createdAt ? new Date(post.createdAt).toISOString().split("T")[0] : "2026-08-01";
  const contentBlocks = (post.content || "").split("\n\n").filter(Boolean);
  const faqs = post.faqs || staticPost?.faqs || [];
  const category = post.category || staticPost?.category || "Safety Guide";
  const readTime = post.readTime || staticPost?.readTime || "5 min read";
  const coverImage = post.coverImageUrl || staticPost?.coverImageUrl || "/images/services/balcony-safety-nets.webp";

  const ogImageUrl = coverImage.startsWith("http")
    ? coverImage
    : `${SITE_URL}${coverImage}`;

  // Structured Schema: Article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || post.content.replace(/##\s+/g, "").slice(0, 160),
    image: [ogImageUrl],
    datePublished: new Date(post.createdAt || date).toISOString(),
    dateModified: new Date(post.updatedAt || post.createdAt || date).toISOString(),
    author: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}/`,
    },
  };

  // Structured Schema: Breadcrumb
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_URL}/blog/${slug}/`,
      },
    ],
  };

  // Structured Schema: FAQPage
  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq: { question: string; answer: string }) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Hero Banner (DARK) */}
      <section data-theme="dark" className="section-dark relative overflow-hidden -mt-24 pt-32 md:pt-40 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <BreadcrumbNav
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog/" },
              { label: post.title, href: `/blog/${slug}/` },
            ]}
          />
          <div className="flex items-center gap-3 mt-6 mb-4">
            <span className="pill-badge-dark text-xs font-semibold" style={{ color: "var(--accent)" }}>
              {category}
            </span>
            <span className="text-slate-300 text-xs font-semibold">⏱️ {readTime}</span>
          </div>
          <h1 className="headline-display text-white mb-4 text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
            <span>✍️ {BUSINESS.name} Technical Editorial</span>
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

      {/* Content Section (LIGHT) */}
      <article data-theme="light" className="section-light py-16" style={{ color: "#14161a" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {coverImage && (
            <div className="mb-10 rounded-2xl overflow-hidden shadow-lg border border-black/5 bg-slate-100">
              <img
                src={coverImage.startsWith("/") ? coverImage : optimizeCloudinaryUrl(coverImage, { width: 1000 })}
                alt={post.title}
                decoding="async"
                className="w-full max-h-[480px] object-cover"
              />
            </div>
          )}

          <div className="prose prose-lg max-w-none text-slate-800">
            {contentBlocks.map((block: string, i: number) => {
              const trimmed = block.trim();

              if (trimmed === "---") {
                return <hr key={i} className="my-8 border-t border-black/10" />;
              }

              if (trimmed.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="text-2xl sm:text-3xl font-bold mt-10 mb-4 tracking-tight"
                    style={{ color: "#14161a", fontFamily: "var(--font-display)" }}
                  >
                    {trimmed.replace("## ", "")}
                  </h2>
                );
              }

              if (trimmed.startsWith("### ")) {
                return (
                  <h3
                    key={i}
                    className="text-xl sm:text-2xl font-bold mt-8 mb-3 tracking-tight text-slate-900"
                  >
                    {trimmed.replace("### ", "")}
                  </h3>
                );
              }

              // Markdown Tables
              if (trimmed.includes("|") && trimmed.includes("\n|")) {
                const rows = trimmed
                  .split("\n")
                  .map((r) => r.trim())
                  .filter((r) => r.startsWith("|") && r.endsWith("|"));
                
                if (rows.length >= 2) {
                  const headerRow = rows[0].slice(1, -1).split("|").map((c) => c.trim());
                  const bodyRows = rows.slice(2).map((r) => r.slice(1, -1).split("|").map((c) => c.trim()));

                  return (
                    <div key={i} className="my-8 overflow-x-auto rounded-2xl border border-black/10 shadow-sm bg-white">
                      <table className="min-w-full divide-y divide-black/10 text-left text-sm sm:text-base">
                        <thead className="bg-slate-50 font-bold text-slate-900">
                          <tr>
                            {headerRow.map((h, idx) => (
                              <th key={idx} className="px-4 py-3 border-b border-black/10">
                                {parseInlineMarkdown(h)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 bg-white">
                          {bodyRows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-slate-700">
                                  {parseInlineMarkdown(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
              }

              // Code / Checklist Blocks
              if (trimmed.startsWith("```") && trimmed.endsWith("```")) {
                const inner = trimmed.replace(/^```[a-z]*\n?/, "").replace(/```$/, "");
                return (
                  <div key={i} className="my-6 p-6 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto shadow-inner">
                    <pre className="whitespace-pre-wrap">{inner}</pre>
                  </div>
                );
              }

              // Unordered Lists
              if (trimmed.startsWith("- ") || trimmed.startsWith("* ") || trimmed.startsWith("• ")) {
                const items = trimmed
                  .split("\n")
                  .map((line) => line.trim())
                  .filter((line) => line.startsWith("- ") || line.startsWith("* ") || line.startsWith("• "));
                return (
                  <ul key={i} className="my-6 space-y-3">
                    {items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-700 text-base md:text-lg leading-relaxed">
                        <span className="text-orange-500 font-bold mt-1 text-base">✓</span>
                        <div className="flex-1">{parseInlineMarkdown(item.replace(/^[-*•]\s+/, ""))}</div>
                      </li>
                    ))}
                  </ul>
                );
              }

              return (
                <p key={i} className="text-slate-700 leading-relaxed mb-6 text-base md:text-lg">
                  {parseInlineMarkdown(trimmed)}
                </p>
              );
            })}
          </div>

          {/* FAQ Accordion Section (AEO Optimization) */}
          {faqs.length > 0 && (
            <div className="mt-16 pt-10 border-t border-black/10">
              <h2 className="text-2xl font-bold mb-6 text-slate-900" style={{ fontFamily: "var(--font-display)" }}>
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqs.map((faq: { question: string; answer: string }, idx: number) => (
                  <details
                    key={idx}
                    className="group glass-card-light rounded-2xl overflow-hidden p-2 border border-black/5"
                  >
                    <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer font-bold list-none text-slate-900">
                      <span>{faq.question}</span>
                      <span className="shrink-0 w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <div className="px-4 pb-4 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-black/5 pt-3">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* CTA Box */}
          <div className="mt-14 p-8 glass-card-light rounded-[24px] border border-orange-200/60 bg-gradient-to-br from-orange-50/40 via-white to-white shadow-md">
            <span className="pill-badge-light text-xs mb-2 inline-block" style={{ color: "var(--accent)" }}>
              Free On-Site Survey &amp; Quote
            </span>
            <h3 className="text-xl sm:text-2xl font-bold mb-2 text-slate-900">
              Need Professional Safety Net Installation in Coimbatore?
            </h3>
            <p className="text-slate-600 text-sm sm:text-base mb-6 max-w-2xl leading-relaxed">
              Kovai Safety Nets offers certified, UV-stabilised nylon safety nets, SS 316 invisible grills, and pet nets with same-day measurement across all Coimbatore areas.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a href={PHONE_URL} className="btn-primary-light text-xs sm:text-sm">
                📞 Call {BUSINESS.phone}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-light text-xs sm:text-sm"
              >
                💬 WhatsApp Consultation
              </a>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-16 pt-10 border-t border-black/10">
              <h3 className="text-xl font-bold mb-6 text-slate-900">
                Related Safety Articles
              </h3>
              <div className="grid sm:grid-cols-3 gap-6">
                {relatedPosts.map((rel) => (
                  <div key={rel.slug} className="glass-card-light p-5 rounded-2xl flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-orange-500 uppercase tracking-wider block mb-1">
                        {rel.category}
                      </span>
                      <h4 className="font-bold text-sm text-slate-900 mb-2 line-clamp-2 hover:text-orange-500 transition-colors">
                        <Link href={`/blog/${rel.slug}/`}>{rel.title}</Link>
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-3 mb-4">{rel.excerpt}</p>
                    </div>
                    <Link
                      href={`/blog/${rel.slug}/`}
                      className="text-orange-500 text-xs font-bold hover:text-orange-600"
                    >
                      Read Guide →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 text-center">
            <Link href="/blog/" className="btn-secondary-light inline-flex items-center gap-2">
              ← View All Safety Guides
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
