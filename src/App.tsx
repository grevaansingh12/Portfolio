import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Intro from "./components/Intro";
import Hero from "./components/Hero";
import Work from "./components/Work";
import CaseStudy from "./components/CaseStudy";
import About from "./components/About";
import Leadership from "./components/Leadership";
import Certs from "./components/Certs";
import Footer from "./components/Footer";
import Dock from "./components/Dock";
import { PaperTexture } from "./components/Guilloche";
import type { BadgeTextures } from "./components/BadgeScene";
import { drawBadgeBack, drawBadgeFront, drawStrap } from "./lib/badgeArt";
import { projects } from "./data";

gsap.registerPlugin(ScrollTrigger);

const HOME_TITLE = "Grevaan Singh · Security, GRC and finance analyst portfolio";
const caseTitle = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? "Project";
const INTRO_KEY = "gs-intro-seen";
// Headings that have already played their scan reveal; it never replays within a visit.
const revealed = new Set<string>();

type Route = { name: "home" } | { name: "case"; slug: string };

function parseRoute(): Route {
  const m = window.location.hash.match(/^#case-([a-z0-9-]+)/);
  return m ? { name: "case", slug: m[1] } : { name: "home" };
}

const reducedMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function introWanted() {
  if (reducedMotion) return false;
  try {
    return !sessionStorage.getItem(INTRO_KEY) && parseRoute().name === "home";
  } catch {
    return true;
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseRoute);
  const [textures, setTextures] = useState<BadgeTextures | null>(null);
  const [frontSrc, setFrontSrc] = useState<string | null>(null);
  const [introOn, setIntroOn] = useState(introWanted);
  const [current, setCurrent] = useState("top");
  const lenis = useRef<Lenis | null>(null);
  const pendingScroll = useRef<string | null>(null);
  const firstRoute = useRef(true);

  // Draw the badge art once.
  useEffect(() => {
    let alive = true;
    Promise.all([drawBadgeFront("img/headshot-badge.jpg"), drawBadgeBack(), drawStrap()])
      .then(([front, back, strap]) => {
        if (!alive) return;
        setTextures({ front, back, strap });
        setFrontSrc(front.toDataURL("image/jpeg", 0.9));
      })
      .catch(() => setIntroOn(false));
    return () => {
      alive = false;
    };
  }, []);

  // Smooth scrolling, synced with ScrollTrigger.
  useEffect(() => {
    if (reducedMotion) return;
    const l = new Lenis({ lerp: 0.11 });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    if (introOn) lenis.current?.stop();
    else lenis.current?.start();
  }, [introOn]);

  // Track which section is in the middle of the screen, for the dock's "you are here" state.
  useEffect(() => {
    if (route.name !== "home") return;
    const ids = ["top", "work", "about", "leadership", "certs", "contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [route]);

  useEffect(() => {
    // Browser Back/Forward: a case page opens at its top; returning home lands on the work.
    const onHash = () => {
      const next = parseRoute();
      setRoute((prev) => {
        if (next.name === "case" && prev.name !== "case") {
          if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true });
          else window.scrollTo(0, 0);
        }
        if (next.name === "home" && prev.name === "case" && !pendingScroll.current) pendingScroll.current = "work";
        return prev.name === next.name && (prev.name !== "case" || (next.name === "case" && prev.slug === next.slug)) ? prev : next;
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Scroll to a section and move keyboard focus to its heading, so Tab continues from there.
  const scrollToId = useCallback((id: string, immediate = false) => {
    const target = id === "top" ? 0 : document.getElementById(id);
    if (target === null) return;
    // The Work section opens with a fade band; land past it, on the heading.
    const offset = id === "work" ? window.innerHeight * 0.1 : id === "top" ? 0 : -8;
    if (lenis.current) lenis.current.scrollTo(target, { offset, immediate, duration: 1.2 });
    else if (target === 0) window.scrollTo({ top: 0 });
    else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: immediate || reducedMotion ? "auto" : "smooth" });
    const heading =
      target === 0 ? document.querySelector<HTMLElement>(".hero-name") : target.querySelector<HTMLElement>("h2");
    heading?.focus({ preventScroll: true });
  }, []);

  // Scroll-linked motion on the home page: the scan-line headings.
  useLayoutEffect(() => {
    // Move focus to the new view's heading after in-site navigation (not on a fresh page load).
    if (route.name === "case" && !firstRoute.current) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>(".case-title")?.focus({ preventScroll: true }));
    }
    firstRoute.current = false;
    document.title = route.name === "case" ? `${caseTitle(route.slug)} · Grevaan Singh` : HOME_TITLE;
    if (route.name !== "home") return;
    const returning = Boolean(pendingScroll.current);
    if (pendingScroll.current) {
      const id = pendingScroll.current;
      pendingScroll.current = null;
      requestAnimationFrame(() => {
        scrollToId(id, true);
        const heading = document.querySelector<HTMLElement>(`#${id} h2`);
        heading?.focus({ preventScroll: true });
      });
    }
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      // Only the Work heading gets the scan line: it is the site's one dark reveal, so the motif stays rare.
      gsap.utils.toArray<HTMLElement>("#work .scan-heading").forEach((el) => {
        if (returning) revealed.add(el.id);
        if (revealed.has(el.id)) return;
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onStart: () => {
              revealed.add(el.id);
            },
          })
          .fromTo(el, { "--scan": "0%", "--scan-o": 1 }, { "--scan": "100%", duration: 1.2, ease: "expo.out" })
          .to(el, { "--scan-o": 0, duration: 0.5 }, "-=0.6");
      });
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [route, scrollToId]);

  const endIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode */
    }
    setIntroOn(false);
  }, []);

  const goHome = useCallback((sectionId = "work") => {
    const swap = () => {
      pendingScroll.current = sectionId;
      if (window.location.hash.startsWith("#case-")) window.location.hash = "#home";
      setRoute({ name: "home" });
    };
    if (reducedMotion) return swap();
    // Leaving a case study: a veil in the destination's colour (night for Work) rises over the page,
    // the view swaps underneath, then the veil lifts. Brightness only ever moves one way.
    const veil = document.createElement("div");
    veil.className = "route-veil";
    veil.style.background = sectionId === "work" ? "#070B16" : "#F2F5F9";
    document.body.appendChild(veil);
    gsap.fromTo(
      veil,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          swap();
          requestAnimationFrame(() =>
            gsap.to(veil, { opacity: 0, duration: 0.35, ease: "power2.out", onComplete: () => veil.remove() }),
          );
        },
      },
    );
  }, []);

  // Zoom the clicked screenshot up to fill the screen, then open the case study under it.
  const openProject = useCallback((slug: string, from: HTMLElement) => {
    const go = () => {
      window.location.hash = `#case-${slug}`;
      setRoute({ name: "case", slug });
      if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    };
    const img = from as HTMLImageElement;
    if (reducedMotion || !img.src) return go();
    const r = from.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.className = "zoom-layer";
    layer.style.cssText = `top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px;`;
    const clone = document.createElement("img");
    clone.src = img.currentSrc || img.src;
    clone.alt = "";
    layer.appendChild(clone);
    document.body.appendChild(layer);
    lenis.current?.stop();
    gsap
      .timeline()
      .to("#page", { opacity: 0, scale: 0.98, duration: 0.5, ease: "power2.in" }, 0)
      .to(layer, { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight, borderRadius: 0, duration: 0.8, ease: "expo.inOut" }, 0)
      // Screenshot settles to card stock first, so its text never crossfades over the case page's text.
      .to(clone, { opacity: 0, duration: 0.2, ease: "power1.in" }, "-=0.2")
      .call(() => {
        go();
        gsap.set("#page", { opacity: 1, scale: 1 });
        lenis.current?.start();
      })
      .to(layer, { opacity: 0, duration: 0.25, ease: "power1.out", onComplete: () => layer.remove() });
  }, []);

  const onDock = (id: string) => {
    if (route.name !== "home") goHome(id);
    else scrollToId(id);
  };

  return (
    <>
      <a className="skip-link" href="#page" onClick={(e) => { e.preventDefault(); scrollToId(route.name === "home" ? "work" : "top"); }}>
        Skip to content
      </a>
      <div id="page" inert={introOn ? true : undefined}>
        <PaperTexture />
        {route.name === "home" ? (
          <>
            <Hero
              textures={textures}
              frontSrc={frontSrc}
              ready={!introOn}
              reducedMotion={reducedMotion}
              onSeeWork={() => scrollToId("work")}
            />
            <main id="main">
              <Work onOpen={openProject} />
              <About />
              <Leadership />
              <Certs />
            </main>
          </>
        ) : (
          <CaseStudy slug={route.slug} onBack={() => goHome("work")} />
        )}
        <Footer reducedMotion={reducedMotion} />
      </div>
      <div inert={introOn ? true : undefined}>
        <Dock onGo={onDock} current={route.name === "case" ? "work" : current} onHome={route.name === "home"} />
      </div>
      {introOn && (frontSrc ? <Intro badgeSrc={frontSrc} onDone={endIntro} /> : <div className="intro" aria-hidden="true" />)}
    </>
  );
}
