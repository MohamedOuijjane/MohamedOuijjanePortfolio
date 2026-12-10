import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  fadeSize?: string;
}

export function GlassCard({
  children,
  className,
  fadeSize = "140px",
}: GlassCardProps) {
  return (
    <div
      className={cn("hero-glass-panel relative overflow-hidden", className)}
      style={{ "--fade-size": fadeSize } as React.CSSProperties}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
