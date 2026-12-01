import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/geist";
import "./styles.css";
import App from "./App";
import { framedByAnotherSite } from "./frame";

const root = document.getElementById("root")!;

if (framedByAnotherSite()) {
  // GitHub Pages can't send X-Frame-Options or CSP frame-ancestors, so refuse
  // to render inside another site's frame (clickjacking defence).
  const a = Object.assign(document.createElement("a"), { href: window.location.href, target: "_top", rel: "noopener", textContent: "Open Grevaan Singh's portfolio in its own tab" });
  root.replaceChildren(a);
} else {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
