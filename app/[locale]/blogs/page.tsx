import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { TopNav } from "@/components/TopNav";
import { SocialRail } from "@/components/SocialRail";
import { AnimatedLines } from "@/components/AnimatedLines";
import { Footer } from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { ArrowRightIcon } from "@/components/icons";
import { blogPosts } from "@/data/blogs";
import { getTranslations, setRequestLocale } from "next-intl/server";

interface BlogsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: BlogsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blogs" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: new URL("/blogs", siteConfig.url).toString(),
    },
  };
}

export const dynamic = "force-static";

export default async function BlogsPage({ params }: BlogsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blogs");
  const lang = locale === "fr" ? "fr" : "en";
  const dateFormatter = new Intl.DateTimeFormat(
    lang === "fr" ? "fr-FR" : "en-US",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" },
  );
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="min-h-screen bg-bg relative">
      <AnimatedLines />
      <TopNav />
      <SocialRail />
      <main className="mx-auto max-w-5xl px-6 py-24 md:py-32 relative z-10">
        <div className="mb-12">
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-fg-strong md:text-6xl lg:text-7xl">
            {t("title")}
          </h1>
          <p className="text-xl text-fg-muted max-w-2xl leading-relaxed">
            {t("tagline")}
          </p>
        </div>

        {posts.length > 0 ? (
          <ul className="mt-12 grid grid-cols-1 gap-8 border-t border-gray-100 pt-12 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slugs.en}>
                <Link
                  href={{
                    pathname: "/blogs/[slug]",
                    params: { slug: post.slugs[lang] },
                  }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-teal-700/50 hover:shadow-xl"
                >
                  <div className="relative aspect-video w-full overflow-hidden border-b border-gray-100 bg-gray-50">
                    <Image
                      src={post.cover}
                      alt={post.title[lang]}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <p className="text-sm text-gray-500">
                      <time dateTime={post.date}>
                        {dateFormatter.format(new Date(post.date))}
                      </time>
                      {" · "}
                      {t("reading_time", { minutes: post.readingMinutes })}
                    </p>
                    <h2 className="text-xl font-bold leading-snug text-fg-strong">
                      {post.title[lang]}
                    </h2>
                    <p className="line-clamp-3 text-fg-muted">
                      {post.excerpt[lang]}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-teal-50 dark:bg-teal-400/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 ring-1 ring-inset ring-teal-700/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex items-center gap-2 pt-2 font-semibold text-fg-strong">
                      {t("read_more")}
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <section className="mt-12 py-20 border-t border-gray-100">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-teal-50 dark:bg-teal-400/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">✍️</span>
              </div>
              <h2 className="text-2xl font-semibold text-fg">
                {t("wip")}
              </h2>
              <p className="mt-2 text-fg-muted max-w-sm">{t("wip_desc")}</p>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
