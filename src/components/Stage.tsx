import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "../lib/i18n";
import { stageStore, labelStore } from "../lib/scrollStore";
import { webglSupported } from "../lib/useReducedMotion";
import { company } from "../content/company";
import { WhatsAppButton, QuoteButton } from "./ui";

const Scene = lazy(() => import("../scene/Scene"));
gsap.registerPlugin(ScrollTrigger);

/** Scroll ranges (0..1 of the stage) in which each text chapter is visible. */
const RANGES: Record<string, [number, number]> = {
  hero: [-1, 0.1], c1: [0.125, 0.265], c2: [0.325, 0.455], c3: [0.475, 0.655], c4: [0.745, 0.925], c5: [0.955, 2],
};
const ss = (t: number) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); };

function useMedia(q: string) {
  const [m, setM] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setM(mq.matches);
    mq.addEventListener("change", f); f();
    return () => mq.removeEventListener("change", f);
  }, [q]);
  return m;
}

function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_50%,rgba(255,107,26,.16),transparent_70%)]" />
      <svg viewBox="0 0 600 220" className="w-[min(90%,720px)] translate-x-[12%] opacity-90" fill="none">
        <defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f5f8" /><stop offset=".5" stopColor="#8d949f" /><stop offset="1" stopColor="#2a2d33" /></linearGradient></defs>
        <rect x="20" y="78" width="130" height="64" rx="6" fill="url(#m)" /><rect x="150" y="62" width="110" height="96" rx="6" fill="url(#m)" />
        <rect x="260" y="36" width="60" height="148" rx="8" fill="url(#m)" /><rect x="320" y="58" width="90" height="104" rx="6" fill="url(#m)" /><rect x="410" y="72" width="170" height="76" rx="6" fill="url(#m)" />
      </svg>
    </div>
  );
}

function Chapter({ id, children, pos = "left" }: { id: string; children: React.ReactNode; pos?: "left" | "bottom" }) {
  return (
  <div data-ch={id} className="stage-chapter" style={{ opacity: id === "hero" ? 1 : 0 }}>
    <div className={`container-x flex h-full ${pos === "bottom" ? "items-end justify-center pb-28 text-center md:pb-24" : "items-end pb-32 md:items-center md:pb-0"}`}>
      <div className={pos === "bottom" ? "max-w-2xl" : "max-w-[34rem] md:max-w-[40rem]"}>{children}</div>
    </div>
  </div>
  );
}

function Copy({ c }: { c: { k: string; t: string; b: string } }) {
  return (
  <>
    <span className="eyebrow">{c.k}</span>
    <h2 className="mt-5 whitespace-pre-line text-[clamp(2.3rem,5.6vw,5rem)] grad-text">{c.t}</h2>
    <p className="mt-4 text-[1.06rem] text-muted md:text-lg">{c.b}</p>
  </>
  );
}

export default function Stage() {
  const { t, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const [gl, setGl] = useState(true);
  const [active, setActive] = useState(true);
  const mobile = useMedia("(max-width: 820px)");

  useEffect(() => { setGl(webglSupported()); }, []);

  // scroll progress -> store
  useEffect(() => {
    const el = root.current!;
    stageStore.p = 0; stageStore.target = 0;
    const st = ScrollTrigger.create({
      trigger: el, start: "top top", end: "bottom bottom",
      onUpdate: (s) => { stageStore.target = s.progress; },
    });
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "20% 0px" });
    io.observe(el);
    return () => { st.kill(); io.disconnect(); };
  }, []);

  // text chapters follow the damped progress, so copy stays locked to the 3D
  useEffect(() => {
    const els = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-ch]"));
    let raf = 0;
    let last = performance.now();
    const loop = () => {
      // damped progress lives here (real clock), so copy and 3D stay locked regardless of GPU speed
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const prevP = stageStore.p;
      const lam = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 40 : 7;
      stageStore.p += (stageStore.target - stageStore.p) * (1 - Math.exp(-lam * dt));
      const v = Math.abs(stageStore.p - prevP) / Math.max(dt, 0.001);
      stageStore.velocity += (v - stageStore.velocity) * (1 - Math.exp(-6 * dt));
      const p = stageStore.p;
      els.forEach((el) => {
        const [a, b] = RANGES[el.dataset.ch!];
        const f = 0.03;
        const inn = a < 0 ? 1 : ss((p - a) / f);
        const out = 1 - ss((p - (b - f)) / f);
        const o = Math.min(inn, out);
        el.style.opacity = String(o);
        el.style.transform = `translate3d(0,${(1 - inn) * 36 - (1 - out) * 36}px,0)`;
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
      });
      if (rail.current) rail.current.style.transform = `scaleY(${p})`;
      labels.current.forEach((el, i) => {
        if (!el) return;
        const L = labelStore[i];
        el.style.opacity = String(L.o);
        el.style.visibility = L.o < 0.01 ? "hidden" : "visible";
        const stag = 0;
        el.style.transform = `translate3d(${L.x}px,${L.y + stag + (1 - L.o) * 8}px,0) translate(-50%,-50%)`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [lang]);

  return (
    <section ref={root} className="relative h-[480vh]" aria-label="Lawan Engineering Turning">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ink">
        <div className="absolute inset-0">
          {gl ? <Suspense fallback={null}><Scene mobile={mobile} active={active} rtl={lang === "ar"} /></Suspense> : <Fallback />}
        </div>
        {/* legibility gradients */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(6,7,10,.78)_0%,rgba(6,7,10,.35)_38%,transparent_62%)] rtl:bg-[linear-gradient(270deg,rgba(6,7,10,.78)_0%,rgba(6,7,10,.35)_38%,transparent_62%)] max-md:bg-[linear-gradient(0deg,rgba(6,7,10,.92)_0%,rgba(6,7,10,.5)_42%,transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/80 to-transparent" />

        {/* HERO */}
        <Chapter id="hero">
          <span className="eyebrow rise" style={{ animationDelay: ".2s" }}>{t.hero.eyebrow}</span>
          <h1 className="mt-6 text-[clamp(3.6rem,10.5vw,9.6rem)] leading-[.9]">
            <span className="rise block grad-text !pb-[.03em]" style={{ animationDelay: ".35s" }}>{t.hero.line1}</span>
            <span className="rise block grad-accent !pb-[.03em]" style={{ animationDelay: ".5s" }}>{t.hero.line2}</span>
          </h1>
          <p className="rise mt-7 max-w-[34rem] text-[1.05rem] text-fg/75 md:text-xl" style={{ animationDelay: ".75s" }}>{t.hero.sub}</p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: ".95s" }}>
            <WhatsAppButton size="lg" />
            <QuoteButton size="lg" variant="ghost" />
          </div>
          <ul className="rise mt-10 hidden flex-wrap gap-x-7 gap-y-2 text-sm text-muted md:flex" style={{ animationDelay: "1.15s" }}>
            {t.hero.trust.map((x) => (<li key={x} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-accent" />{x}</li>))}
          </ul>
        </Chapter>

        <Chapter id="c1"><Copy c={t.stage.c1} /></Chapter>
        <Chapter id="c2"><Copy c={t.stage.c2} /></Chapter>
        <Chapter id="c3"><Copy c={t.stage.c3} /></Chapter>
        <Chapter id="c4" pos="bottom"><Copy c={t.stage.c4} /></Chapter>
        <Chapter id="c5">
          <Copy c={t.stage.c5} />
          <div className="mt-8 flex flex-wrap gap-3"><WhatsAppButton size="lg" /><QuoteButton size="lg" variant="ghost" /></div>
        </Chapter>

        {/* exploded-view labels, positioned by the 3D scene */}
        {(["tail", "seat", "flange", "shoulder", "thread"] as const).map((id, i) => (
          <div key={id} ref={(el) => { labels.current[i] = el; }} className="part-label pointer-events-none absolute left-0 top-0 z-10" style={{ visibility: "hidden" }}>
            <span>{String(i + 1).padStart(2, "0")}</span>{t.stage.labels[id]}
          </div>
        ))}

        {/* progress rail */}
        <div className="pointer-events-none absolute end-5 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-white/10 md:block">
          <div ref={rail} className="h-full w-full origin-top bg-accent" style={{ transform: "scaleY(0)" }} />
        </div>
        <div data-ch="hero" className="stage-chapter !inset-x-0 !top-auto bottom-6 hidden justify-center md:flex" style={{ pointerEvents: "none" }}>
          <div className="flex flex-col items-center gap-2 text-[.7rem] font-medium uppercase tracking-[.3em] text-muted">
            {t.hero.scroll}
            <span className="scroll-line block h-9 w-px bg-gradient-to-b from-accent to-transparent" />
          </div>
        </div>
        <span className="sr-only">{company.name}</span>
      </div>
    </section>
  );
}
