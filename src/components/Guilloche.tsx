import { useMemo } from "react";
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
