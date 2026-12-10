import { useLang } from "../lib/i18n";
import { useSeo } from "../lib/seo";
import { Reveal, useSpotlight } from "../components/ui";
import { FinalCta, Why, Industries, Process } from "../components/Sections";
import { Thumb } from "../components/Gallery";
import { SIGN_PHOTO } from "../content/gallery";
import { company } from "../content/company";

export default function About() {
  const { lang, t } = useLang();
  const spot = useSpotlight();
  useSeo({ ...t.meta.about, lang, path: "/about" });
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-20 pt-36 md:pb-28 md:pt-48">
        <div className="pointer-events-none absolute -top-40 start-0 h-[520px] w-[900px] max-w-[160vw] bg-[radial-gradient(closest-side,rgba(255,107,26,.15),transparent)]" />
        <div className="container-x relative">
          <Reveal><h1 className="max-w-5xl text-[clamp(2.6rem,7vw,6.2rem)] grad-text">{t.about.h1}</h1></Reveal>
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.25fr_.75fr] lg:gap-16">
            <div className="space-y-7">
              <Reveal><p className="text-xl leading-relaxed text-fg/90 md:text-2xl">{t.about.body1}</p></Reveal>
              <Reveal delay={120}><p className="text-xl leading-relaxed text-muted md:text-2xl">{t.about.body2}</p></Reveal>
              {(company.established || company.licenceNo) && (
                <Reveal delay={200}><p className="text-muted">{company.established && <>Est. {company.established}</>}{company.established && company.licenceNo && " · "}{company.licenceNo && <>{t.footer.licence}: {company.licenceNo}</>}</p></Reveal>
              )}
            </div>
            <Reveal delay={160}>
              <figure className="overflow-hidden rounded-3xl border border-line">
                <div className="aspect-square bg-surface2"><Thumb id={SIGN_PHOTO} alt={t.about.signCaption} eager /></div>
                <figcaption className="px-5 py-3 text-sm text-muted">{t.about.signCaption}</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-surface py-20 md:py-24">
        <div className="container-x">
          <Reveal><span className="eyebrow">{t.about.valuesTitle}</span></Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.about.values.map((v, i) => (
              <Reveal key={v.t} delay={i * 100}>
                <div className="card h-full p-9" onPointerMove={spot}>
                  <span className="font-display text-sm font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-3xl text-fg">{v.t}</h3>
                  <p className="mt-3 text-lg text-muted">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Why />
      <Industries />
      <Process />
      <FinalCta />
    </>
  );
}
