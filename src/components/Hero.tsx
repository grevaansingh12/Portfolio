import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, FileText } from "lucide-react";
import type { BadgeTextures } from "./BadgeScene";
import { Rosette } from "./Guilloche";
import SafeBoundary from "./SafeBoundary";
import { person } from "../data";

const BadgeScene = lazy(() => import("./BadgeScene"));

// Rendered by the error boundary when the 3D badge can't start; switches the hero to the flat badge.
function ReportFailure({ onFail }: { onFail: () => void }) {
  useEffect(() => onFail(), [onFail]);
  return null;
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero({
  textures,
  frontSrc,
  ready,
  reducedMotion,
  onSeeWork,
}: {
  textures: BadgeTextures | null;
  frontSrc: string | null;
  ready: boolean;
  reducedMotion: boolean;
  onSeeWork: () => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 901px)").matches);
  const [active, setActive] = useState(true);
  const [grabbed, setGrabbed] = useState(false);
  const [use3d] = useState(() => !reducedMotion && webglAvailable());

  // Start downloading the 3D badge while the intro plays, so it is ready when the shutter lifts.
  useEffect(() => {
    if (use3d) void import("./BadgeScene");
  }, [use3d]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    const mq = window.matchMedia("(min-width: 901px)");
    const onMq = () => setWide(mq.matches);
    mq.addEventListener("change", onMq);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const [failed, setFailed] = useState(false);
  const markFailed = useCallback(() => setFailed(true), []);
  const show3d = use3d && ready && textures && !failed;
  const staticBadge = frontSrc ? (
    <figure className="badge-static">
      <span className="badge-static-strap" aria-hidden="true" />
      <img
        src={frontSrc}
        alt="Grevaan Singh's access badge: Analyst, class of 2027, applying for GRC and audit, security operations, and finance analysis roles."
      />
    </figure>
  ) : null;


  return (
    <header className="hero" id="top" ref={hero}>
      <Rosette className="hero-rosette" size={720} layers={9} />
      <div className="hero-copy">
        <h1 className="hero-name" tabIndex={-1}>
          Grevaan
          <br />
          Singh
        </h1>
        <p className="hero-lede">
          I build working tools for the jobs analysts actually do: pricing breach risk, turning the numbers into a
          decision someone can sign off on, and next, ranking what to patch first.
        </p>
        <p className="hero-roles">
          Looking for entry-level roles in <strong>GRC and audit</strong>, <strong>security operations</strong>, and{" "}
          <strong>finance</strong>. Finance &amp; Technology at Bentley University, class of 2027, 3.77 GPA.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={onSeeWork}>
            See the work <ArrowDown size={18} aria-hidden="true" />
          </button>
          <a className="btn btn-secondary" href={person.resume} target="_blank" rel="noopener">
            <FileText size={18} aria-hidden="true" /> Résumé (PDF)
          <span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
      {show3d && wide && (
        <div className="badge-layer is-wide">
          <SafeBoundary fallback={<ReportFailure onFail={markFailed} />}>
            <Suspense fallback={null}>
              <BadgeScene
                textures={textures}
                active={active}
                onGrab={() => setGrabbed(true)}
                anchor={0.23}
                eventSource={hero}
              />
            </Suspense>
          </SafeBoundary>
        </div>
      )}
      <div className="hero-stage" ref={stage}>
        {show3d && !wide && (
          <div className="badge-layer">
            <SafeBoundary fallback={<ReportFailure onFail={markFailed} />}>
              <Suspense fallback={null}>
                <BadgeScene textures={textures} active={active} onGrab={() => setGrabbed(true)} />
              </Suspense>
            </SafeBoundary>
          </div>
        )}
        {!show3d && frontSrc && !use3d && staticBadge}
        {failed && staticBadge}
        {show3d && (
          <p className={`badge-hint ${grabbed ? "is-gone" : ""}`} aria-hidden="true">
            Drag the badge
          </p>
        )}
        {show3d && (
          <p className="sr-only">
            Grevaan Singh's access badge, hanging on a lanyard: Analyst, class of 2027, applying for GRC and audit,
            security operations, and finance analysis roles.
          </p>
        )}
      </div>
    </header>
  );
}
