import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SectionHead, WhatsAppButton } from "../components/ui";
import { Materials, Process, FinalCta } from "../components/Sections";
import { Thumb } from "../components/Gallery";
import { SERVICE_SLUGS, type ServiceSlug } from "../content/copy";
import { SERVICE_PHOTOS, photoById } from "../content/gallery";
import { company } from "../content/company";
import { useLang } from "../lib/i18n";
import { useSeo } from "../lib/seo";

const isSlug = (h: string): h is ServiceSlug => (SERVICE_SLUGS as readonly string[]).includes(h);

export default function Services() {
  const { lang, t, href } = useLang();
  const loc = useLocation();
  const [active, setActive] = useState<ServiceSlug>(() => { const h = loc.hash.slice(1); return isSlug(h) ? h : SERVICE_SLUGS[0]; });
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});

  // deep links such as /en/services#ducting
  useEffect(() => { const h = loc.hash.slice(1); if (isSlug(h)) setActive(h); }, [loc.hash]);
  useEffect(() => { tabs.current[active]?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }, [active]);

  const ld = useMemo(() => [{
    "@context": "https://schema.org", "@type": "ItemList",
    itemListElement: SERVICE_SLUGS.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: t.services.items[s].title, description: t.services.items[s].intro, provider: { "@type": "LocalBusiness", name: company.name }, areaServed: "United Arab Emirates" } })),
  }], [t]);
  useSeo({ ...t.meta.services, lang, path: "/services", jsonLd: ld });

  const it = t.services.items[active];
  const idx = SERVICE_SLUGS.indexOf(active);
  const select = (s: ServiceSlug) => { setActive(s); try { history.replaceState(null, "", `#${s}`); } catch { /* ignore */ } };

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-36 md:pt-44">
        <div className="pointer-events-none absolute -top-40 start-1/2 h-[520px] w-[900px] max-w-[160vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,107,26,.18),transparent)]" />
        <div className="container-x relative pb-10">
          <SectionHead eyebrow={t.services.eyebrow} title={t.services.title} intro={t.services.intro} />
        </div>
        {/* tab bar */}
        <div className="sticky top-[68px] z-30 border-y border-line bg-ink/85 backdrop-blur-xl">
          <div className="container-x">
            <div className="-mx-5 overflow-x-auto px-5 py-3 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label={t.services.eyebrow}>
              <div className="flex w-max gap-2 md:w-auto md:flex-wrap">
                {SERVICE_SLUGS.map((s) => (
                  <button key={s} ref={(el) => { tabs.current[s] = el; }} role="tab" aria-selected={active === s} onClick={() => select(s)}
                    className={`shrink-0 rounded-full border px-4 py-2.5 text-[.92rem] font-medium transition ${active === s ? "border-accent bg-accent text-black" : "border-line text-muted hover:border-white/25 hover:text-fg"}`}>
                    {t.projects.cats[s]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container-x py-14 md:py-20">
          <div id={active} role="tabpanel" key={active} className="panel-in grid scroll-mt-40 items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <span className="font-display text-sm font-semibold text-accent" dir="ltr">{String(idx + 1).padStart(2, "0")} / {String(SERVICE_SLUGS.length).padStart(2, "0")}</span>
              <h2 className="mt-3 text-[clamp(2.2rem,5vw,4rem)] grad-text">{it.title}</h2>
              <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">{it.intro}</p>
              <p className="mt-9 text-sm font-semibold uppercase tracking-widest text-muted">{t.services.typical}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">{it.parts.map((p) => <span key={p} className="rounded-full border border-line bg-white/5 px-4 py-2 text-[.98rem]">{p}</span>)}</div>
              <div className="mt-10 flex flex-wrap gap-3">
                <WhatsAppButton size="lg" />
                <Link to={{ pathname: href("/projects"), search: `?cat=${active}` }} className="btn btn-ghost btn-lg">{t.cta.seeWork}<ArrowUpRight size={18} className="flip-rtl" /></Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 md:gap-3.5">
              {SERVICE_PHOTOS[active].map((id, i) => {
                const p = photoById(id);
                return (
                  <Link key={id} to={{ pathname: href("/projects"), search: `?cat=${active}` }} aria-label={lang === "ar" ? p.ar : p.en} className="group relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface2">
                    <Thumb id={id} alt={lang === "ar" ? p.ar : p.en} eager={i < 2} className="transition duration-700 ease-out group-hover:scale-[1.06]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <Materials />
      <Process />
      <FinalCta />
    </>
  );
}
