import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { TopNav } from "@/components/TopNav";
import { SocialRail } from "@/components/SocialRail";
import { AnimatedLines } from "@/components/AnimatedLines";
import { Footer } from "@/components/Footer";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { certificates } from "@/data/certificates";

interface CertificatesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CertificatesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "certificates" });

  return {
    title: t("title"),
    description: siteConfig.description,
    alternates: {
      canonical: new URL("/certificates", siteConfig.url).toString(),
    },
  };
}

export const dynamic = "force-static";

export default async function CertificatesPage({
  params,
}: CertificatesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("certificates");
  const lang = locale === "fr" ? "fr" : "en";
  const dateFormatter = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="min-h-screen bg-white relative">
      <AnimatedLines />
      <TopNav />
      <SocialRail />
      <main className="mx-auto max-w-5xl px-6 py-24 md:py-32 relative z-10">
        <div className="mb-12">
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-black md:text-6xl lg:text-7xl">
            {t("title")}
          </h1>
        </div>

        {certificates.length > 0 ? (
          <>
            <p className="mb-12 max-w-2xl text-lg text-gray-600">
              {t("subtitle")}
            </p>
            <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {certificates.map((cert) => (
                <li
                  key={cert.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:border-gray-300 hover:shadow-lg"
                >
                  <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-gray-100 bg-gray-50">
                    <Image
                      src={cert.image}
                      alt={t("image_alt", { name: cert.name[lang] })}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div>
                      <h2 className="text-xl font-bold text-black">
                        {cert.name[lang]}
                      </h2>
                      <p className="mt-1 text-gray-600">{cert.issuer}</p>
                    </div>
                    <p className="text-sm text-gray-500">
                      {t("issued_on")}{" "}
                      <time dateTime={cert.date}>
                        {dateFormatter.format(new Date(cert.date))}
                      </time>
                    </p>
                    <div className="mt-auto pt-2">
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("verify_aria", { name: cert.name[lang] })}
                        className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-semibold text-gray-700 transition-all hover:border-black hover:bg-black hover:text-white"
                      >
                        {t("verify")}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <section className="py-20">
            <div className="mx-auto max-w-xl text-center">
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🎓</span>
              </div>
              <p className="text-lg text-gray-700">{t("empty_main")}</p>
              <p className="mt-3 text-sm text-gray-500">{t("empty_note")}</p>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
