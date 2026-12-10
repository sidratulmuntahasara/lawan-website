import { Link } from "react-router-dom";
import { MessageCircle, Phone, FileText } from "lucide-react";
import { useLang } from "../lib/i18n";
import { waLink, telLink } from "../content/company";

export default function FloatingContact() {
  const { lang, t, href } = useLang();
  const wa = waLink(lang);
  const tel = telLink();
  const waProps = wa ? { href: wa, target: "_blank", rel: "noopener noreferrer" } : null;
  return (
    <>
      {/* desktop floating WhatsApp */}
      {waProps ? (
        <a {...waProps} aria-label="WhatsApp" className="pulse fixed bottom-6 end-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-wa text-[#04210f] shadow-[0_12px_40px_-8px_rgba(37,211,102,.7)] transition hover:scale-105 md:grid">
          <MessageCircle size={26} />
        </a>
      ) : (
        <Link to={href("/contact") + "#quote"} aria-label="WhatsApp" className="pulse fixed bottom-6 end-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-wa text-[#04210f] shadow-[0_12px_40px_-8px_rgba(37,211,102,.7)] transition hover:scale-105 md:grid">
          <MessageCircle size={26} />
        </Link>
      )}
      {/* mobile action bar */}
      <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-2 rounded-[22px] border border-line bg-ink/80 p-2 backdrop-blur-xl md:hidden" style={{ paddingBottom: "max(.5rem, env(safe-area-inset-bottom))" }}>
        {tel ? <a href={tel} className="flex flex-col items-center gap-1 rounded-2xl py-2.5 text-xs font-semibold"><Phone size={19} />{t.cta.call}</a> : <Link to={href("/contact")} className="flex flex-col items-center gap-1 rounded-2xl py-2.5 text-xs font-semibold"><Phone size={19} />{t.nav.contact}</Link>}
        {waProps ? <a {...waProps} className="flex flex-col items-center gap-1 rounded-2xl bg-wa py-2.5 text-xs font-bold text-[#04210f]"><MessageCircle size={19} />WhatsApp</a> : <Link to={href("/contact") + "#quote"} className="flex flex-col items-center gap-1 rounded-2xl bg-wa py-2.5 text-xs font-bold text-[#04210f]"><MessageCircle size={19} />WhatsApp</Link>}
        <Link to={href("/contact") + "#quote"} className="flex flex-col items-center gap-1 rounded-2xl bg-accent py-2.5 text-xs font-bold text-[#140700]"><FileText size={19} />{t.nav.quote}</Link>
      </div>
    </>
  );
}
