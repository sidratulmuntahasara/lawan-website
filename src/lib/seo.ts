import { useEffect } from "react";
import { company, type Lang } from "../content/company";

function setMeta(sel: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(sel);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
}

export function useSeo(opts: { title: string; description: string; lang: Lang; path: string; jsonLd?: object[] }) {
  const { title, description, lang, path, jsonLd } = opts;
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:locale"]', "property", "og:locale", lang === "ar" ? "ar_AE" : "en_AE");
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    const url = `${company.domain}/${lang}${path}`;
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:image"]', "property", "og:image", `${company.domain}/og.jpg`);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    document.head.querySelectorAll("link[data-seo]").forEach((n) => n.remove());
    const add = (rel: string, href: string, hreflang?: string) => {
      const l = document.createElement("link");
      l.rel = rel; l.href = href; l.setAttribute("data-seo", "1");
      if (hreflang) l.hreflang = hreflang;
      document.head.appendChild(l);
    };
    add("canonical", url);
    add("alternate", `${company.domain}/en${path}`, "en-AE");
    add("alternate", `${company.domain}/ar${path}`, "ar-AE");
    add("alternate", `${company.domain}/en${path}`, "x-default");
    document.head.querySelectorAll("script[data-seo-ld]").forEach((n) => n.remove());
    (jsonLd ?? []).forEach((obj) => {
      const s = document.createElement("script");
      s.type = "application/ld+json"; s.setAttribute("data-seo-ld", "1");
      s.text = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }, [title, description, lang, path, jsonLd]);
}

export function localBusinessSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: company.name,
    alternateName: company.arabicName ?? undefined,
    url: `${company.domain}/${lang}`,
    description:
      "Steel fabrication and engineering turning workshop in Industrial Area 13, Sharjah, UAE: structures, railings, gates, ducting, custom equipment and precision turned parts.",
    logo: `${company.domain}/brand/logo-192.png`,
    image: `${company.domain}/og.jpg`,
    ...(company.landline || company.whatsapp ? { telephone: company.landline ?? `+${company.whatsapp}` } : {}),
    ...(company.email ? { email: company.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.streetAddress,
      addressLocality: "Sharjah",
      addressRegion: "Sharjah",
      addressCountry: "AE",
      ...(company.postalCode ? { postalCode: company.postalCode } : {}),
    },
    ...(company.coordinates
      ? { geo: { "@type": "GeoCoordinates", latitude: company.coordinates.latitude, longitude: company.coordinates.longitude } }
      : {}),
    areaServed: ["Sharjah", "Dubai", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "United Arab Emirates"],
    ...(company.social.length ? { sameAs: company.social.map((s) => s.url) } : {}),
  };
}
