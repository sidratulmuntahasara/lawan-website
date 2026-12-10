import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Logo, QuoteButton } from "./ui";
import { company } from "../content/company";

export default function Header() {
  const { lang, t, href, switchTo } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  const links = [
    { to: href(), label: t.nav.home, end: true },
    { to: href("/services"), label: t.nav.services },
    { to: href("/projects"), label: t.nav.projects },
    { to: href("/about"), label: t.nav.about },
    { to: href("/contact"), label: t.nav.contact },
  ];
  const other = lang === "en" ? "ar" : "en";

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only fixed top-3 start-3 z-[100] btn btn-primary">{t.nav.skip}</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-ink/70 backdrop-blur-xl border-b border-line" : "bg-transparent border-b border-transparent"}`}>
        <div className="container-x flex h-[68px] items-center justify-between gap-6">
          <Link to={href()} className="flex items-center gap-3" onClick={() => setOpen(false)} aria-label={company.name}>
            <Logo size={40} />
            <span className="font-display text-[1.05rem] font-bold tracking-[.12em]">
              {lang === "ar" ? <span className="tracking-normal">{company.arabicShortName}</span> : company.wordmark}
              {lang === "en" && <span className="ms-2 hidden text-[.7rem] font-medium tracking-[.22em] text-muted sm:inline">ENGINEERING TURNING</span>}
            </span>
          </Link>
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `rounded-full px-4 py-2 text-[.92rem] font-medium transition-colors ${isActive ? "text-fg" : "text-muted hover:text-fg"}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => switchTo(other)} className="rounded-full border border-line px-3.5 py-2 text-[.82rem] font-semibold text-muted transition hover:border-white/25 hover:text-fg" aria-label={other === "ar" ? "العربية" : "English"}>
              {other === "ar" ? "عربي" : "EN"}
            </button>
            <QuoteButton className="hidden !py-2.5 !px-4 !text-[.88rem] lg:inline-flex" />
            <button className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? t.nav.close : t.nav.menu} aria-expanded={open}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      {/* mobile sheet */}
      <div className={`fixed inset-0 z-40 bg-ink/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <nav className="container-x flex h-full flex-col justify-center gap-2 pt-16">
          {links.map((l, i) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="font-display text-5xl font-semibold tracking-tight transition-all" style={{ transitionDelay: `${open ? 80 + i * 60 : 0}ms`, opacity: open ? 1 : 0, transform: open ? "none" : "translateY(18px)" }}>
              {l.label}
            </Link>
          ))}
          <div className="mt-8"><QuoteButton size="lg" /></div>
        </nav>
      </div>
    </>
  );
}
