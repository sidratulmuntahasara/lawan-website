/**
 * Photo manifest. Files live in /public/photos:
 *   {id}.webp    full image (long edge <= 1400px)  -> lightbox
 *   {id}-t.webp  480x480 square thumbnail          -> grids
 * To add a photo: drop both files in, add one line here.
 */
export const CATS = ["structures", "railings", "ducting", "equipment", "machining", "custom"] as const;
export type Cat = (typeof CATS)[number];

export type Photo = { id: number; cat: Cat; en: string; ar: string };

export const PHOTOS: Photo[] = [
  // structures & shades
  { id: 62, cat: "structures", en: "V-shaped steel pergola with a clear roof", ar: "برجولا فولاذية على شكل V بسقف شفاف" },
  { id: 12, cat: "structures", en: "Louvre pergola in a villa courtyard", ar: "برجولا بشرائح في فناء فيلا" },
  { id: 10, cat: "structures", en: "White pergola with a wood-finish ceiling", ar: "برجولا بيضاء بسقف بتشطيب خشبي" },
  { id: 29, cat: "structures", en: "Louvred pergola at a building entrance", ar: "برجولا بشرائح عند مدخل مبنى" },
  { id: 40, cat: "structures", en: "Wood-finish slatted canopy", ar: "مظلة بشرائح بتشطيب خشبي" },
  { id: 56, cat: "structures", en: "Steel pergola frame with slatted panels", ar: "هيكل برجولا فولاذي بألواح مشرّحة" },
  { id: 63, cat: "structures", en: "Steel carport shade", ar: "مظلة سيارات فولاذية" },
  { id: 64, cat: "structures", en: "Louvre-clad building", ar: "مبنى مكسو بالشرائح" },
  { id: 57, cat: "structures", en: "Steel frame with louvres at night", ar: "هيكل فولاذي بشرائح ليلاً" },
  { id: 49, cat: "structures", en: "Lit steel canopy at night", ar: "مظلة فولاذية مضاءة ليلاً" },
  { id: 19, cat: "structures", en: "Curved cantilever carport", ar: "مظلة سيارات منحنية" },
  { id: 3, cat: "structures", en: "Carport shade being built", ar: "مظلة سيارات قيد التنفيذ" },
  { id: 16, cat: "structures", en: "Steel mezzanine frame", ar: "هيكل ميزانين فولاذي" },
  { id: 0, cat: "structures", en: "Steel platform frame", ar: "هيكل منصة فولاذية" },
  { id: 50, cat: "structures", en: "Mezzanine floor with handrails", ar: "أرضية ميزانين بدرابزين" },
  // railings, gates & stairs
  { id: 4, cat: "railings", en: "Black horizontal-bar stair railing", ar: "درابزين درج أسود بقضبان أفقية" },
  { id: 43, cat: "railings", en: "Balcony railing at sunset", ar: "درابزين شرفة عند الغروب" },
  { id: 9, cat: "railings", en: "Steel pool gate", ar: "بوابة فولاذية لمسبح" },
  { id: 45, cat: "railings", en: "Black steel pedestrian gate", ar: "بوابة مشاة فولاذية سوداء" },
  { id: 28, cat: "railings", en: "Spiral staircase", ar: "درج حلزوني" },
  { id: 20, cat: "railings", en: "Grey handrail along a walkway", ar: "درابزين رمادي لممر" },
  { id: 32, cat: "railings", en: "Black steel walkway railing", ar: "درابزين فولاذي أسود لممر" },
  // ducting & sheet metal
  { id: 2, cat: "ducting", en: "Galvanised ducting sections", ar: "قطع مجاري هواء مجلفنة" },
  { id: 36, cat: "ducting", en: "Industrial blower with exhaust duct", ar: "مروحة صناعية مع مجرى عادم" },
  { id: 53, cat: "ducting", en: "Blower fitted to a duct", ar: "مروحة مركّبة على مجرى هواء" },
  { id: 46, cat: "ducting", en: "Stainless steel louvre rack", ar: "حامل شرائح من الستانلس ستيل" },
  { id: 51, cat: "ducting", en: "Stainless steel vessel", ar: "وعاء من الستانلس ستيل" },
  { id: 1, cat: "ducting", en: "Stainless mesh filter baskets", ar: "سلال فلتر شبكية من الستانلس" },
  { id: 22, cat: "ducting", en: "Steel mesh guard cage", ar: "قفص حماية شبكي فولاذي" },
  { id: 21, cat: "ducting", en: "Perforated white steel plates", ar: "صفائح فولاذية بيضاء مثقّبة" },
  // custom equipment & frames
  { id: 59, cat: "equipment", en: "Screw conveyor inside a steel housing", ar: "ناقل لولبي داخل هيكل فولاذي" },
  { id: 13, cat: "equipment", en: "Blue steel frame", ar: "هيكل فولاذي أزرق" },
  { id: 15, cat: "equipment", en: "Red steel frame with machined blocks", ar: "هيكل فولاذي أحمر مع قطع مشغّلة" },
  { id: 37, cat: "equipment", en: "Red steel support stands", ar: "حوامل فولاذية حمراء" },
  { id: 48, cat: "equipment", en: "Red steel ladder", ar: "سلم فولاذي أحمر" },
  { id: 23, cat: "equipment", en: "Steel rack frames with cut plates", ar: "هياكل رفوف فولاذية مع صفائح مقصوصة" },
  { id: 54, cat: "equipment", en: "Steel frame table with glass top", ar: "طاولة بهيكل فولاذي وسطح زجاجي" },
  { id: 26, cat: "equipment", en: "Round table on a steel base", ar: "طاولة دائرية على قاعدة فولاذية" },
  // machined & plate parts
  { id: 52, cat: "machining", en: "Machined flanged rings", ar: "حلقات بفلنجات مشغّلة" },
  { id: 65, cat: "machining", en: "Drilled half-disc plate", ar: "صفيحة نصف دائرية مثقّبة" },
  { id: 5, cat: "machining", en: "Steel base plates", ar: "صفائح قاعدة فولاذية" },
  { id: 11, cat: "machining", en: "Steel poles with base plates", ar: "أعمدة فولاذية بصفائح قاعدة" },
  { id: 27, cat: "machining", en: "Bent steel pipe sections", ar: "قطع أنابيب فولاذية مثنية" },
  { id: 35, cat: "machining", en: "Anchor bolt assembly", ar: "تجميعة براغي تثبيت" },
  { id: 42, cat: "machining", en: "Rolled steel clamps and rings", ar: "أطواق وحلقات فولاذية" },
  // custom metalwork & décor
  { id: 68, cat: "custom", en: "Laser-cut white steel gazebo", ar: "جازيبو فولاذي أبيض بقص ليزر" },
  { id: 67, cat: "custom", en: "Brushed stainless steel fabrication", ar: "تصنيع من الستانلس ستيل المصقول" },
  { id: 55, cat: "custom", en: "Stainless umbrella stand", ar: "حامل مظلات من الستانلس" },
  { id: 60, cat: "custom", en: "Steel sculpture", ar: "منحوتة فولاذية" },
  { id: 66, cat: "custom", en: "Engineering drawing for a custom stool", ar: "رسم هندسي لمقعد مخصص" },
  { id: 69, cat: "custom", en: "Lawan Eng. Turning workshop sign", ar: "لافتة ورشة لاوان للخراطة الهندسية" },
];

export const SIGN_PHOTO = 69;
/** Photos shown on the home page teaser (uniform squares). */
export const HOME_TEASER = [62, 12, 4, 28, 36, 15, 52, 67];
/** Photos used inside each service panel (first one is the cover). */
export const SERVICE_PHOTOS: Record<Cat, number[]> = {
  structures: [62, 12, 10, 57],
  railings: [4, 43, 9, 28],
  ducting: [36, 53, 2, 51],
  equipment: [15, 59, 13, 37],
  machining: [52, 65, 5, 11],
  custom: [68, 67, 55, 60],
};

export const photoById = (id: number) => PHOTOS.find((p) => p.id === id)!;
export const thumb = (id: number) => `/photos/${id}-t.webp`;
export const full = (id: number) => `/photos/${id}.webp`;
