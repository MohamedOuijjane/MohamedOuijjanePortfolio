"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { HoverExpandPill } from "./ui/hover-expand-pill";
import { MoonIcon, SunIcon } from "./icons";

const subscribe = () => () => {};

/** True only on the client, after hydration: the theme is unknown on the server. */
function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

type ThemeToggleProps = {
  /** "pill" for the header, "row" for the mobile menu. */
  variant?: "pill" | "row";
  className?: string;
  onToggle?: () => void;
};

export function ThemeToggle({
  variant = "pill",
  className,
  onToggle,
}: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("nav");
  const mounted = useMounted();

  const isDark = mounted && resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const ariaLabel = isDark ? t("theme_to_light") : t("theme_to_dark");
  // Before hydration, render an empty slot of the same size: the server
  // cannot know the theme, and guessing would cause a hydration mismatch.
  const icon = !mounted ? (
    <span className="h-4 w-4" aria-hidden="true" />
  ) : isDark ? (
    <SunIcon className="h-4 w-4" aria-hidden="true" />
  ) : (
    <MoonIcon className="h-4 w-4" aria-hidden="true" />
  );

  const toggle = () => {
    setTheme(nextTheme);
    onToggle?.();
  };

  if (variant === "row") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={ariaLabel}
        disabled={!mounted}
        data-theme-toggle=""
        className={`flex w-full items-center justify-between rounded-lg px-4 py-3 font-sans text-sm font-medium text-fg transition-colors duration-200 hover:bg-border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2FAE8A] ${className ?? ""}`}
      >
        <span>{t("theme")}</span>
        <span className="flex items-center gap-2 text-fg/70">
          {icon}
          {mounted && (isDark ? t("theme_dark") : t("theme_light"))}
        </span>
      </button>
    );
  }

  return (
    <span data-theme-toggle="" className="contents">
      <HoverExpandPill
        icon={icon}
        label={isDark ? t("theme_light") : t("theme_dark")}
        onClick={toggle}
        ariaLabel={ariaLabel}
        className={className}
      />
    </span>
  );
}
