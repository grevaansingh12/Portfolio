import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { rosetteBundle, waveField } from "../lib/guilloche";

export function Rosette({
  size = 600,
  layers = 7,
  className,
  R = 96,
  r = 36,
}: {
  size?: number;
  layers?: number;
  className?: string;
  R?: number;
  r?: number;
}) {
  const paths = useMemo(() => rosetteBundle(size / 2, size / 2, size * 0.98, layers, R, r), [size, layers, R, r]);
  return (
    <svg className={className} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" focusable="false">
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={size / 600} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

export function Waves({
  width = 1200,
  height = 300,
  lines = 22,
  className,
}: {
  width?: number;
  height?: number;
  lines?: number;
  className?: string;
}) {
  const paths = useMemo(() => waveField(width, height, lines, 9, 0.009, 0.32), [width, height, lines]);
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/**
 * Cheque-paper line work behind the light pages. The tile repeats without seams in both
 * directions: every frequency fits the tile width a whole number of times, and the line
 * phase steps by 2π/N so line N lands exactly where line 0 starts one tile lower.
 */
export function PaperTexture() {
  const W = 640;
  const N = 10;
  const gap = 22;
  const H = N * gap;
  const paths = useMemo(() => {
    const out: string[] = [];
    for (let i = -1; i <= N; i++) {
      const ph = (Math.PI * 2 * i) / N;
      let p = "";
      for (let x = 0; x <= W; x += 4) {
        const t = (Math.PI * 2 * x) / W;
        const y = i * gap + 7 * Math.sin(2 * t + ph) + 3 * Math.sin(5 * t - 2 * ph);
        p += (x === 0 ? "M" : "L") + x + " " + y.toFixed(2);
      }
      out.push(p);
    }
    return out;
  }, []);
  return (
    <svg className="paper-texture" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="paper-lines" width={W} height={H} patternUnits="userSpaceOnUse">
          {paths.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={1} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#paper-lines)" />
    </svg>
  );
}

/** A large rosette bleeding off one edge of a light section; it turns a few degrees as the section scrolls past. */
export function SectionRosette({ side }: { side: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      el,
      { rotate: side === "left" ? -14 : 14 },
      {
        rotate: side === "left" ? 14 : -14,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [side]);
  return (
    <div ref={ref} className={`section-rosette is-${side}`} aria-hidden="true">
      <Rosette size={720} layers={8} R={90} r={33} />
    </div>
  );
}
