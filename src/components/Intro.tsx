// Opening moment: the badge taps a card reader, a scan line passes, access is granted,
// and the shutter lifts on the site. Shown once per browser session; skippable.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Nfc } from "lucide-react";

export default function Intro({ badgeSrc, onDone }: { badgeSrc: string; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [granted, setGranted] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onDone();
  };

  const skip = () => {
    tl.current?.kill();
    gsap.to(root.current, { autoAlpha: 0, duration: 0.25, onComplete: finish });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });
      t.from(".intro-reader", { autoAlpha: 0, y: 16, duration: 0.5 })
        .from(".intro-badge", { yPercent: 130, xPercent: -40, rotate: -18, duration: 0.8 }, 0.15)
        .to(".intro-badge", { scale: 0.965, duration: 0.12, ease: "power2.in" }, 0.92)
        .to(".intro-badge", { scale: 1, duration: 0.3 }, 1.04)
        .to(".intro-led", { backgroundColor: "#8EC8FF", boxShadow: "0 0 18px 6px rgba(142,200,255,0.75)", duration: 0.25 }, 0.95)
        .fromTo(".intro-scan", { yPercent: -10, autoAlpha: 1 }, { yPercent: 1650, duration: 0.55, ease: "power1.inOut" }, 0.98)
        .set(".intro-scan", { autoAlpha: 0 }, 1.55)
        .call(() => setGranted(true), [], 1.5)
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "expo.inOut" }, 2.05);
      tl.current = t;
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") skip();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="intro" ref={root} style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
      <div className="intro-stage" aria-hidden="true">
        <div className="intro-reader">
          <span className="intro-led" />
          <Nfc size={34} strokeWidth={1.5} />
          <span className="intro-reader-label">
            Analyst
            <br />
            entrance
          </span>
        </div>
        <div className="intro-badge">
          <img src={badgeSrc} alt="" />
          <span className="intro-scan" />
        </div>
      </div>
      <p className="intro-status" role="status">
        {granted ? (
          <>
            <Check size={18} strokeWidth={2.4} aria-hidden="true" /> Access granted. Welcome in.
          </>
        ) : (
          "Reading credential…"
        )}
      </p>
      <button className="intro-skip" onClick={skip}>
        Skip intro
      </button>
    </div>
  );
}
