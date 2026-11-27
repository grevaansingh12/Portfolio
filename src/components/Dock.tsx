import { Award, Briefcase, FileText, Flag, Home, Mail, User } from "lucide-react";
import { person } from "../data";

const items = [
  { id: "top", label: "Home", Icon: Home },
  { id: "work", label: "Work", Icon: Briefcase },
  { id: "about", label: "About", Icon: User },
  { id: "leadership", label: "Leadership", Icon: Flag },
  { id: "certs", label: "Credentials", Icon: Award },
  { id: "contact", label: "Contact", Icon: Mail },
];

export default function Dock({ onGo, current, onHome }: { onGo: (id: string) => void; current: string; onHome: boolean }) {
  return (
    <nav
      className="dock"
      aria-label="Sections"
      data-at-top={onHome && current === "top" ? "true" : undefined}
      data-home={onHome ? "true" : undefined}
    >
      <ul>
        {items.map(({ id, label, Icon }) => (
          <li key={id}>
            <button
              onClick={() => onGo(id)}
              aria-label={label}
              aria-current={current === id ? "location" : undefined}
              className={current === id ? "is-current" : undefined}
            >
              <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              <span className="dock-tip" aria-hidden="true">
                {label}
              </span>
            </button>
          </li>
        ))}
        <li className="dock-sep" aria-hidden="true" />
        <li>
          <a href={person.resume} target="_blank" rel="noopener" aria-label="Résumé (PDF, opens in a new tab)">
            <FileText size={20} strokeWidth={1.8} aria-hidden="true" />
            <span className="dock-tip" aria-hidden="true">
              Résumé
            </span>
          <span className="sr-only"> (opens in a new tab)</span></a>
        </li>
      </ul>
    </nav>
  );
}
