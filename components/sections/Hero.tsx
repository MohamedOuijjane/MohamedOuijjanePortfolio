"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import { useTranslations } from "next-intl";
import { satoshi } from "@/lib/fonts";
import { GetInTouchButton } from "@/components/ui/get-in-touch-button";
import { HeroPixelName } from "@/components/hero/HeroPixelName";

const NAME = "Mohamed OUIJJANE";

export function Hero() {
  const t = useTranslations("hero");
  const tc = useTranslations("common");
  const sectionRef = useRef<HTMLElement>(null);

  // 0 when the section top hits the viewport top, 1 when its bottom reaches
  // the viewport bottom: the sticky frame stays pinned over that distance.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative h-[250vh] ${satoshi.variable} font-sans`}
    >
      <h1 className="sr-only">
        {NAME} — {t("title_after")}
      </h1>

      <div
        data-hero-frame=""
        className="sticky top-0 z-10 flex h-[100svh] flex-col px-[clamp(24px,8vw,150px)] pb-10 pt-24 sm:pb-14 sm:pt-28">
        {/* Top: greeting, fixed during the transition */}
        <p className="relative z-10 text-lg font-medium text-fg-muted sm:text-xl lg:text-2xl">
          {t("greeting")}{" "}
          <span className="hero-wave" role="img" aria-hidden="true">
            👋
          </span>
        </p>

        {/* Centre: the name in pixels, then the title */}
        <div className="relative z-0 min-h-0 flex-1 py-4">
          <HeroPixelName
            name={NAME}
            title={t("title_after")}
            progress={scrollYProgress}
            fontFamily={satoshi.style.fontFamily}
          />
        </div>

        {/* Bottom: supporting sentence and call to action, fixed too */}
        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {t("supporting")}
          </p>
          <GetInTouchButton
            href="#contact"
            label={tc("get_in_touch")}
            className="shrink-0"
          />
        </div>
      </div>
    </section>
  );
}
