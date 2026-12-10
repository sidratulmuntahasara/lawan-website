import type { Lang } from "./company";

/**
 * All site copy, EN + AR. Arabic is written in natural Gulf business Arabic,
 * but have a native speaker give it one pass before launch.
 * No invented statistics, certificates, clients, reviews or years anywhere.
 */
const en = {
  meta: {
    home: {
      title: "Steel Fabrication & Engineering Turning in Sharjah | Lawan Engineering Turning",
      description:
        "Pergolas, carports, railings, gates, ducting, custom steelwork and precision turned parts from Industrial Area 13, Sharjah. Send a drawing or photo on WhatsApp for a quote.",
    },
    services: {
      title: "Steel Fabrication, Ducting & Turning Services in Sharjah | Lawan",
      description:
        "Structures and shades, railings and gates, ducting and sheet metal, custom equipment, precision turning and bespoke metalwork from Industrial Area 13, Sharjah.",
    },
    projects: {
      title: "Projects & Gallery | Steel Fabrication in Sharjah | Lawan",
      description:
        "Pergolas, carports, railings, gates, ducting, frames and machined parts built in our Sharjah workshop. Browse recent work.",
    },
    about: {
      title: "About Lawan Engineering Turning LLC | Industrial Area 13, Sharjah",
      description:
        "A steel fabrication and engineering turning workshop in Sharjah serving homeowners, contractors, factories and maintenance teams across the UAE.",
    },
    contact: {
      title: "Request a Quote | Lawan Engineering Turning, Industrial Area 13 Sharjah",
      description:
        "WhatsApp a photo or drawing, or fill in the form. Lawan Engineering Turning, 5, 2 Street, Industrial Area 13, Sharjah.",
    },
    notFound: { title: "Page not found | Lawan Engineering Turning", description: "This part doesn't fit." },
  },
  nav: { home: "Home", services: "Services", projects: "Projects", about: "About", contact: "Contact", quote: "Get a quote", menu: "Menu", close: "Close", skip: "Skip to content" },
  cta: { whatsapp: "WhatsApp a photo", quote: "Request a quote", call: "Call us", directions: "Get directions", review: "Review us on Google", sendOnWhatsapp: "Send on WhatsApp", copy: "Copy request", copied: "Copied", viewProjects: "View all projects", seeWork: "See this work" },
  hero: {
    eyebrow: "Steel fabrication & engineering turning · Sharjah",
    line1: "Precision,",
    line2: "turned.",
    sub: "Pergolas, railings, ducting, custom steelwork and precision turned parts, built in our Sharjah workshop to your drawing or sample.",
    scroll: "Scroll",
    trust: ["Made to drawing or sample", "One-offs & projects", "Industrial Area 13, Sharjah"],
  },
  stage: {
    c1: { k: "01 · Send it", t: "Bring the drawing.\nOr the broken part.", b: "A PDF, a sketch, a photo on WhatsApp, or the worn part itself. We measure, confirm the details with you, and quote." },
    c2: { k: "02 · The bar", t: "Every part starts\nas plain metal.", b: "Steel, stainless, brass, aluminium, bronze: chosen for the job, held in the chuck, ready to cut." },
    c3: { k: "03 · The cut", t: "Turned to\nyour drawing.", b: "Faced, turned, bored, grooved and threaded: one piece, or a full batch." },
    c4: { k: "04 · The detail", t: "Every feature,\nin its place.", b: "Shoulders, seats, grooves, flanges and threads, machined so the part fits the first time." },
    c5: { k: "05 · Yours next", t: "Send us yours.", b: "A photo or drawing on WhatsApp. We'll tell you what it takes." },
    labels: { tail: "Shaft end", seat: "Bearing seat", flange: "Flange", shoulder: "Shoulder", thread: "Thread" },
  },
  marquee: ["Pergolas", "Carports", "Railings", "Gates", "Stairs", "Mezzanines", "Ducting", "Louvres", "Frames", "Tanks", "Shafts", "Flanges"],
  statement:
    "From a single shaft to a full pergola. Steel, stainless and aluminium, measured carefully, built in our own workshop and finished to last. Send a photo or a drawing and we'll tell you what it takes.",
  services: {
    eyebrow: "Services",
    title: "What we build.",
    intro: "Steel and stainless fabrication, ducting, structures and precision machining, all from one workshop in Industrial Area 13, Sharjah.",
    typical: "Typical work",
    materials: "Materials",
    process: "How it works",
    learn: "See details",
    items: {
      structures: {
        title: "Structures & shades",
        short: "Pergolas, louvre roofs, carports, canopies, mezzanines and steel frames.",
        intro: "Steel and aluminium frames for villas and commercial sites: louvred and slatted pergolas, carport shades, canopies, platforms and mezzanine floors, fabricated to your site dimensions.",
        parts: ["Pergolas", "Louvre roofs", "Carports", "Canopies", "Mezzanine floors", "Steel frames", "Platforms"],
      },
      railings: {
        title: "Railings, gates & stairs",
        short: "Stair and balcony railings, pedestrian and pool gates, spiral stairs and ladders.",
        intro: "Painted and finished steel railings, handrails, gates, spiral and straight stairs and ladders for homes, pools, balconies and workplaces.",
        parts: ["Stair railings", "Balcony railings", "Gates", "Pool gates", "Spiral stairs", "Ladders", "Handrails"],
      },
      ducting: {
        title: "Ducting & sheet metal",
        short: "Galvanised and stainless ducting, blower housings, tanks, guards and filter frames.",
        intro: "Sheet-metal fabrication in galvanised and stainless steel: ducting runs, blower and fan housings, tanks and vessels, mesh guards and cages, and perforated plates.",
        parts: ["Ducting", "Blower housings", "Stainless tanks", "Mesh guards", "Filter frames", "Perforated plates"],
      },
      equipment: {
        title: "Custom equipment & frames",
        short: "Machine frames, skids, stands, racks, conveyors and one-off industrial equipment.",
        intro: "Built to your drawing or sample: equipment frames, support stands, racks, tables and trolleys, ladders, and fabricated housings such as screw conveyors.",
        parts: ["Machine frames", "Support stands", "Racks", "Skids", "Conveyors", "Ladders", "Trolleys"],
      },
      machining: {
        title: "Precision turning & parts",
        short: "Shafts, bushes, flanges, rings and plates, turned and drilled to drawing or copied from a sample.",
        intro: "Lathe turning, boring, threading, drilling and plate cutting for shafts, bushes, flanges, rings, base plates, couplings and replacement parts. One piece or a batch, to your drawing or copied from the worn part.",
        parts: ["Shafts", "Bushes", "Flanges", "Rings", "Base plates", "Couplings", "Spare parts"],
      },
      custom: {
        title: "Custom metalwork & décor",
        short: "Laser-cut screens, stainless pieces, furniture bases and one-off designs.",
        intro: "Decorative and bespoke work in steel and stainless: laser-cut gazebos and screens, tables and stands, umbrella stands, signage lettering and sculptural pieces, from drawing to finished piece.",
        parts: ["Laser-cut screens", "Gazebos", "Table bases", "Stainless pieces", "Signage", "Sculptures"],
      },
    },
  },
  projects: {
    eyebrow: "Projects",
    title: "Work from our workshop.",
    intro: "Recent fabrication, railings, ducting, structures and machined parts. Tap any photo to enlarge.",
    teaserTitle: "Recent work.",
    all: "All",
    cats: { structures: "Structures & shades", railings: "Railings & gates", ducting: "Ducting & sheet metal", equipment: "Equipment & frames", machining: "Machined parts", custom: "Custom metalwork" },
    more: "Show more",
    prev: "Previous photo",
    next: "Next photo",
    close: "Close",
    photo: "Photo",
    of: "of",
  },
  materials: { title: "Materials we work with.", sub: "Not sure which to use? We'll recommend one.", list: ["Mild steel", "Galvanised steel", "Stainless 304 / 316", "Aluminium", "Alloy steel", "Cast iron", "Brass", "Bronze", "Copper", "Nylon", "PTFE"] },
  process: {
    eyebrow: "Process",
    title: "From drawing, or idea, to finished piece.",
    steps: [
      { t: "Send your requirement", d: "WhatsApp a photo, drawing or sketch with sizes, quantity and material, or visit the workshop." },
      { t: "Measure & confirm", d: "We check dimensions, fits and finish and agree them with you." },
      { t: "Quote & material", d: "We recommend suitable material and confirm price and delivery time." },
      { t: "Fabricate & machine", d: "Cut, bent, welded, turned, drilled and finished in our workshop." },
      { t: "Inspect & deliver", d: "Critical dimensions and finish are checked before handover." },
    ],
  },
  industries: {
    eyebrow: "Who we work with",
    title: "Built for people who build and maintain.",
    items: [
      { t: "Villas & homeowners", d: "Pergolas, carports, gates, railings and stairs for homes." },
      { t: "Contractors & developers", d: "Steel frames, canopies, mezzanines and metalwork to project drawings." },
      { t: "Factories & industry", d: "Frames, stands, guards, conveyors and replacement machine parts." },
      { t: "HVAC & MEP", d: "Ducting, blower housings, supports and mounting plates." },
      { t: "Workshops & maintenance teams", d: "Shafts, bushes, flanges and spare parts, turned to sample." },
      { t: "Commercial & hospitality", d: "Gates, railings, signage and décor for shops, pools and venues." },
    ],
  },
  why: {
    eyebrow: "Why Lawan",
    items: [
      { t: "Made to your drawing, or your sample", d: "A PDF, a sketch, or just the worn part. We confirm critical dimensions before cutting metal." },
      { t: "One-offs and projects", d: "A single urgent part or a full structure: the same care either way." },
      { t: "Straight answers", d: "Clear quotes, honest delivery times, and a straight answer if something isn't worth making." },
      { t: "Easy to reach", d: "In Industrial Area 13, Sharjah, close to Al Nahda and the Dubai border." },
    ],
  },
  reviews: { eyebrow: "Customers", title: "What our customers say." },
  faq: {
    eyebrow: "FAQ",
    title: "Quick answers.",
    items: [
      { q: "What do you make?", a: "Pergolas, carports and canopies, railings, gates and stairs, ducting and sheet metal, custom equipment and frames, precision turned parts, and bespoke metalwork." },
      { q: "Can you make something without a drawing?", a: "Yes. Send clear photos with key dimensions, or bring the worn part. We measure it, allow for wear and confirm critical sizes with you before we start." },
      { q: "Do you take small jobs, or only big projects?", a: "Both. Many jobs are a single urgent part; others are full structures. We also machine repeat batches to drawing." },
      { q: "Which materials do you work with?", a: "Mild and galvanised steel, stainless steel, aluminium, alloy steel, cast iron, brass, bronze, copper and engineering plastics such as nylon and PTFE. If you're unsure, we'll recommend one." },
      { q: "How do I get a price?", a: "Send a drawing or photo with dimensions, material and quantity on WhatsApp or through the quote form. We reply with a quotation or any questions." },
      { q: "How fast can you deliver?", a: "It depends on the job and the queue. Tell us if it's urgent and we'll say what's realistic. We confirm the delivery time with every quote." },
      { q: "Where are you located?", a: "5, 2 Street, Industrial Area 13, Sharjah, UAE. We work with customers from Sharjah, Dubai, Ajman and across the UAE." },
    ],
  },
  location: { eyebrow: "Visit the workshop", title: "Industrial Area 13, Sharjah.", hoursSoon: "Message us for working hours.", showMap: "Load map" },
  finalCta: { title: "Got a drawing,\nor an idea?", sub: "Send a photo on WhatsApp. We'll tell you what we can build, how long it takes and what it costs." },
  about: {
    h1: "About Lawan Engineering Turning",
    body1: "Lawan Engineering Turning LLC is a steel fabrication and engineering turning workshop in Industrial Area 13, Sharjah. We build structures, railings, gates, ducting and custom equipment, and machine precision parts, for homeowners, contractors, factories and maintenance teams across the UAE.",
    body2: "Our approach is simple: measure carefully, agree the details with the customer, and deliver work that fits the first time.",
    valuesTitle: "How we work",
    values: [
      { t: "Accuracy", d: "We measure twice and confirm fits before we cut." },
      { t: "Honesty", d: "Clear quotes, realistic delivery times, no surprises." },
      { t: "Reliability", d: "A stopped machine or an unfinished site costs money. We work to the deadline we give you." },
    ],
    signCaption: "Our workshop sign",
  },
  contact: {
    h1: "Request a quote",
    intro: "The fastest way to a price: WhatsApp us a photo or drawing. Or fill in the form and we'll turn it into a ready message.",
    info: "Workshop",
    address: "Address",
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    hours: "Hours",
    notSetNote: "Phone and WhatsApp details coming soon.",
    form: {
      name: "Full name", company: "Company (optional)", phone: "Phone / WhatsApp", service: "What do you need?", material: "Material", qty: "Quantity", message: "Describe the job", required: "Required",
      messagePh: "Sizes, what it's for, how urgent it is. You can also attach photos on WhatsApp after sending.",
      submit: "Prepare my request", services: ["Structures & shades", "Railings, gates & stairs", "Ducting & sheet metal", "Custom equipment & frames", "Turning & machined parts", "Custom metalwork", "Other"],
      materials: ["Not sure", "Mild steel", "Galvanised steel", "Stainless steel", "Aluminium", "Alloy steel", "Cast iron", "Brass / bronze / copper", "Nylon / PTFE", "Other"],
      successTitle: "Your request is ready.",
      successBody: "Send it on WhatsApp and attach your photos or drawing.",
      successNoWa: "Copy this message and send it to us. Direct contact details are coming soon.",
      errName: "Please enter your name", errPhone: "Please enter a valid phone number", errMsg: "Please describe the job (at least 10 characters)", errQty: "Enter a quantity of 1 or more",
      again: "Start another request",
    },
  },
  notFound: { h1: "This part doesn't fit.", body: "The page you're looking for isn't here.", home: "Back to home" },
  footer: { tag: "Steel fabrication and precision turning, Industrial Area 13, Sharjah.", links: "Explore", contact: "Contact", rights: "All rights reserved.", licence: "Trade licence" },
  error: { title: "Something went wrong.", body: "Please reload the page.", reload: "Reload" },
};

const ar: typeof en = {
  meta: {
    home: {
      title: "حدادة وخراطة هندسية في الشارقة | لاوان للخراطة الهندسية",
      description: "برجولات ومظلات سيارات ودرابزين وبوابات ومجاري هواء وأعمال حديد مخصصة وقطع خراطة دقيقة من المنطقة الصناعية ١٣ بالشارقة. أرسل رسماً أو صورة عبر واتساب واحصل على عرض سعر.",
    },
    services: {
      title: "خدمات الحدادة ومجاري الهواء والخراطة في الشارقة | لاوان",
      description: "هياكل ومظلات، درابزين وبوابات، مجاري هواء وصفائح معدنية، معدات مخصصة، خراطة دقيقة وأعمال معدنية خاصة من المنطقة الصناعية ١٣ بالشارقة.",
    },
    projects: {
      title: "المشاريع ومعرض الأعمال | حدادة في الشارقة | لاوان",
      description: "برجولات ومظلات سيارات ودرابزين وبوابات ومجاري هواء وهياكل وقطع مشغّلة نُفّذت في ورشتنا بالشارقة. تصفّح أحدث أعمالنا.",
    },
    about: {
      title: "عن لاوان للخراطة الهندسية | المنطقة الصناعية ١٣ الشارقة",
      description: "ورشة حدادة وخراطة هندسية في الشارقة تخدم أصحاب المنازل والمقاولين والمصانع وفرق الصيانة في مختلف أنحاء الدولة.",
    },
    contact: {
      title: "اطلب عرض سعر | لاوان للخراطة الهندسية، المنطقة الصناعية ١٣ الشارقة",
      description: "أرسل صورة أو رسماً عبر واتساب أو عبّئ النموذج. لاوان للخراطة الهندسية، ٥، شارع ٢، المنطقة الصناعية ١٣، الشارقة.",
    },
    notFound: { title: "الصفحة غير موجودة | لاوان للخراطة الهندسية", description: "هذه القطعة لا تناسب المكان." },
  },
  nav: { home: "الرئيسية", services: "الخدمات", projects: "المشاريع", about: "من نحن", contact: "اتصل بنا", quote: "اطلب عرض سعر", menu: "القائمة", close: "إغلاق", skip: "تخطَّ إلى المحتوى" },
  cta: { whatsapp: "أرسل صورة عبر واتساب", quote: "اطلب عرض سعر", call: "اتصل بنا", directions: "الاتجاهات", review: "قيّمنا على جوجل", sendOnWhatsapp: "أرسل عبر واتساب", copy: "انسخ الطلب", copied: "تم النسخ", viewProjects: "عرض كل المشاريع", seeWork: "شاهد الأعمال" },
  hero: {
    eyebrow: "حدادة وخراطة هندسية · الشارقة",
    line1: "الدقة،",
    line2: "بإتقان.",
    sub: "برجولات ودرابزين ومجاري هواء وأعمال حديد مخصصة وقطع خراطة دقيقة، نصنعها في ورشتنا بالشارقة وفق رسمك أو عينتك.",
    scroll: "مرّر",
    trust: ["حسب الرسم أو العينة", "قطعة واحدة أو مشاريع", "المنطقة الصناعية ١٣، الشارقة"],
  },
  stage: {
    c1: { k: "١ · أرسل طلبك", t: "أحضر الرسم،\nأو القطعة المعطوبة.", b: "ملف PDF أو رسم يدوي أو صورة عبر واتساب، أو القطعة المتآكلة نفسها. نقيس ونؤكد التفاصيل معك ثم نرسل عرض السعر." },
    c2: { k: "٢ · الخامة", t: "كل قطعة تبدأ\nمن معدن خام.", b: "فولاذ، ستانلس ستيل، نحاس أصفر، ألمنيوم، برونز: نختار ما يناسب العمل، ونثبّته في الظرف جاهزاً للقطع." },
    c3: { k: "٣ · القطع", t: "نخرطها\nوفق رسمك.", b: "تسوية وخراطة وتجويف وتحزيز وتسنين: قطعة واحدة أو كمية كاملة." },
    c4: { k: "٤ · التفاصيل", t: "كل تفصيلة\nفي مكانها.", b: "أكتاف ومقاعد وأخاديد وفلنجات وسنون، تُشغَّل بدقة لتركب من المرة الأولى." },
    c5: { k: "٥ · دورك الآن", t: "أرسل لنا طلبك.", b: "صورة أو رسم عبر واتساب، ونخبرك بما يلزم." },
    labels: { tail: "طرف العمود", seat: "مقعد المحمل", flange: "فلنجة", shoulder: "كتف", thread: "سنون" },
  },
  marquee: ["برجولات", "مظلات سيارات", "درابزين", "بوابات", "سلالم", "ميزانين", "مجاري هواء", "شرائح", "هياكل", "خزانات", "أعمدة", "فلنجات"],
  statement: "من عمود واحد إلى برجولا كاملة. فولاذ وستانلس وألمنيوم، نقيسها بعناية ونصنعها في ورشتنا ونُنهيها لتدوم. أرسل صورة أو رسماً ونخبرك بما يلزم.",
  services: {
    eyebrow: "الخدمات",
    title: "ما نصنعه.",
    intro: "حدادة فولاذ وستانلس ومجاري هواء وهياكل وخراطة دقيقة، كلها من ورشة واحدة في المنطقة الصناعية ١٣ بالشارقة.",
    typical: "أعمال شائعة",
    materials: "الخامات",
    process: "كيف نعمل",
    learn: "التفاصيل",
    items: {
      structures: {
        title: "الهياكل والمظلات",
        short: "برجولات وسقوف بشرائح ومظلات سيارات ومظلات وميزانين وهياكل فولاذية.",
        intro: "هياكل فولاذ وألمنيوم للفلل والمواقع التجارية: برجولات بشرائح، مظلات سيارات، مظلات، منصات وأرضيات ميزانين، تُصنّع وفق مقاسات موقعك.",
        parts: ["برجولات", "سقوف بشرائح", "مظلات سيارات", "مظلات", "أرضيات ميزانين", "هياكل فولاذية", "منصات"],
      },
      railings: {
        title: "الدرابزين والبوابات والسلالم",
        short: "درابزين للسلالم والشرفات، بوابات للمشاة والمسابح، سلالم حلزونية وسلالم عادية.",
        intro: "درابزين وأيادي وبوابات وسلالم حلزونية ومستقيمة من الفولاذ المطلي والمشطّب للمنازل والمسابح والشرفات وأماكن العمل.",
        parts: ["درابزين سلالم", "درابزين شرفات", "بوابات", "بوابات مسابح", "سلالم حلزونية", "سلالم", "أيادي حماية"],
      },
      ducting: {
        title: "مجاري الهواء والصفائح المعدنية",
        short: "مجاري هواء مجلفنة وستانلس، أغلفة مراوح، خزانات، واقيات وإطارات فلاتر.",
        intro: "تصنيع صفائح معدنية من الفولاذ المجلفن والستانلس ستيل: مجاري هواء، أغلفة مراوح وشفاطات، خزانات وأوعية، واقيات وأقفاص شبكية، وصفائح مثقّبة.",
        parts: ["مجاري هواء", "أغلفة مراوح", "خزانات ستانلس", "واقيات شبكية", "إطارات فلاتر", "صفائح مثقّبة"],
      },
      equipment: {
        title: "معدات وهياكل مخصصة",
        short: "هياكل آلات، قواعد، حوامل، رفوف، نواقل ومعدات صناعية بقطعة واحدة.",
        intro: "نصنع وفق رسمك أو عينتك: هياكل معدات، حوامل دعم، رفوف، طاولات وعربات، سلالم، وأغلفة مصنّعة مثل النواقل اللولبية.",
        parts: ["هياكل آلات", "حوامل دعم", "رفوف", "قواعد", "نواقل", "سلالم", "عربات"],
      },
      machining: {
        title: "خراطة دقيقة وقطع مشغّلة",
        short: "أعمدة وجلب وفلنجات وحلقات وصفائح، تُخرط وتُثقب وفق الرسم أو تُنسخ من عينة.",
        intro: "خراطة وتجويف وتسنين وتثقيب وقص صفائح للأعمدة والجلب والفلنجات والحلقات وصفائح القاعدة والوصلات وقطع الغيار. قطعة واحدة أو كمية، وفق رسمك أو منسوخة من القطعة المتآكلة.",
        parts: ["أعمدة", "جلب", "فلنجات", "حلقات", "صفائح قاعدة", "وصلات", "قطع غيار"],
      },
      custom: {
        title: "أعمال معدنية خاصة وديكور",
        short: "حواجز بقص ليزر، قطع ستانلس، قواعد أثاث وتصاميم خاصة.",
        intro: "أعمال ديكور وتصاميم خاصة من الفولاذ والستانلس: جازيبو وحواجز بقص ليزر، طاولات وحوامل، حوامل مظلات، حروف لافتات وقطع فنية، من الرسم حتى القطعة النهائية.",
        parts: ["حواجز بقص ليزر", "جازيبو", "قواعد طاولات", "قطع ستانلس", "لافتات", "منحوتات"],
      },
    },
  },
  projects: {
    eyebrow: "المشاريع",
    title: "أعمال من ورشتنا.",
    intro: "أحدث أعمالنا في الحدادة والدرابزين ومجاري الهواء والهياكل والقطع المشغّلة. اضغط على أي صورة لتكبيرها.",
    teaserTitle: "أحدث الأعمال.",
    all: "الكل",
    cats: { structures: "الهياكل والمظلات", railings: "الدرابزين والبوابات", ducting: "مجاري الهواء والصفائح", equipment: "المعدات والهياكل", machining: "قطع مشغّلة", custom: "أعمال معدنية خاصة" },
    more: "عرض المزيد",
    prev: "الصورة السابقة",
    next: "الصورة التالية",
    close: "إغلاق",
    photo: "صورة",
    of: "من",
  },
  materials: { title: "الخامات التي نعمل بها.", sub: "لست متأكداً أيها تختار؟ نرشّح لك المناسب.", list: ["فولاذ طري", "فولاذ مجلفن", "ستانلس ٣٠٤ / ٣١٦", "ألمنيوم", "فولاذ سبائكي", "حديد زهر", "نحاس أصفر", "برونز", "نحاس أحمر", "نايلون", "PTFE"] },
  process: {
    eyebrow: "طريقة العمل",
    title: "من الرسم، أو الفكرة، إلى القطعة الجاهزة.",
    steps: [
      { t: "أرسل طلبك", d: "أرسل صورة أو رسماً أو مخططاً يدوياً عبر واتساب مع المقاسات والكمية والخامة، أو زر الورشة." },
      { t: "نقيس ونؤكد", d: "نتحقق من الأبعاد والتركيب والتشطيب ونتفق عليها معك." },
      { t: "السعر والخامة", d: "نرشّح الخامة المناسبة ونؤكد السعر ومدة التسليم." },
      { t: "التصنيع والتشغيل", d: "قص وثني ولحام وخراطة وتثقيب وتشطيب في ورشتنا." },
      { t: "الفحص والتسليم", d: "نفحص الأبعاد الحرجة والتشطيب قبل التسليم." },
    ],
  },
  industries: {
    eyebrow: "نعمل مع",
    title: "لمن يبنون ويصونون.",
    items: [
      { t: "الفلل وأصحاب المنازل", d: "برجولات ومظلات سيارات وبوابات ودرابزين وسلالم للمنازل." },
      { t: "المقاولون والمطورون", d: "هياكل فولاذية ومظلات وميزانين وأعمال معدنية وفق رسومات المشروع." },
      { t: "المصانع والصناعة", d: "هياكل وحوامل وواقيات ونواقل وقطع غيار للآلات." },
      { t: "التكييف والكهروميكانيك", d: "مجاري هواء وأغلفة مراوح ودعامات وصفائح تثبيت." },
      { t: "الورش وفرق الصيانة", d: "أعمدة وجلب وفلنجات وقطع غيار تُخرط وفق العينة." },
      { t: "المنشآت التجارية والضيافة", d: "بوابات ودرابزين ولافتات وديكور للمحال والمسابح والقاعات." },
    ],
  },
  why: {
    eyebrow: "لماذا لاوان",
    items: [
      { t: "حسب رسمك، أو عينتك", d: "ملف PDF أو رسم يدوي أو القطعة المتآكلة فقط. نؤكد المقاسات الحرجة قبل قطع المعدن." },
      { t: "قطعة واحدة أو مشاريع", d: "قطعة عاجلة واحدة أو هيكل كامل: بالاهتمام نفسه." },
      { t: "إجابات صريحة", d: "أسعار واضحة، ومواعيد تسليم صادقة، ورأي صريح إن كان شيء لا يستحق التصنيع." },
      { t: "سهل الوصول", d: "في المنطقة الصناعية ١٣ بالشارقة، قريباً من النهدة وحدود دبي." },
    ],
  },
  reviews: { eyebrow: "العملاء", title: "ماذا يقول عملاؤنا." },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "إجابات سريعة.",
    items: [
      { q: "ماذا تصنعون؟", a: "برجولات ومظلات سيارات ومظلات، درابزين وبوابات وسلالم، مجاري هواء وصفائح معدنية، معدات وهياكل مخصصة، قطع خراطة دقيقة، وأعمال معدنية خاصة." },
      { q: "هل يمكنكم التصنيع بدون رسم؟", a: "نعم. أرسل صوراً واضحة مع المقاسات الأساسية أو أحضر القطعة المتآكلة. نقيسها ونحتسب التآكل ونؤكد المقاسات الحرجة معك قبل البدء." },
      { q: "هل تقبلون الأعمال الصغيرة أم المشاريع الكبيرة فقط؟", a: "الاثنين. كثير من الأعمال قطعة عاجلة واحدة، وبعضها هياكل كاملة. كما ننفذ الكميات المتكررة وفق الرسم." },
      { q: "ما الخامات التي تعملون بها؟", a: "الفولاذ الطري والمجلفن والسبائكي، الستانلس ستيل، الألمنيوم، الحديد الزهر، النحاس الأصفر، البرونز، النحاس الأحمر والبلاستيك الهندسي مثل النايلون وPTFE. وإن لم تكن متأكداً نرشّح لك المناسب." },
      { q: "كيف أحصل على السعر؟", a: "أرسل رسماً أو صورة مع الأبعاد والخامة والكمية عبر واتساب أو من خلال نموذج الطلب. نرد عليك بعرض سعر أو بأسئلة توضيحية." },
      { q: "ما سرعة التسليم؟", a: "تعتمد على العمل وحجم الطلبات. أخبرنا إن كان الأمر عاجلاً ونذكر لك المتاح فعلياً. ونؤكد موعد التسليم مع كل عرض سعر." },
      { q: "أين موقعكم؟", a: "٥، شارع ٢، المنطقة الصناعية ١٣، الشارقة، الإمارات. نخدم العملاء في الشارقة ودبي وعجمان وجميع أنحاء الدولة." },
    ],
  },
  location: { eyebrow: "زر الورشة", title: "المنطقة الصناعية ١٣، الشارقة.", hoursSoon: "راسلنا لمعرفة ساعات العمل.", showMap: "عرض الخريطة" },
  finalCta: { title: "لديك رسم،\nأو فكرة؟", sub: "أرسل صورة عبر واتساب. نخبرك بما يمكننا تنفيذه ومدة التنفيذ والتكلفة." },
  about: {
    h1: "عن لاوان للخراطة الهندسية",
    body1: "لاوان للخراطة الهندسية ذ.م.م ورشة حدادة وخراطة هندسية في المنطقة الصناعية ١٣ بالشارقة. نصنع الهياكل والدرابزين والبوابات ومجاري الهواء والمعدات المخصصة، ونشغّل القطع الدقيقة، لأصحاب المنازل والمقاولين والمصانع وفرق الصيانة في أنحاء الدولة.",
    body2: "نهجنا بسيط: نقيس بعناية، ونتفق مع العميل على التفاصيل، ونسلّم عملاً يركب من المرة الأولى.",
    valuesTitle: "كيف نعمل",
    values: [
      { t: "الدقة", d: "نقيس مرتين ونؤكد التركيب قبل القص." },
      { t: "الصدق", d: "أسعار واضحة ومواعيد تسليم واقعية بلا مفاجآت." },
      { t: "الاعتمادية", d: "توقف الآلة أو تأخر الموقع يكلّف مالاً، ونلتزم بالموعد الذي نعطيك إياه." },
    ],
    signCaption: "لافتة ورشتنا",
  },
  contact: {
    h1: "اطلب عرض سعر",
    intro: "أسرع طريق للسعر: أرسل لنا صورة أو رسماً عبر واتساب. أو عبّئ النموذج وسنحوّله إلى رسالة جاهزة.",
    info: "الورشة",
    address: "العنوان",
    phone: "الهاتف",
    whatsapp: "واتساب",
    email: "البريد الإلكتروني",
    hours: "ساعات العمل",
    notSetNote: "أرقام الهاتف وواتساب ستتوفر قريباً.",
    form: {
      name: "الاسم الكامل", company: "الشركة (اختياري)", phone: "الهاتف / واتساب", service: "ماذا تحتاج؟", material: "الخامة", qty: "الكمية", message: "صف العمل", required: "مطلوب",
      messagePh: "المقاسات، الغرض منه، ومدى الاستعجال. يمكنك إرفاق الصور عبر واتساب بعد الإرسال.",
      submit: "جهّز طلبي", services: ["الهياكل والمظلات", "الدرابزين والبوابات والسلالم", "مجاري الهواء والصفائح", "معدات وهياكل مخصصة", "خراطة وقطع مشغّلة", "أعمال معدنية خاصة", "أخرى"],
      materials: ["لست متأكداً", "فولاذ طري", "فولاذ مجلفن", "ستانلس ستيل", "ألمنيوم", "فولاذ سبائكي", "حديد زهر", "نحاس أصفر / برونز / نحاس أحمر", "نايلون / PTFE", "أخرى"],
      successTitle: "طلبك جاهز.",
      successBody: "أرسله عبر واتساب وأرفق الصور أو الرسم.",
      successNoWa: "انسخ هذه الرسالة وأرسلها إلينا. بيانات التواصل المباشر ستتوفر قريباً.",
      errName: "يرجى إدخال الاسم", errPhone: "يرجى إدخال رقم هاتف صحيح", errMsg: "يرجى وصف العمل (١٠ أحرف على الأقل)", errQty: "أدخل كمية ١ أو أكثر",
      again: "طلب جديد",
    },
  },
  notFound: { h1: "هذه القطعة لا تناسب المكان.", body: "الصفحة التي تبحث عنها غير موجودة.", home: "العودة إلى الرئيسية" },
  footer: { tag: "حدادة فولاذ وخراطة دقيقة، المنطقة الصناعية ١٣، الشارقة.", links: "تصفح", contact: "التواصل", rights: "جميع الحقوق محفوظة.", licence: "رخصة تجارية" },
  error: { title: "حدث خطأ ما.", body: "يرجى إعادة تحميل الصفحة.", reload: "إعادة التحميل" },
};

export const dict = { en, ar };
export type Dict = typeof en;
export const t = (lang: Lang): Dict => dict[lang];

export const SERVICE_SLUGS = ["structures", "railings", "ducting", "equipment", "machining", "custom"] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
