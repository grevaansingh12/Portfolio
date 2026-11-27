// Security-printing line work (the patterns on banknotes and ID cards),
// returned as SVG path strings so the same art draws in SVG and on canvas.

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** A hypotrochoid rosette centred on (cx, cy). R and r should be integers. */
export function rosettePath(
  cx: number,
  cy: number,
  R: number,
  r: number,
  d: number,
  scale = 1,
  rotation = 0,
  steps = 1400,
): string {
  const turns = r / gcd(R, r);
  const end = Math.PI * 2 * turns;
  const k = (R - r) / r;
  const cosR = Math.cos(rotation);
  const sinR = Math.sin(rotation);
  let out = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * end;
    const x0 = (R - r) * Math.cos(t) + d * Math.cos(k * t);
    const y0 = (R - r) * Math.sin(t) - d * Math.sin(k * t);
    const x = cx + (x0 * cosR - y0 * sinR) * scale;
    const y = cy + (x0 * sinR + y0 * cosR) * scale;
    out += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2);
  }
  return out + "Z";
}

/** A bundle of rosettes with slightly different pen offsets: the classic layered look. */
export function rosetteBundle(
  cx: number,
  cy: number,
  size: number,
  layers = 5,
  R = 96,
  r = 36,
): string[] {
  const out: string[] = [];
  const dMax = 22 + (layers - 1) * 4.5;
  const base = size / 2 / (R - r + dMax);
  for (let i = 0; i < layers; i++) {
    const d = 22 + i * 4.5;
    out.push(rosettePath(cx, cy, R, r, d, base * (1 - i * 0.045), i * 0.035));
  }
  return out;
}

/** Horizontal wave field, like the background lines on a cheque. */
export function waveField(
  width: number,
  height: number,
  lines = 18,
  amp = 10,
  freq = 0.012,
  phase = 0.35,
): string[] {
  const out: string[] = [];
  const gap = height / (lines + 1);
  for (let i = 1; i <= lines; i++) {
    let p = "";
    for (let x = 0; x <= width; x += 6) {
      const y =
        i * gap +
        amp * Math.sin(x * freq + i * phase) +
        amp * 0.45 * Math.sin(x * freq * 2.3 - i * phase * 1.7);
      p += (x === 0 ? "M" : "L") + x + " " + y.toFixed(2);
    }
    out.push(p);
  }
  return out;
}
