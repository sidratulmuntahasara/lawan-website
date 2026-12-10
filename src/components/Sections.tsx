import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Home, Building2, Factory, Wind, Wrench, Store, Plus, Star, MapPin, Clock } from "lucide-react";
import { useLang } from "../lib/i18n";
import { company, mapsEmbedUrl, mapsOpenUrl } from "../content/company";
import { SERVICE_SLUGS } from "../content/copy";
import { SERVICE_PHOTOS, photoById } from "../content/gallery";
import { Reveal, SectionHead, useSpotlight, WhatsAppButton, QuoteButton } from "./ui";
import { Thumb } from "./Gallery";
import { prefersReducedMotion } from "../lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);


/* ---------------- Marquee ---------------- */
export function Marquee() {
  const { t } = useLang();
  const row = (rev = false) => (
    <div className={`marquee-track ${rev ? "rev" : ""}`} aria-hidden>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center">
          {t.marquee.map((w, i) => (
            <span key={`${k}-${i}`} className="flex items-center">
              <span className={`px-7 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-semibold leading-[1.3] ${(i + (rev ? 1 : 0)) % 2 ? "outline-text" : "text-fg/90"}`}>{w}</span>
              <span className="h-2 w-2 rotate-45 bg-accent" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
  return (
    <section className="relative overflow-hidden border-y border-line bg-ink py-10" aria-label="Parts">
      <div className="space-y-2">{row()}{row(true)}</div>
    </section>
  );
}

/* ---------------- Scroll-lit statement ---------------- */
export function Statement() {
  const { t } = useLang();
  const ref = useRef<HTMLParagraphElement>(null);
  const words = useMemo(() => t.statement.split(" "), [t.statement]);
  useEffect(() => {
    const el = ref.current!;
    const spans = el.querySelectorAll("span");
    if (prefersReducedMotion()) { gsap.set(spans, { opacity: 1 }); return; }
    const ctx = gsap.context(() => {
      gsap.fromTo(spans, { opacity: 0.14 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } });
    });
    return () => ctx.revert();
  }, [words]);
  return (
    <section className="relative bg-ink py-32 md:py-48">
      <div className="container-x">
        <p ref={ref} className="max-w-5xl font-display text-[clamp(1.9rem,4.6vw,4rem)] font-semibold leading-[1.14] tracking-tight rtl:leading-[1.5] rtl:tracking-normal">
          {words.map((w, i) => (<span key={i} className="inline-block pe-[.28em]" style={{ opacity: 0.14 }}>{w}</span>))}
        </p>
      </div>
    </section>
  );
}

/* ---------------- Services overview (home) ---------------- */
export function ServicesOverview() {
  const { lang, t, href } = useLang();
  const spot = useSpotlight();
  return (
    <section className="relative bg-ink py-24 md:py-36">
      <div className="container-x">
        <SectionHead eyebrow={t.services.eyebrow} title={t.services.title} intro={t.services.intro} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_SLUGS.map((s, i) => {
            const it = t.services.items[s];
            const cover = photoById(SERVICE_PHOTOS[s][0]);
            return (
              <Reveal key={s} delay={(i % 3) * 90}>
                <Link to={{ pathname: href("/services"), hash: `#${s}` }} onPointerMove={spot} className="card group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface2">
                    <Thumb id={cover.id} alt={lang === "ar" ? cover.ar : cover.en} className="transition duration-700 ease-out group-hover:scale-[1.06]" />
                    <span className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/40 backdrop-blur transition group-hover:border-accent group-hover:bg-accent group-hover:text-black"><ArrowUpRight size={18} className="flip-rtl" /></span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <span className="font-display text-sm font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-[1.45rem] text-fg">{it.title}</h3>
                    <p className="mt-2.5 text-[.98rem] text-muted">{it.short}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Materials: compact chips ---------------- */
export function Materials() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-surface py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_15%_30%,rgba(255,107,26,.09),transparent_70%)]" />
      <div className="container-x relative grid items-start gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <Reveal><span className="eyebrow">{t.services.materials}</span></Reveal>
          <Reveal delay={80}><h2 className="mt-5 text-[clamp(2rem,4.4vw,3.6rem)] grad-text">{t.materials.title}</h2></Reveal>
          <Reveal delay={160}><p className="mt-4 text-lg text-muted">{t.materials.sub}</p></Reveal>
        </div>
        <Reveal delay={120}>
          <ul className="flex flex-wrap gap-2.5 md:gap-3">
            {t.materials.list.map((m, i) => (
              <li key={m} className="rounded-full border border-line bg-white/[.04] px-5 py-2.5 text-[1.02rem] text-fg/90 transition hover:border-accent/60 hover:bg-accent/10 md:text-lg">
                <span className="me-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" style={{ opacity: 0.45 + ((i * 7) % 5) * 0.12 }} />{m}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Process: static, no scroll-jacking ---------------- */
export function Process() {
  const { t } = useLang();
  const spot = useSpotlight();
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-x">
        <SectionHead eyebrow={t.process.eyebrow} title={t.process.title} />
        <ol className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {t.process.steps.map((s, i) => (
            <Reveal key={i} delay={i * 70} as="li" className="list-none">
              <div className="card h-full p-6" onPointerMove={spot}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/15 font-display text-sm font-semibold text-accent">{i + 1}</span>
                <h3 className="mt-5 text-[1.2rem] text-fg">{s.t}</h3>
                <p className="mt-2.5 text-[.95rem] text-muted">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Industries ---------------- */
const ICONS = [Home, Building2, Factory, Wind, Wrench, Store];
export function Industries() {
  const { t } = useLang();
  const spot = useSpotlight();
  return (
    <section className="relative bg-surface py-24 md:py-36">
      <div className="container-x">
        <SectionHead eyebrow={t.industries.eyebrow} title={t.industries.title} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.industries.items.map((it, i) => {
            const Icon = ICONS[i] ?? Factory;
            return (
              <Reveal key={it.t} delay={(i % 3) * 90}>
                <div className="card h-full p-8" onPointerMove={spot}>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-white/5 text-accent"><Icon size={22} /></span>
                  <h3 className="mt-7 text-[1.35rem] text-fg">{it.t}</h3>
                  <p className="mt-3 text-muted">{it.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why ---------------- */
export function Why() {
  const { t } = useLang();
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-x">
        <Reveal><span className="eyebrow">{t.why.eyebrow}</span></Reveal>
        <div className="mt-10 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.items.map((it, i) => (
            <Reveal key={it.t} delay={i * 100}>
              <div className="hairline mb-6" />
              <span className="font-display text-sm font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[1.5rem] leading-tight text-fg">{it.t}</h3>
              <p className="mt-3 text-muted">{it.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews (only with real data) ---------------- */
export function Reviews() {
  const { t, lang } = useLang();
  if (!company.reviews.length && !company.reviewUrl) return null;
  return (
    <section className="bg-surface py-24 md:py-32">
      <div className="container-x">
        <SectionHead eyebrow={t.reviews.eyebrow} title={t.reviews.title} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {company.reviews.map((r) => (
            <Reveal key={r.name}>
              <figure className="card h-full p-8">
                <div className="flex gap-1 text-accent">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
                <blockquote className="mt-5 text-lg text-fg/90">“{r.quote}”</blockquote>
                <figcaption className="mt-6 text-sm text-muted">{r.name} · Google</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        {company.reviewUrl && <div className="mt-10"><a href={company.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{t.cta.review}<ArrowUpRight size={17} className="flip-rtl" /></a></div>}
        <span className="sr-only">{lang}</span>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const o = open === i;
        return (
          <div key={it.q}>
            <button className="flex w-full items-center justify-between gap-6 py-6 text-start" aria-expanded={o} onClick={() => setOpen(o ? null : i)}>
              <span className="font-display text-[clamp(1.15rem,2vw,1.55rem)] font-semibold tracking-tight rtl:tracking-normal">{it.q}</span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 ${o ? "rotate-45 border-accent bg-accent text-black" : ""}`}><Plus size={18} /></span>
            </button>
            <div className={`grid transition-all duration-500 ease-out ${o ? "grid-rows-[1fr] pb-7 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <p className="overflow-hidden text-lg text-muted">{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function Faq() {
  const { t } = useLang();
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-x grid gap-14 md:grid-cols-[.8fr_1.4fr]">
        <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <Reveal><FaqList items={t.faq.items} /></Reveal>
      </div>
    </section>
  );
}

/* ---------------- Location ---------------- */
export function MapEmbed({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const { t } = useLang();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: "250px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[28px] border border-line bg-surface ${className}`}>
      {on ? (
        <iframe title="Lawan Engineering Turning location map" src={mapsEmbedUrl()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="map-dark absolute inset-0 h-full w-full border-0" />
      ) : (
        <button onClick={() => setOn(true)} className="absolute inset-0 grid place-items-center text-muted"><span className="flex items-center gap-2"><MapPin size={18} />{t.location.showMap}</span></button>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10" />
    </div>
  );
}
export function Location() {
  const { lang, t } = useLang();
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <div className="container-x grid items-stretch gap-10 md:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <Reveal><span className="eyebrow">{t.location.eyebrow}</span></Reveal>
            <Reveal delay={80}><h2 className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] grad-text">{t.location.title}</h2></Reveal>
            <Reveal delay={160}>
              <ul className="mt-8 space-y-4 text-lg text-fg/85">
                <li className="flex gap-3"><MapPin className="mt-1.5 shrink-0 text-accent" size={20} />{company.address[lang]}</li>
                <li className="flex gap-3"><Clock className="mt-1.5 shrink-0 text-accent" size={20} />{company.hours ? company.hours[lang] : t.location.hoursSoon}</li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={240}>
            <div className="flex flex-wrap gap-3">
              <a href={mapsOpenUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{t.cta.directions}<ArrowUpRight size={17} className="flip-rtl" /></a>
              <WhatsAppButton />
            </div>
          </Reveal>
        </div>
        <Reveal className="min-h-[360px] md:min-h-[460px]"><MapEmbed className="h-full min-h-[360px] md:min-h-[460px]" /></Reveal>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
export function FinalCta({ children }: { children?: ReactNode }) {
  const { t } = useLang();
  return (
    <section className="relative isolate overflow-hidden bg-ink py-28 md:py-44">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[720px] w-[900px] max-w-[160vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(255,107,26,.26),transparent)]" />
      <svg className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-[.14] md:block" viewBox="0 0 400 400" fill="none" stroke="white" strokeWidth=".5">
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx="200" cy="200" r={40 + i * 16} strokeDasharray={`${2 + i} ${5 + i}`} />)}
      </svg>
      <div className="container-x text-center">
        <Reveal><h2 className="mx-auto max-w-4xl whitespace-pre-line text-[clamp(2.4rem,7vw,6rem)] grad-text">{t.finalCta.title}</h2></Reveal>
        <Reveal delay={120}><p className="mx-auto mt-7 max-w-xl text-lg text-muted md:text-xl">{t.finalCta.sub}</p></Reveal>
        <Reveal delay={220}><div className="mt-10 flex flex-wrap justify-center gap-3"><WhatsAppButton size="lg" /><QuoteButton size="lg" variant="ghost" />{children}</div></Reveal>
      </div>
    </section>
  );
}
