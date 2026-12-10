import { SectionHead } from "../components/ui";
import { GalleryGrid } from "../components/Gallery";
import { FinalCta } from "../components/Sections";
import { useLang } from "../lib/i18n";
import { useSeo } from "../lib/seo";

export default function Projects() {
  const { lang, t } = useLang();
  useSeo({ ...t.meta.projects, lang, path: "/projects" });
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-20 pt-36 md:pb-28 md:pt-44">
        <div className="pointer-events-none absolute -top-40 start-1/2 h-[520px] w-[900px] max-w-[160vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,107,26,.16),transparent)]" />
        <div className="container-x relative">
          <SectionHead eyebrow={t.projects.eyebrow} title={t.projects.title} intro={t.projects.intro} />
          <div className="mt-12"><GalleryGrid /></div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
