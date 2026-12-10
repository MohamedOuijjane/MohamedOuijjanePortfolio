"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/icons";
import { track } from "@vercel/analytics";

interface GetInTouchButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

export function GetInTouchButton({
  href = "#contact",
  label = "Get in touch",
  className,
}: GetInTouchButtonProps) {
  return (
    <Link
      href={href}
      onClick={() => track("contact_button_click", { location: href })}
      className={cn(
        "group relative flex w-fit items-center gap-3 overflow-hidden rounded-full border border-fg-strong/15 bg-surface px-6 py-3.5 text-sm font-bold text-fg-strong shadow-sm transition-all duration-500 hover:text-bg hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-fg-strong/30 focus-visible:ring-offset-2",
        "before:absolute before:inset-0 before:z-0 before:-translate-x-full before:rounded-full before:bg-fg-strong before:transition-transform before:duration-500 before:ease-out hover:before:translate-x-0 focus-visible:before:translate-x-0",
        className,
      )}
    >
      <span className="relative z-10">{label}</span>
      <div className="cta-arrow-idle relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-fg-strong/10 transition-all duration-300 group-hover:border-bg group-hover:bg-surface focus-visible:border-bg focus-visible:bg-surface">
        <ArrowRightIcon
          className={cn(
            "h-4 w-4 transition-transform duration-300",
            "-rotate-45 group-hover:rotate-0 group-hover:text-fg-strong focus-visible:rotate-0 focus-visible:text-fg-strong",
            "motion-reduce:transition-none",
          )}
        />
      </div>
    </Link>
  );
}
