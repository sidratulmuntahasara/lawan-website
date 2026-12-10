import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Phone, MessageCircle, Mail, Clock, Check, Copy } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useSeo, localBusinessSchema } from "../lib/seo";
import { company, waLink, telLink, mailLink, mapsOpenUrl } from "../content/company";
import { Reveal, SectionHead } from "../components/ui";
import { MapEmbed, FaqList } from "../components/Sections";

export default function Contact() {
  const { lang, t } = useLang();
  const f = t.contact.form;
  const ld = useMemo(() => [
    localBusinessSchema(lang),
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) },
  ], [lang, t]);
  useSeo({ ...t.meta.contact, lang, path: "/contact", jsonLd: ld });

  const schema = z.object({
    name: z.string().min(2, f.errName).max(80),
    company: z.string().max(80).optional(),
    phone: z.string().regex(/^[+\d][\d\s()-]{6,18}$/, f.errPhone),
    service: z.string(),
    material: z.string(),
    qty: z.coerce.number().min(1, f.errQty),
    message: z.string().min(10, f.errMsg).max(2000),
  });
  type FormData = z.input<typeof schema>;
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema) as never,
    defaultValues: { service: f.services[0], material: f.materials[0], qty: 1 },
  });
  const [done, setDone] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const onSubmit = (d: FormData) => {
    const msg = [
      lang === "ar" ? "طلب عرض سعر" : "Quote request",
      `${f.name}: ${d.name}`, d.company ? `${f.company.replace(/ \(.*\)/, "")}: ${d.company}` : "",
      `${f.phone}: ${d.phone}`, `${f.service}: ${d.service}`, `${f.material}: ${d.material}`, `${f.qty}: ${d.qty}`, "", d.message,
    ].filter(Boolean).join("\n");
    setDone(msg);
  };
  const wa = done ? waLink(lang, done) : null;
  const mail = done ? mailLink(lang === "ar" ? "طلب عرض سعر" : "Quote request") : null;

  const field = "w-full rounded-2xl border border-line bg-white/[.04] px-4 py-3.5 text-fg placeholder:text-muted/60 outline-none transition focus:border-accent focus:bg-white/[.07]";
  const label = "mb-2 block text-sm font-medium text-fg/80";
  const err = (m?: string) => (m ? <p className="mt-1.5 text-sm text-[#ff8a8a]" role="alert">{m}</p> : null);

  const tel = telLink();
  const w = waLink(lang);
  const em = mailLink();

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-20 pt-36 md:pb-24 md:pt-44">
        <div className="pointer-events-none absolute -top-32 start-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,107,26,.16),transparent)]" />
        <div className="container-x relative">
          <Reveal><h1 className="text-[clamp(2.8rem,7vw,6rem)] grad-text">{t.contact.h1}</h1></Reveal>
          <Reveal delay={100}><p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{t.contact.intro}</p></Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
            {/* form */}
            <Reveal>
              <div id="quote" className="card scroll-mt-28 p-6 md:p-10">
                {!done ? (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
                    <div><label className={label} htmlFor="name">{f.name} *</label><input id="name" className={field} {...register("name")} autoComplete="name" />{err(errors.name?.message)}</div>
                    <div><label className={label} htmlFor="company">{f.company}</label><input id="company" className={field} {...register("company")} autoComplete="organization" /></div>
                    <div><label className={label} htmlFor="phone">{f.phone} *</label><input id="phone" dir="ltr" inputMode="tel" placeholder="+971 5X XXX XXXX" className={field} {...register("phone")} autoComplete="tel" />{err(errors.phone?.message)}</div>
                    <div><label className={label} htmlFor="qty">{f.qty} *</label><input id="qty" type="number" min={1} className={field} {...register("qty")} />{err(errors.qty?.message)}</div>
                    <div><label className={label} htmlFor="service">{f.service}</label><select id="service" className={field} {...register("service")}>{f.services.map((s) => <option key={s} className="bg-surface">{s}</option>)}</select></div>
                    <div><label className={label} htmlFor="material">{f.material}</label><select id="material" className={field} {...register("material")}>{f.materials.map((s) => <option key={s} className="bg-surface">{s}</option>)}</select></div>
                    <div className="sm:col-span-2"><label className={label} htmlFor="message">{f.message} *</label><textarea id="message" rows={5} className={field} placeholder={f.messagePh} {...register("message")} />{err(errors.message?.message)}</div>
                    <div className="sm:col-span-2"><button className="btn btn-primary btn-lg w-full sm:w-auto" type="submit">{f.submit}</button></div>
                  </form>
                ) : (
                  <div className="py-4">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-wa/15 text-wa"><Check size={28} /></span>
                    <h2 className="mt-6 text-3xl text-fg">{f.successTitle}</h2>
                    <p className="mt-3 text-muted">{wa ? f.successBody : f.successNoWa}</p>
                    <pre className="mt-6 whitespace-pre-wrap rounded-2xl border border-line bg-black/30 p-5 text-start font-sans text-[.95rem] text-fg/90">{done}</pre>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg"><MessageCircle size={19} />{t.cta.sendOnWhatsapp}</a>}
                      {!wa && mail && <a href={mail + "&body=" + encodeURIComponent(done)} className="btn btn-primary btn-lg"><Mail size={19} />{company.email}</a>}
                      <button className="btn btn-ghost btn-lg" onClick={async () => { try { await navigator.clipboard.writeText(done); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ } }}>
                        <Copy size={18} />{copied ? t.cta.copied : t.cta.copy}
                      </button>
                      <button className="btn btn-ghost btn-lg" onClick={() => { setDone(null); reset(); }}>{f.again}</button>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>

            {/* info */}
            <Reveal delay={120}>
              <div className="card h-full p-6 md:p-10">
                <h2 className="text-2xl text-fg">{t.contact.info}</h2>
                <ul className="mt-7 space-y-6">
                  <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-accent" size={20} /><div><p className="text-sm text-muted">{t.contact.address}</p><a href={mapsOpenUrl()} target="_blank" rel="noopener noreferrer" className="text-lg hover:text-accent">{company.address[lang]}</a></div></li>
                  {tel && <li className="flex gap-4"><Phone className="mt-1 shrink-0 text-accent" size={20} /><div><p className="text-sm text-muted">{t.contact.phone}</p><a href={tel} dir="ltr" className="text-lg hover:text-accent">{company.landline ?? `+${company.whatsapp}`}</a></div></li>}
                  {w && <li className="flex gap-4"><MessageCircle className="mt-1 shrink-0 text-accent" size={20} /><div><p className="text-sm text-muted">{t.contact.whatsapp}</p><a href={w} target="_blank" rel="noopener noreferrer" className="text-lg hover:text-accent">WhatsApp</a></div></li>}
                  {em && <li className="flex gap-4"><Mail className="mt-1 shrink-0 text-accent" size={20} /><div><p className="text-sm text-muted">{t.contact.email}</p><a href={em} className="text-lg hover:text-accent">{company.email}</a></div></li>}
                  {company.hours && <li className="flex gap-4"><Clock className="mt-1 shrink-0 text-accent" size={20} /><div><p className="text-sm text-muted">{t.contact.hours}</p><p className="text-lg">{company.hours[lang]}</p></div></li>}
                </ul>
                {!tel && !w && !em && <p className="mt-8 rounded-2xl border border-line bg-white/[.03] p-4 text-sm text-muted">{t.contact.notSetNote}</p>}
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-8"><MapEmbed className="h-[360px] md:h-[420px]" /></Reveal>
        </div>
      </section>
      <section className="bg-surface py-20 md:py-28">
        <div className="container-x grid gap-12 md:grid-cols-[.8fr_1.4fr]">
          <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <Reveal><FaqList items={t.faq.items} /></Reveal>
        </div>
      </section>
    </>
  );
}
