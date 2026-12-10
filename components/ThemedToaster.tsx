"use client";

import { Toaster } from "sonner";
import { useTheme } from "next-themes";

/** Sonner toasts that follow the site theme rather than only the OS setting. */
export function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      position="top-center"
      richColors
      theme={resolvedTheme === "dark" ? "dark" : "light"}
    />
  );
}
