import ScanHeading from "./ScanHeading";
import { useRef, type PointerEvent } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects, type Project } from "../data";
import { Rosette } from "./Guilloche";

function Stack({ project, onOpen }: { project: Project; onOpen: (slug: string, from: HTMLElement) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const topImg = useRef<HTMLImageElement>(null);

  const tilt = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tx", `${(-x * 10).toFixed(2)}deg`);
    el.style.setProperty("--ty", `${(y * 8).toFixed(2)}deg`);
  };
  const reset = () => {
    ref.current?.style.setProperty("--tx", "0deg");
    ref.current?.style.setProperty("--ty", "0deg");
  };

  return (
    <button
      ref={ref}
      className="stack"
      onPointerMove={tilt}
      onPointerLeave={reset}
      onClick={() => topImg.current && onOpen(project.slug, topImg.current)}
      tabIndex={-1}
      aria-hidden="true"
    >
      {project.shots
        .slice()
        .reverse()
        .map((s, i, a) => (
          <span className={`stack-sheet sheet-${a.length - 1 - i}`} key={s.src}>
            <img
              ref={i === a.length - 1 ? topImg : undefined}
              src={s.src}
              alt=""
              loading="lazy"
              decoding="async"
              width={1440}
              height={900}
            />
          </span>
        ))}
    </button>
  );
}

function PendingStack() {
  return (
    <div className="stack stack-pending" aria-hidden="true">
      {[2, 1, 0].map((i) => (
        <span className={`stack-sheet sheet-${i}`} key={i}>
          {i === 0 && (
            <span className="pending-face">
              <Rosette className="pending-rosette" size={400} layers={6} />
              <span className="pending-label">Building now</span>
            </span>
          )}
        </span>
      ))}
    </div>
  );
}


function LiveProject({
  project,
  featured,
  flip,
  onOpen,
}: {
  project: Project;
  featured: boolean;
  flip: boolean;
  onOpen: (slug: string, from: HTMLElement) => void;
}) {
  return (
    <article className={`project${featured ? " project-featured" : " project-live"}${flip ? " project-flip" : ""}`}>
      <Stack project={project} onOpen={onOpen} />
      <div className="project-copy">
        <p className="project-status is-live">
          <span className="dot" aria-hidden="true" /> Live
        </p>
        <h3>{project.title}</h3>
        <p className="project-line">{project.oneLiner}</p>
        {project.proof && <p className="project-proof">{project.proof}</p>}
        <ul className="tags" aria-label="Topics">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-actions">
          <button
            className="btn btn-light"
            onClick={(e) => {
              const img = (e.currentTarget.closest(".project") as HTMLElement).querySelector(".sheet-0 img") as HTMLElement;
              onOpen(project.slug, img);
            }}
          >
            Read the case study <ArrowRight size={18} aria-hidden="true" />
          </button>
          <a className="link-quiet" href={project.live} target="_blank" rel="noopener">
            Open the live app <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Work({ onOpen }: { onOpen: (slug: string, from: HTMLElement) => void }) {
  const live = projects.filter((p) => p.status === "live");
  const pending = projects.filter((p) => p.status !== "live");
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="section-head">
        <ScanHeading id="work-title">Work</ScanHeading>
        <p className="section-sub">
          Each project is a working version of a task an analyst does on the job, with the thinking written up next to
          it.
        </p>
      </div>

      {live.map((p, i) => (
        <LiveProject key={p.slug} project={p} featured={i === 0} flip={i % 2 === 1} onOpen={onOpen} />
      ))}

      {pending.map((p) => (
        <article className="project project-pending" key={p.slug}>
          <PendingStack />
          <div className="project-copy">
            <p className="project-status">
              <span className="dot" aria-hidden="true" /> In progress
            </p>
            <h3>{p.title}</h3>
            <p className="project-line">{p.oneLiner}</p>
            <ul className="tags" aria-label="Topics">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
