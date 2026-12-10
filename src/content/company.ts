/**
 * SINGLE SOURCE OF TRUTH for every business fact on the site.
 *
 * Everything that is `null` / empty is UNVERIFIED. The site is written so it
 * degrades gracefully: a missing phone number hides the call button, a missing
 * review list hides the reviews, and so on. Fill these in (from the owner and
 * the trade licence) and the whole site, including SEO schema, updates.
 *
 * Verified from public directories (2GIS, Yango Maps, ReachUAE, UAE Business
 * Directory): trade name + address. Everything else must come from the owner.
 */
export type Lang = "en" | "ar";

export const company = {
  name: "Lawan Engineering Turning LLC",
  shortName: "Lawan Engineering",
  wordmark: "LAWAN",
  /** Confirm against the trade licence, probable: "لاوان للخراطة الهندسية ذ.م.م" */
  arabicName: "لاوان للخراطة الهندسية ذ.م.م" as string | null,
  arabicShortName: "لاوان للخراطة الهندسية",

  address: {
    en: "5, 2 Street, Industrial Area 13, Sharjah, United Arab Emirates",
    ar: "٥، شارع ٢، المنطقة الصناعية ١٣، الشارقة، الإمارات العربية المتحدة",
  },
  shortAddress: { en: "Industrial Area 13, Sharjah", ar: "المنطقة الصناعية ١٣، الشارقة" },
  streetAddress: "5, 2 Street, Industrial Area 13",

  // ---- FILL THESE IN (digits only for whatsapp, e.g. "971501234567") ----
  whatsapp: null as string | null,
  landline: null as string | null, // e.g. "+971 6 123 4567"
  email: null as string | null,
  /** e.g. { en: "Sat – Thu, 8:00 – 18:00", ar: "السبت – الخميس، ٨:٠٠ – ١٨:٠٠" } */
  hours: null as { en: string; ar: string } | null,
  /** Exact pin from the Google Business Profile, e.g. "https://maps.app.goo.gl/xxxx" */
  mapsUrl: null as string | null,
  /** Google review link, shows a "Review us on Google" button when set */
  reviewUrl: null as string | null,
  /** Approx. coordinates from a neighbouring listing, replace with the real pin. */
  coordinates: { latitude: 25.3038, longitude: 55.4315 } as { latitude: number; longitude: number } | null,
  postalCode: null as string | null,
  established: null as number | null,
  licenceNo: null as string | null,
  domain: "https://YOUR-DOMAIN.ae",

  social: [] as { name: "Instagram" | "Facebook" | "LinkedIn"; url: string }[],

  // ---- Only render if the owner provides REAL data ----
  reviews: [] as { name: string; rating: number; quote: string }[],
  certificates: [] as string[],
  stats: [] as { value: number; suffix?: string; label: { en: string; ar: string } }[],
};

export const dir = (l: Lang) => (l === "ar" ? "rtl" : "ltr");

/** Link builders: they fall back safely when a number is not filled in yet. */
export function waLink(lang: Lang, message?: string): string | null {
  if (!company.whatsapp) return null;
  const text =
    message ??
    (lang === "ar"
      ? "مرحباً، أرغب في الحصول على عرض سعر. القطعة/الخدمة: ___ الكمية: ___"
      : "Hello Lawan Engineering, I would like a quote. Part / service: ___ Quantity: ___");
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
}
export const telLink = (): string | null =>
  company.landline ? `tel:${company.landline.replace(/[^+\d]/g, "")}` : company.whatsapp ? `tel:+${company.whatsapp}` : null;
export const mailLink = (subject = "Quote request"): string | null =>
  company.email ? `mailto:${company.email}?subject=${encodeURIComponent(subject)}` : null;
export const mapsOpenUrl = (): string =>
  company.mapsUrl ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.name + " Industrial Area 13 Sharjah")}`;
export const mapsEmbedUrl = (): string =>
  company.coordinates && !company.mapsUrl
    ? `https://www.google.com/maps?q=${company.coordinates.latitude},${company.coordinates.longitude}&z=15&output=embed`
    : `https://www.google.com/maps?q=${encodeURIComponent(company.name + " Industrial Area 13 Sharjah")}&z=15&output=embed`;
