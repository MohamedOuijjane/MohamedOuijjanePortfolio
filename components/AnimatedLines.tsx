"use client";

interface AnimatedLinesProps {
  /** Force a variant; by default the grid follows the theme (--grid-line). */
  variant?: "light" | "dark";
}

export const AnimatedLines = ({ variant }: AnimatedLinesProps) => {
  // Colours come from CSS variables, so the grid switches with the theme
  // without re-rendering. An explicit variant keeps the old fixed values.
  const line =
    variant === "dark"
      ? "rgba(255,255,255,1)"
      : variant === "light"
        ? "rgba(55,65,81,1)"
        : "var(--grid-line)";
  const opacity =
    variant === "dark" ? 0.15 : variant === "light" ? 0.08 : "var(--grid-opacity)";

  return (
    <div className="fixed inset-0 -z-0 overflow-hidden pointer-events-none select-none">
      {/* Drifting Small Grid Layer */}
      <div
        className="absolute inset-0 animate-grid-drift-down"
        style={{
          opacity,
          backgroundImage: `
            linear-gradient(to right, ${line} 1px, transparent 1px),
            linear-gradient(to bottom, ${line} 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0",
        }}
      />
    </div>
  );
};
