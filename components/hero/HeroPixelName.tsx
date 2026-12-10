"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";

/**
 * The hero name drawn as particles in a canvas.
 *
 * - The text is rendered once into an offscreen canvas and sampled on a grid;
 *   every filled cell becomes a "pixel" particle with a home position.
 * - Particles float slightly, are pushed away by the pointer (fine pointers
 *   only) and spring back home.
 * - `disintegrate` (0 → 1, driven by scroll) makes them fly away from left to
 *   right while fading out; `title` fades in at the same place meanwhile.
 * - With prefers-reduced-motion, no canvas: static text and a cross-fade.
 */

type Layout = {
  /** Text box (the centre area), in CSS px. */
  width: number;
  height: number;
  /** Whole sticky frame the canvas covers, and the box offset inside it. */
  frameWidth: number;
  frameHeight: number;
  offsetX: number;
  offsetY: number;
  nameLines: string[];
  nameSize: number;
  titleLines: string[];
  titleSize: number;
};

type Props = {
  name: string;
  /** Second title revealed at the same place (e.g. "Software Engineer"). */
  title: string;
  /** Scroll-driven progress of the transition, 0 → 1. */
  progress: MotionValue<number>;
  fontFamily: string;
};

const FONT_WEIGHT = 900;
const LINE_HEIGHT = 0.95; // in em
const NARROW = 640; // px: below, the name and the title use two lines

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * prefers-reduced-motion, hydration-safe: the server snapshot (false) is used
 * while hydrating, then React re-renders with the real value.
 */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(REDUCED_QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

/** Linear map of v from [a, b] to [from, to], clamped. */
function ramp(v: number, a: number, b: number, from: number, to: number) {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return from + (to - from) * t;
}

function splitInTwo(text: string): string[] {
  const words = text.split(" ");
  if (words.length < 2) return [text];
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(" "), words.slice(half).join(" ")];
}

/** Largest font size (px) so that every line fits the box. */
function fitSize(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  fontFamily: string,
  width: number,
  height: number,
) {
  ctx.font = `${FONT_WEIGHT} 100px ${fontFamily}`;
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const byWidth = (100 * width * 0.98) / widest;
  const byHeight = (height * 0.92) / (lines.length * LINE_HEIGHT);
  return Math.max(12, Math.min(byWidth, byHeight));
}

export function HeroPixelName({ name, title, progress, fontFamily }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const reduced = usePrefersReducedMotion();

  // Scroll mapping: the name breaks apart, then the title fades in.
  // Function transforms on purpose: framer-motion hands keyframe-array
  // transforms of a scroll value to the browser's ScrollTimeline, which did
  // not reproduce the "start start → end end" range here (the title faded
  // back out). Functions are always computed in JS, exactly.
  const disintegrate = useTransform(progress, (v) => ramp(v, 0.05, 0.6, 0, 1));
  const titleOpacity = useTransform(progress, (v) => ramp(v, 0.4, 0.75, 0, 1));
  const titleY = useTransform(progress, (v) => ramp(v, 0.4, 0.75, 24, 0));
  const staticNameOpacity = useTransform(progress, (v) =>
    ramp(v, 0.1, 0.45, 1, 0),
  );

  // 1. Measure the box and fit both texts to it (after the web font loads).
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !fontFamily) return;
    const measureCtx = document.createElement("canvas").getContext("2d");
    if (!measureCtx) return;
    let frame = 0;

    const frameEl = box.closest<HTMLElement>("[data-hero-frame]") ?? box;
    const compute = () => {
      const width = box.clientWidth;
      const height = box.clientHeight;
      if (!width || !height) return;
      const b = box.getBoundingClientRect();
      const f = frameEl.getBoundingClientRect();
      const narrow = width < NARROW;
      const nameLines = narrow ? splitInTwo(name) : [name];
      const titleLines = narrow ? splitInTwo(title) : [title];
      setLayout({
        width,
        height,
        frameWidth: f.width,
        frameHeight: f.height,
        offsetX: b.left - f.left,
        offsetY: b.top - f.top,
        nameLines,
        nameSize: fitSize(measureCtx, nameLines, fontFamily, width, height),
        titleLines,
        titleSize: fitSize(measureCtx, titleLines, fontFamily, width, height),
      });
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(compute);
    };
    document.fonts?.ready.then(schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(box);
    if (frameEl !== box) ro.observe(frameEl);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [name, title, fontFamily]);

  // 2. Particles: sample, animate, react to the pointer and to the scroll.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !layout || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width: W, height: H, nameLines, nameSize } = layout;
    // The canvas spans the sticky frame so flying pixels are never clipped;
    // the text is sampled inside the centre box (offset OX, OY).
    const { frameWidth: FW, frameHeight: FH, offsetX: OX, offsetY: OY } = layout;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const mobile = coarse || W < 768;
    const interactive = !coarse && window.matchMedia("(hover: hover)").matches;

    // Canvas backing store at the device pixel ratio (capped at 2).
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(FW * dpr);
    canvas.height = Math.round(FH * dpr);
    canvas.style.width = `${FW}px`;
    canvas.style.height = `${FH}px`;
    canvas.style.left = `${-OX}px`;
    canvas.style.top = `${-OY}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Render the text offscreen, in CSS pixels.
    const off = document.createElement("canvas");
    off.width = Math.ceil(W);
    off.height = Math.ceil(H);
    const octx = off.getContext("2d", { willReadFrequently: true });
    if (!octx) return;
    octx.font = `${FONT_WEIGHT} ${nameSize}px ${fontFamily}`;
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = "#000";
    const lh = nameSize * LINE_HEIGHT;
    nameLines.forEach((line, i) => {
      octx.fillText(line, W / 2, H / 2 + (i - (nameLines.length - 1) / 2) * lh);
    });
    const data = octx.getImageData(0, 0, off.width, off.height).data;

    // Grid step: start from a size relative to the text, then widen until
    // the particle count fits the budget (fewer particles on mobile).
    const budget = mobile ? 2600 : 9000;
    let gap = Math.max(mobile ? 3 : 3, Math.round(nameSize / (mobile ? 22 : 34)));
    const sample = (step: number) => {
      const pts: number[] = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const cx = Math.min(off.width - 1, Math.floor(x + step / 2));
          const cy = Math.min(off.height - 1, Math.floor(y + step / 2));
          if (data[(cy * off.width + cx) * 4 + 3] > 128) pts.push(x, y);
        }
      }
      return pts;
    };
    let pts = sample(gap);
    while (pts.length / 2 > budget) {
      gap += 1;
      pts = sample(gap);
    }

    const n = pts.length / 2;
    const hx = new Float32Array(n);
    const hy = new Float32Array(n);
    const px = new Float32Array(n);
    const py = new Float32Array(n);
    const vx = new Float32Array(n);
    const vy = new Float32Array(n);
    const phase = new Float32Array(n);
    const start = new Float32Array(n); // when the particle starts to fly (0..0.6)
    const flyX = new Float32Array(n);
    const flyY = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      hx[i] = px[i] = pts[2 * i] + OX;
      hy[i] = py[i] = pts[2 * i + 1] + OY;
      phase[i] = Math.random() * Math.PI * 2;
      start[i] = 0.6 * (0.75 * ((hx[i] - OX) / W) + 0.25 * Math.random());
      flyX[i] = (Math.random() * 2 - 0.4) * W * 0.25;
      flyY[i] = -(0.35 + Math.random() * 0.75) * H * 1.3;
    }
    const size = Math.max(1.5, gap * 0.72);

    // Particle colour = --fg, re-read when the theme class changes.
    let color = "#0b0f14";
    const readColor = () => {
      color =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--fg")
          .trim() || color;
    };
    readColor();
    const themeObserver = new MutationObserver(readColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    // Pointer, in canvas coordinates.
    const mouse = { x: 0, y: 0, active: false };
    const radius = Math.max(60, nameSize * 0.6);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active =
        mouse.x > OX - radius &&
        mouse.x < OX + W + radius &&
        mouse.y > OY - radius &&
        mouse.y < OY + H + radius;
    };
    const onLeave = () => (mouse.active = false);
    if (interactive) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    let raf = 0;
    let running = false;
    let clearedWhenGone = false;

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      const d = disintegrate.get();
      if (d >= 1 && !mouse.active) {
        if (!clearedWhenGone) {
          ctx.clearRect(0, 0, FW, FH);
          clearedWhenGone = true;
        }
        return; // nothing visible: keep the loop alive but idle
      }
      clearedWhenGone = false;
      ctx.clearRect(0, 0, FW, FH);
      ctx.fillStyle = color;
      const time = t * 0.001;
      const r2 = radius * radius;
      let alphaSet = 1;
      ctx.globalAlpha = 1;
      for (let i = 0; i < n; i++) {
        const local = d <= start[i] ? 0 : Math.min(1, (d - start[i]) / 0.4);
        if (local >= 1) continue;
        const ease = local * local;
        const tx = hx[i] + Math.sin(time * 1.3 + phase[i]) * 0.9 + flyX[i] * ease;
        const ty = hy[i] + Math.cos(time * 1.1 + phase[i] * 1.7) * 0.9 + flyY[i] * ease;
        if (mouse.active) {
          const dx = px[i] - mouse.x;
          const dy = py[i] - mouse.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < r2 && dist2 > 0.01) {
            const dist = Math.sqrt(dist2);
            const force = (1 - dist / radius) * 4.5;
            vx[i] += (dx / dist) * force;
            vy[i] += (dy / dist) * force;
          }
        }
        vx[i] = (vx[i] + (tx - px[i]) * 0.09) * 0.8;
        vy[i] = (vy[i] + (ty - py[i]) * 0.09) * 0.8;
        px[i] += vx[i];
        py[i] += vy[i];
        const a = 1 - local;
        if (a !== alphaSet) {
          ctx.globalAlpha = a;
          alphaSet = a;
        }
        ctx.fillRect(px[i], py[i], size, size);
      }
      ctx.globalAlpha = 1;
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Pause off screen and when the tab is hidden.
    let onScreen = true;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen && !document.hidden) startLoop();
      else stopLoop();
    });
    io.observe(canvas);
    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else if (onScreen) startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);
    startLoop();

    return () => {
      stopLoop();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (interactive) {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      }
    };
  }, [layout, reduced, fontFamily, disintegrate]);

  const textStyle = (sizePx: number) => ({
    fontFamily,
    fontWeight: FONT_WEIGHT,
    fontSize: `${sizePx}px`,
    lineHeight: LINE_HEIGHT,
  });

  return (
    <div ref={boxRef} className="relative h-full w-full select-none">
      {reduced ? (
        layout && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center whitespace-nowrap text-fg"
            style={{ ...textStyle(layout.nameSize), opacity: staticNameOpacity }}
          >
            {layout.nameLines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </motion.div>
        )
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0"
        />
      )}

      {layout && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center whitespace-nowrap text-fg-muted"
          style={{
            ...textStyle(layout.titleSize),
            opacity: titleOpacity,
            y: reduced ? 0 : titleY,
          }}
        >
          {layout.titleLines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </motion.div>
      )}
    </div>
  );
}
