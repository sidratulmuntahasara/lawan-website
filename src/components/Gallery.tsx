import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "../lib/i18n";
import { CATS, HOME_TEASER, PHOTOS, full, photoById, thumb, type Cat, type Photo } from "../content/gallery";
import { Reveal, SectionHead } from "./ui";
import { lenisRef } from "./SmoothScroll";

const PAGE = 12;

/** Square thumbnail that fades in once decoded. Explicit size avoids layout shift. */
export function Thumb({ id, alt, className = "", eager = false }: { id: number; alt: string; className?: string; eager?: boolean }) {
  return (
    <img
      ref={(el) => { if (el?.complete && el.naturalWidth) el.classList.add("loaded"); }}
      src={thumb(id)}
      width={480}
      height={480}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={(e) => e.currentTarget.classList.add("loaded")}
      className={`img-fade h-full w-full object-cover ${className}`}
    />
  );
}

/* ---------------------------- Lightbox ---------------------------- */
function Lightbox({ list, index, onClose, onIndex }: { list: Photo[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { lang, t, isRtl } = useLang();
  const p = list[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const start = useRef<number | null>(null);
  const go = useCallback((d: number) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex]);

  useEffect(() => {
    lenisRef?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.documentElement.style.overflow = prev; lenisRef?.start(); };
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(isRtl ? -1 : 1);
      else if (e.key === "ArrowLeft") go(isRtl ? 1 : -1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go, onClose, isRtl]);

  // warm the neighbours
  useEffect(() => {
    [1, -1].forEach((d) => { const n = list[(index + d + list.length) % list.length]; const im = new Image(); im.src = full(n.id); });
  }, [index, list]);

  const alt = lang === "ar" ? p.ar : p.en;
  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex flex-col bg-black/92 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onPointerDown={(e) => { start.current = e.clientX; }}
      onPointerUp={(e) => {
        if (start.current == null) return;
        const dx = e.clientX - start.current; start.current = null;
        if (Math.abs(dx) > 60) go((dx < 0 ? 1 : -1) * (isRtl ? -1 : 1));
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-sm text-white/70 md:px-8" onPointerDown={(e) => e.stopPropagation()}>
        <span dir="ltr">{index + 1} / {list.length}</span>
        <button ref={closeRef} onClick={onClose} aria-label={t.projects.close} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"><X size={20} /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-20" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <img key={p.id} src={full(p.id)} alt={alt} decoding="async" className="lb-img max-h-full max-w-full select-none rounded-xl object-contain shadow-2xl" draggable={false} />
        <button onClick={() => go(isRtl ? 1 : -1)} onPointerDown={(e) => e.stopPropagation()} aria-label={t.projects.prev} className="absolute start-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/40 text-white transition hover:bg-white/20 md:grid"><ChevronLeft size={22} className="rtl:rotate-180" /></button>
        <button onClick={() => go(isRtl ? -1 : 1)} onPointerDown={(e) => e.stopPropagation()} aria-label={t.projects.next} className="absolute end-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/40 text-white transition hover:bg-white/20 md:grid"><ChevronRight size={22} className="rtl:rotate-180" /></button>
      </div>
      <p className="px-6 pb-6 pt-3 text-center text-[.95rem] text-white/80" onPointerDown={(e) => e.stopPropagation()}>{alt}</p>
    </div>,
    document.body,
  );
}

/* ---------------------------- Full gallery ---------------------------- */
export function GalleryGrid() {
  const { lang, t } = useLang();
  const [params, setParams] = useSearchParams();
  const raw = params.get("cat");
  const cat: Cat | "all" = (CATS as readonly string[]).includes(raw ?? "") ? (raw as Cat) : "all";
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);

  const list = cat === "all" ? PHOTOS : PHOTOS.filter((p) => p.cat === cat);
  useEffect(() => { setShown(PAGE); }, [cat]);
  const pick = (c: Cat | "all") => { const n = new URLSearchParams(params); if (c === "all") n.delete("cat"); else n.set("cat", c); setParams(n, { replace: true }); };

  const chip = (active: boolean) => `shrink-0 rounded-full border px-4 py-2.5 text-[.9rem] font-medium transition ${active ? "border-accent bg-accent text-black" : "border-line text-muted hover:border-white/25 hover:text-fg"}`;
  return (
    <>
      <div className="-mx-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label={t.projects.eyebrow}>
        <div className="flex w-max gap-2 md:w-auto md:flex-wrap">
          <button role="tab" aria-selected={cat === "all"} className={chip(cat === "all")} onClick={() => pick("all")}>{t.projects.all}</button>
          {CATS.map((c) => (<button key={c} role="tab" aria-selected={cat === c} className={chip(cat === c)} onClick={() => pick(c)}>{t.projects.cats[c]}</button>))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:gap-3.5 lg:grid-cols-4" key={cat}>
        {list.slice(0, shown).map((p, i) => {
          const alt = lang === "ar" ? p.ar : p.en;
          return (
            <button key={p.id} onClick={() => setOpen(i)} aria-label={alt} className="tile group relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface2">
              <Thumb id={p.id} alt={alt} eager={i < 4} className="transition duration-700 ease-out group-hover:scale-[1.06]" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-start text-[.82rem] leading-snug text-white opacity-0 transition duration-300 group-hover:opacity-100 max-md:hidden">{alt}</span>
            </button>
          );
        })}
      </div>

      {shown < list.length && (
        <div className="mt-10 text-center">
          <button className="btn btn-ghost" onClick={() => setShown((s) => s + PAGE)}>{t.projects.more} <span className="text-muted" dir="ltr">({list.length - shown})</span></button>
        </div>
      )}
      {open != null && <Lightbox list={list} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  );
}

/* ---------------------------- Home teaser ---------------------------- */
export function GalleryTeaser() {
  const { lang, t, href } = useLang();
  const items = HOME_TEASER.map(photoById);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={t.projects.eyebrow} title={t.projects.teaserTitle} />
          <Reveal><Link to={href("/projects")} className="btn btn-ghost">{t.cta.viewProjects}<ArrowUpRight size={17} className="flip-rtl" /></Link></Reveal>
        </div>
        <Reveal className="mt-12">
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3.5">
            {items.map((p, i) => {
              const alt = lang === "ar" ? p.ar : p.en;
              return (
                <button key={p.id} onClick={() => setOpen(i)} aria-label={alt} className="group relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface2">
                  <Thumb id={p.id} alt={alt} className="transition duration-700 ease-out group-hover:scale-[1.06]" />
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
      {open != null && <Lightbox list={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </section>
  );
}
