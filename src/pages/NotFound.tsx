import { Link } from "react-router-dom";
import { useLang } from "../lib/i18n";
import { useSeo } from "../lib/seo";

export default function NotFound() {
  const { lang, t, href } = useLang();
  useSeo({ ...t.meta.notFound, lang, path: "/404" });
  return (
    <section className="grid min-h-[100svh] place-items-center bg-ink px-6 text-center">
      <div>
        <p className="font-display text-[clamp(6rem,24vw,18rem)] font-bold leading-none outline-text">404</p>
        <h1 className="mt-4 text-4xl grad-text">{t.notFound.h1}</h1>
        <p className="mt-4 text-muted">{t.notFound.body}</p>
        <Link to={href()} className="btn btn-primary mt-8">{t.notFound.home}</Link>
      </div>
    </section>
  );
}
