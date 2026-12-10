import Stage from "../components/Stage";
import { Marquee, Statement, ServicesOverview, Why, Reviews, FinalCta } from "../components/Sections";
import { GalleryTeaser } from "../components/Gallery";
import { useLang } from "../lib/i18n";
import { useSeo, localBusinessSchema } from "../lib/seo";
import { useMemo } from "react";

export default function Home() {
  const { lang, t } = useLang();
  const ld = useMemo(() => [localBusinessSchema(lang)], [lang]);
  useSeo({ ...t.meta.home, lang, path: "", jsonLd: ld });
  return (
    <>
      <Stage />
      <Marquee />
      <Statement />
      <ServicesOverview />
      <GalleryTeaser />
      <Why />
      <Reviews />
      <FinalCta />
    </>
  );
}
