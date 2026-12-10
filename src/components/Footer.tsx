import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { useLang } from "../lib/i18n";
import { company, mapsOpenUrl, telLink, mailLink, waLink } from "../content/company";
import { Logo } from "./ui";
import { SERVICE_SLUGS } from "../content/copy";

export default function Footer() {
  const { lang, t, href } = useLang();
  const wa = waLink(lang);
  const tel = telLink();
  const mail = mailLink();
  const slugs = SERVICE_SLUGS;
  return (
    <footer className="relative border-t border-line bg-ink pb-28 pt-20 md:pb-12">
      <div className="container-x grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3"><Logo size={44} /><span className="font-display text-lg font-bold tracking-[.12em]">{lang === "ar" ? company.arabicShortName : company.wordmark}</span></div>
          <p className="mt-5 max-w-xs text-muted">{t.footer.tag}</p>
        </div>
        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-muted">{t.footer.links}</h4>
          <ul className="space-y-3">
            {[["/", t.nav.home], ["/services", t.nav.services], ["/projects", t.nav.projects], ["/about", t.nav.about], ["/contact", t.nav.contact]].map(([p, l]) => (
              <li key={p}><Link className="text-fg/85 transition hover:text-accent" to={href(p === "/" ? "" : p)}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-muted">{t.nav.services}</h4>
          <ul className="space-y-3">
            {slugs.map((s) => (
              <li key={s}><Link className="text-fg/85 transition hover:text-accent" to={{ pathname: href("/services"), hash: `#${s}` }}>{t.services.items[s].title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-muted">{t.footer.contact}</h4>
          <ul className="space-y-4 text-fg/85">
            <li className="flex gap-3"><MapPin size={18} className="mt-1 shrink-0 text-accent" /><a href={mapsOpenUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{company.address[lang]}</a></li>
            {tel && <li className="flex gap-3"><Phone size={18} className="mt-1 shrink-0 text-accent" /><a href={tel} dir="ltr" className="hover:text-accent">{company.landline ?? `+${company.whatsapp}`}</a></li>}
            {wa && <li className="flex gap-3"><MessageCircle size={18} className="mt-1 shrink-0 text-accent" /><a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-accent">WhatsApp</a></li>}
            {mail && <li className="flex gap-3"><Mail size={18} className="mt-1 shrink-0 text-accent" /><a href={mail} className="hover:text-accent">{company.email}</a></li>}
            {company.hours && <li className="flex gap-3"><Clock size={18} className="mt-1 shrink-0 text-accent" />{company.hours[lang]}</li>}
          </ul>
        </div>
      </div>
      <div className="container-x mt-16 flex flex-col gap-3 border-t border-line pt-8 text-sm text-muted md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} {lang === "ar" && company.arabicName ? company.arabicName : company.name}. {t.footer.rights}</span>
        {company.licenceNo && <span>{t.footer.licence}: {company.licenceNo}</span>}
      </div>
    </footer>
  );
}
