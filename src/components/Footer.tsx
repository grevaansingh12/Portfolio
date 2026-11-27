import { useRef, type PointerEvent } from "react";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import FlowTrail from "./FlowTrail";
import { logos, person } from "../data";

function scallopPath(cx: number, cy: number, r: number, bumps: number, depth: number) {
  let d = "";
  const steps = bumps * 24;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const rr = r + depth * Math.cos(a * bumps);
    d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(2) + " " + (cy + rr * Math.sin(a)).toFixed(2);
  }
  return d + "Z";
}

const SCALLOP = scallopPath(100, 100, 88, 12, 7);

function Sticker() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, ox: pos.current.x, oy: pos.current.y };
    ref.current?.classList.add("is-lifted");
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !ref.current) return;
    pos.current = { x: drag.current.ox + e.clientX - drag.current.x, y: drag.current.oy + e.clientY - drag.current.y };
    ref.current.style.translate = `${pos.current.x}px ${pos.current.y}px`;
  };
  const up = () => {
    drag.current = null;
    ref.current?.classList.remove("is-lifted");
  };

  return (
    <div className="sticker" ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <path d={SCALLOP} />
      </svg>
      <span>
        Hope to
        <br />
        connect with
        <br />
        you soon!
      </span>
    </div>
  );
}

export default function Footer({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <footer className="footer" id="contact" aria-labelledby="contact-title">
      <FlowTrail reducedMotion={reducedMotion} />
      <div className="footer-inner">
        <h2 id="contact-title" className="footer-title" tabIndex={-1}>
          Let's talk.
        </h2>
        <p className="footer-lede">
          I'm looking for entry-level analyst roles in security, GRC and finance after I graduate in May 2027. Email is
          the fastest way to reach me.
        </p>
        <ul className="contact-list">
          <li>
            <a href={`mailto:${person.email}`}>
              <Mail size={20} aria-hidden="true" /> {person.email}
            </a>
          </li>
          <li>
            <a href={person.linkedin} target="_blank" rel="noopener">
              <img className="contact-logo" src={logos.linkedin.src} width={logos.linkedin.w} height={logos.linkedin.h} alt="" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span></a>
          </li>
          <li>
            <a href={person.github} target="_blank" rel="noopener">
              <span className="github-mark" aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span></a>
          </li>
          <li>
            <a href={person.resume} target="_blank" rel="noopener">
              <FileText size={20} aria-hidden="true" /> Résumé (PDF)
            <span className="sr-only"> (opens in a new tab)</span></a>
          </li>
        </ul>
        <Sticker />
      </div>
      <p className="footer-base">© 2026 Grevaan Singh · No trackers, no cookies · Move your cursor through the dots</p>
    </footer>
  );
}
