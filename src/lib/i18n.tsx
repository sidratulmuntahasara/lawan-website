import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { dict, type Dict } from "../content/copy";
import { dir, type Lang } from "../content/company";

type Ctx = { lang: Lang; t: Dict; isRtl: boolean; switchTo: (l: Lang) => void; href: (path?: string) => string };
const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const { lang: p } = useParams();
  const lang: Lang = p === "ar" ? "ar" : "en";
  const nav = useNavigate();
  const loc = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir(lang);
    try { localStorage.setItem("lang", lang); } catch { /* ignore */ }
  }, [lang]);

  const value: Ctx = {
    lang,
    t: dict[lang],
    isRtl: lang === "ar",
    href: (path = "") => `/${lang}${path ? (path.startsWith("/") ? path : "/" + path) : ""}`,
    switchTo: (l) => nav(loc.pathname.replace(/^\/(en|ar)/, `/${l}`) + loc.search + loc.hash),
  };
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error("useLang outside LangProvider");
  return c;
}
