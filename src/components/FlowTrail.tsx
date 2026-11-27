// A dotted trail that flows behind the cursor, like ink spreading through security-print dots.
// With no mouse (touch screens), the trail draws a slow loop on its own.
import { useEffect, useRef } from "react";

const CELL = 9;

export default function FlowTrail({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reducedMotion) return;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, cols = 0, rows = 0, dpr = 1;
    let field = new Float32Array(0);
    let raf = 0;
    let visible = false;
    let last: { x: number; y: number } | null = null;
    let lastMove = 0;
    let t0 = performance.now();

    const resize = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      field = new Float32Array(cols * rows);
    };

    const stamp = (x: number, y: number, strength = 1) => {
      const rad = 30;
      const c0 = Math.max(0, Math.floor((x - rad) / CELL));
      const c1 = Math.min(cols - 1, Math.ceil((x + rad) / CELL));
      const r0 = Math.max(0, Math.floor((y - rad) / CELL));
      const r1 = Math.min(rows - 1, Math.ceil((y + rad) / CELL));
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const dx = c * CELL + CELL / 2 - x;
          const dy = r * CELL + CELL / 2 - y;
          const v = Math.exp(-(dx * dx + dy * dy) / (2 * 11 * 11)) * 0.32 * strength;
          const i = r * cols + c;
          field[i] = Math.min(1, field[i] + v);
        }
      }
    };

    const stroke = (x: number, y: number, strength = 1) => {
      if (last) {
        const dx = x - last.x, dy = y - last.y;
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 4));
        for (let s = 1; s <= steps; s++) stamp(last.x + (dx * s) / steps, last.y + (dy * s) / steps, strength);
      } else stamp(x, y, strength);
      last = { x, y };
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      stroke(e.clientX - r.left, e.clientY - r.top);
      lastMove = performance.now();
    };
    const onLeave = () => (last = null);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      // Auto-draw a slow figure-eight when nobody is moving a mouse here.
      if (now - lastMove > 2500) {
        const t = (now - t0) / 1000;
        const x = w * (0.5 + 0.36 * Math.sin(t * 0.55));
        const y = h * (0.62 + 0.22 * Math.sin(t * 1.1));
        stroke(x, y, 1);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#FFFFFF";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const v = field[i];
          if (v < 0.03) {
            field[i] = 0;
            continue;
          }
          field[i] = v * 0.962;
          ctx.globalAlpha = Math.min(1, 0.4 + v);
          const s = 1 + v * 3.2;
          ctx.fillRect(c * CELL + CELL / 2 - s / 2, r * CELL + CELL / 2 - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };

    const start = () => {
      if (!raf) {
        t0 = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(host);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  return <canvas ref={ref} className="flow-trail" aria-hidden="true" />;
}
