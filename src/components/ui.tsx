import { useEffect, useRef, type CSSProperties, type ReactNode, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { useLang } from "../lib/i18n";
import { waLink, telLink } from "../content/company";

export function Reveal({ children, delay = 0, className = "", as: Tag = "div", style }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "p" | "span"; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return (
    <T ref={ref as never} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </T>
  );
}

/** WhatsApp CTA. Falls back to the contact form until a number is configured. */
export function WhatsAppButton({ label, size = "", message, className = "" }: { label?: string; size?: "lg" | ""; message?: string; className?: string }) {
  const { lang, t, href } = useLang();
  const wa = waLink(lang, message);
  const cls = `btn btn-wa ${size === "lg" ? "btn-lg" : ""} ${className}`;
  const content = (<><MessageCircle size={19} strokeWidth={2.2} />{label ?? t.cta.whatsapp}</>);
  return wa ? (
    <a className={cls} href={wa} target="_blank" rel="noopener noreferrer">{content}</a>
  ) : (
    <Link className={cls} to={href("/contact") + "#quote"}>{content}</Link>
  );
}
export function QuoteButton({ size = "", className = "", variant = "primary" }: { size?: "lg" | ""; className?: string; variant?: "primary" | "ghost" }) {
  const { t, href } = useLang();
  return (
    <Link className={`btn ${variant === "primary" ? "btn-primary" : "btn-ghost"} ${size === "lg" ? "btn-lg" : ""} ${className}`} to={href("/contact") + "#quote"}>
      {t.cta.quote}
      <ArrowUpRight size={18} strokeWidth={2.4} className="flip-rtl" />
    </Link>
  );
}
export function CallButton({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const tel = telLink();
  if (!tel) return null;
  return <a className={`btn btn-ghost ${className}`} href={tel}><Phone size={18} />{t.cta.call}</a>;
}

/** Cursor spotlight for .card */
export function useSpotlight() {
  return (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
}

export function SectionHead({ eyebrow, title, intro, className = "" }: { eyebrow: string; title: ReactNode; intro?: string; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
      <Reveal delay={80}><h2 className="mt-5 text-[clamp(2.2rem,5.2vw,4.4rem)] grad-text">{title}</h2></Reveal>
      {intro && <Reveal delay={160}><p className="mt-6 text-lg text-muted max-w-2xl">{intro}</p></Reveal>}
    </div>
  );
}

export function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <img
      src="/brand/logo-160.webp"
      srcSet="/brand/logo-160.webp 1x, /brand/logo-320.webp 2x"
      width={size}
      height={size}
      alt=""
      decoding="async"
      className={`rounded-full ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
