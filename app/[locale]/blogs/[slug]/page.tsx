import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Github, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { TopNav } from "@/components/TopNav";
import { SocialRail } from "@/components/SocialRail";
import { AnimatedLines } from "@/components/AnimatedLines";
import { Footer } from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { BlogContent } from "@/components/blogs/BlogContent";
import { blogPosts, getBlogPostBySlug } from "@/data/blogs";
import { getTranslations, setRequestLocale } from "next-intl/server";

interface BlogPostPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.flatMap((post) =>
    (["en", "fr"] as const).map((locale) => ({
      locale,
      slug: post.slugs[locale],
    })),
  );
}

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  const lang = locale === "fr" ? "fr" : "en";
  const title = post.title[lang];
  const description = post.excerpt[lang];

  return {
    title,
    description,
    alternates: {
      canonical: new URL(`/blogs/${post.slugs.en}`, siteConfig.url).toString(),
      languages: {
        en: `/en/blogs/${post.slugs.en}`,
        fr: `/fr/blogs/${post.slugs.fr}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.cover, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [post.cover],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const lang = locale === "fr" ? "fr" : "en";
  const t = await getTranslations("blogs");
  const dateFormatter = new Intl.DateTimeFormat(
    lang === "fr" ? "fr-FR" : "en-US",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" },
  );

  return (
    <div className="min-h-screen bg-bg relative">
      <AnimatedLines />
      <TopNav />
      <SocialRail />
      <main className="mx-auto max-w-3xl px-6 py-24 md:py-32 relative z-10">
        <Link
          href="/blogs"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-teal-700 dark:hover:text-teal-400"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("back")}
        </Link>

        <article>
          <header className="mb-10">
            <p className="mb-4 text-sm text-gray-500">
              <time dateTime={post.date}>
                {dateFormatter.format(new Date(post.date))}
              </time>
              {" · "}
              {t("reading_time", { minutes: post.readingMinutes })}
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-fg-strong md:text-5xl">
              {post.title[lang]}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-fg-muted">
              {post.excerpt[lang]}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-teal-50 dark:bg-teal-400/10 px-3 py-1 text-sm font-medium text-teal-700 dark:text-teal-400 border border-teal-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {!post.hideCoverInArticle && (
            <div className="relative mb-12 aspect-video w-full overflow-hidden rounded-2xl border border-gray-200 bg-surface">
              <Image
                src={post.cover}
                alt={post.title[lang]}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          )}

          <BlogContent blocks={post.content[lang]} />

          {post.repo && (
            <div className="mt-16 border-t border-gray-100 pt-10">
              <a
                href={post.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-surface px-6 py-3 text-base font-semibold text-gray-700 transition-all hover:border-fg-strong hover:bg-fg-strong hover:text-bg"
              >
                <Github className="h-5 w-5" />
                {t("view_repo")}
              </a>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
