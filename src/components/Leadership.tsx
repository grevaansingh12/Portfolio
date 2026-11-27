import ScanHeading from "./ScanHeading";
// A deck of leadership cards. The front card flips to the back of the deck on "Next".
import { useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ImageIcon } from "lucide-react";
import { leadership } from "../data";


export default function Leadership() {
  const [front, setFront] = useState(0);
  const n = leadership.length;
  const go = (d: number) => setFront((f) => (f + d + n) % n);

  return (
    <section className="leadership" id="leadership" aria-labelledby="lead-title">
      <div className="section-head">
        <ScanHeading id="lead-title">Leadership</ScanHeading>
        <p className="section-sub">Where I've run things, taught things, and stood up in front of a room.</p>
      </div>

      <div className="deck-wrap">
        <div className="deck" aria-roledescription="carousel" aria-label="Leadership roles">
          {leadership.map((r, i) => {
            const pos = (i - front + n) % n;
            return (
              <article
                key={r.title + r.org}
                className="deck-card"
                data-pos={pos}
                aria-hidden={pos !== 0}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                inert={pos !== 0 ? true : undefined}
              >
                <div className="deck-photo">
                  {r.photo ? (
                    <img
                      src={r.photo.src}
                      width={r.photo.w}
                      height={r.photo.h}
                      alt={r.photo.alt}
                      loading="lazy"
                      style={{ "--pos": r.photo.pos, "--pos-m": r.photo.posMobile } as CSSProperties}
                    />
                  ) : (
                    <>
                      <span className="deck-initials">{r.initials}</span>
                      <span className="deck-photo-note">
                        <ImageIcon size={14} aria-hidden="true" /> Photo coming soon
                      </span>
                    </>
                  )}
                </div>
                <div className="deck-body">
                  <p className="deck-when">{r.when}</p>
                  <h3>{r.title}</h3>
                  <p className="deck-org">{r.org}</p>
                  <ul>
                    {r.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
        <ol className="deck-index" aria-label="All leadership roles">
          {leadership.map((r, i) => (
            <li key={r.title + r.org}>
              <button aria-current={i === front ? "true" : undefined} onClick={() => setFront(i)}>
                <img className="deck-index-logo" src={r.logo.src} width={r.logo.w} height={r.logo.h} alt="" loading="lazy" />
                <span className="deck-index-text">
                  <span className="deck-index-title">{r.title}</span>
                  <span className="deck-index-org">{r.org}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="deck-controls">
          <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous role">
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <p className="deck-count" aria-live="polite">
            {front + 1} / {n}
          </p>
          <button className="icon-btn" onClick={() => go(1)} aria-label="Next role">
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
