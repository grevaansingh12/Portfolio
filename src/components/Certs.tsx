import ScanHeading from "./ScanHeading";
import { certs, type Cert } from "../data";
import { SectionRosette } from "./Guilloche";

// Each credential shows its issuer's logo; an in-progress certification is shown greyed out until it is earned.
function SealList({ items, plain = false }: { items: Cert[]; plain?: boolean }) {
  return (
    <ul className="seal-grid">
      {items.map((c) => (
        <li key={c.name} className={`seal-item ${c.inProgress ? "is-pending" : ""} ${plain ? "is-plain" : ""}`}>
          <span className="seal" aria-hidden="true">
            <img src={c.logo.src} width={c.logo.w} height={c.logo.h} alt="" loading="lazy" />
          </span>
          <span className="seal-text">
            <span className="seal-name">{c.name}</span>
            <span className="seal-issuer">{c.issuer}</span>
            <span className="seal-when">{c.when}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Certs() {
  return (
    <section className="certs" id="certs" aria-labelledby="certs-title">
      <SectionRosette side="right" />
      <div className="section-head">
        <ScanHeading id="certs-title">Credentials</ScanHeading>
        <p className="section-sub">Industry certifications first, then the courses, job simulations and programs I've completed.</p>
      </div>
      <h3 className="group-title">Certifications</h3>
      <SealList items={certs.filter((c) => c.kind === "cert")} />
      <h3 className="group-title">Certificates and courses</h3>
      <SealList items={certs.filter((c) => c.kind === "course")} plain />
      <h3 className="group-title">Job simulations and programs</h3>
      <SealList items={certs.filter((c) => c.kind === "program")} plain />
    </section>
  );
}
