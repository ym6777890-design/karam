export type ProjectCategory = "بورتريه فني" | "شارع وتوثيقي" | "مناسبات";
export type GalleryCategory = "الكل" | ProjectCategory;

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  alt: string;
  description: string;
}

export const categories: GalleryCategory[] = [
  "الكل",
  "بورتريه فني",
  "شارع وتوثيقي",
  "مناسبات",
];

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const siteConfig = {
  name: "محمود كرم",
  englishName: "Mahmoud Karam",
  profession: "مصور فوتوغرافي وصانع محتوى بصري",
  instagramHandle: "@mahmoudkaram.ph",
  instagramUrl: "https://www.instagram.com/mahmoudkaram.ph?dmpr=MWd5b2dsN20yMHpoMg==",
  phoneDisplay: "01126333656",
  phoneHref: "tel:+201126333656",
  whatsappNumber: "201126333656",
  whatsappHref: "https://wa.me/201126333656",
  profileImage: asset("assets/owner/mahmoud-karam-profile.jpg"),
  heroTitle: "أحوّل التفاصيل إلى صور تحكي قصتك.",
  heroDescription:
    "تصوير فوتوغرافي ومحتوى بصري للمطاعم والكافيهات والمتاجر، برؤية دافئة تُظهر روح المكان وتفاصيله.",
  aboutTitle: "صورة صادقة، بتفاصيل تستحق أن تُرى.",
  aboutCopy:
    "أنا محمود كرم، مصور فوتوغرافي وصانع محتوى بصري. أبحث في كل مشروع عن التفاصيل الصغيرة التي تمنح المكان شخصيته؛ ضوء على طاولة، ملمس منتج، أو لحظة عفوية لا تتكرر.",
  aboutDetail:
    "أعمل على صور ومقاطع قصيرة تناسب هوية المشروع وتقرّب تجربته من الناس، من أول فكرة التصوير وحتى اختيار اللقطات النهائية.",
  servicesTitle: "ماذا يمكننا أن نصنع معًا؟",
  gearTitle: "عدة خفيفة، ورؤية واضحة.",
  reasonsTitle: "الفرق في طريقة النظر.",
  galleryTitle: "صور تحكي الحكاية.",
  galleryDescription:
    "لقطات مختارة من أرشيف البورتريه والتوثيق. تتوفر نماذج المطاعم والكافيهات والمتاجر عند الطلب أو عبر إنستجرام.",
  contactTitle: "لنجعل فكرتك الإطار القادم.",
  contactDescription:
    "احكِ لي قليلًا عن مشروعك، وسأجهّز رسالة واتساب بالتفاصيل لتكمل التواصل مباشرة.",
  copyright: "محمود كرم للتصوير الفوتوغرافي",
} as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "newspaper-portrait",
    title: "حكاية من ورق",
    category: "شارع وتوثيقي",
    image: asset("assets/portfolio/01-editorial-newspaper-sepia.jpg"),
    alt: "رجل يقرأ صحيفة في لقطة توثيقية بطابع سيبيا",
    description: "بورتريه توثيقي يترك للحظة اليومية أن تحكي تفاصيلها.",
  },
  {
    id: "palm-shadows",
    title: "ظلال النخيل",
    category: "بورتريه فني",
    image: asset("assets/portfolio/02-portrait-palm-shadows.jpg"),
    alt: "بورتريه خارجي تحت ظلال سعف النخيل",
    description: "ضوء وظلال طبيعية تمنح البورتريه عمقًا وهدوءًا.",
  },
  {
    id: "eyes-and-light",
    title: "نافذة إلى الضوء",
    category: "بورتريه فني",
    image: asset("assets/portfolio/03-closeup-child-eyes.jpg"),
    alt: "لقطة قريبة لطفل مع تركيز على العينين",
    description: "لقطة قريبة تحتفي بتعابير الوجه وتفاصيل النظرة.",
  },
  {
    id: "window-moment",
    title: "لحظة عند النافذة",
    category: "بورتريه فني",
    image: asset("assets/portfolio/04-candid-toddler-window.jpg"),
    alt: "طفل يطل من نافذة بإضاءة طبيعية ناعمة",
    description: "لحظة عفوية بضوء ناعم وتكوين يترك للمشهد مساحته.",
  },
  {
    id: "wood-and-smile",
    title: "ابتسامة وخشب دافئ",
    category: "بورتريه فني",
    image: asset("assets/portfolio/05-portrait-boy-wooden-door.jpg"),
    alt: "طفل مبتسم أمام باب خشبي دافئ اللون",
    description: "بورتريه بسيط يجمع تعبيرًا طبيعيًا بخلفية غنية بالملمس.",
  },
  {
    id: "brick-and-daylight",
    title: "ضوء الحارة",
    category: "شارع وتوثيقي",
    image: asset("assets/portfolio/06-fullbody-boy-brick-wall.jpg"),
    alt: "طفل يقف أمام جدار طوب في ضوء النهار",
    description: "لقطة كاملة تستفيد من خطوط المكان وضوء النهار.",
  },
  {
    id: "street-smile",
    title: "ابتسامة في الطريق",
    category: "شارع وتوثيقي",
    image: asset("assets/portfolio/07-street-portrait-smiling-boy.jpg"),
    alt: "بورتريه شارع عفوي لطفل مبتسم بجانب سور معدني",
    description: "بورتريه شارع عفوي يوازن بين الشخصية واتساع المشهد.",
  },
  {
    id: "urban-lines",
    title: "إيقاع المدينة",
    category: "شارع وتوثيقي",
    image: asset("assets/portfolio/08-urban-portrait-metal-gate.jpg"),
    alt: "بورتريه حضري مع خطوط بوابة معدنية في الخلفية",
    description: "خطوط حضرية وعمق ميدان يوجهان العين إلى الشخصية.",
  },
  {
    id: "birthday",
    title: "يوم من الفرح",
    category: "مناسبات",
    image: asset("assets/portfolio/09-event-birthday-celebration.jpg"),
    alt: "احتفال عيد ميلاد مع كعكة وزينة وأجواء مبهجة",
    description: "توثيق دافئ لتفاصيل الاحتفال واللحظة التي تجمع الحاضرين.",
  },
];

export const services = [
  {
    number: "01",
    title: "تصوير المطاعم",
    description:
      "تفاصيل الأطباق، أجواء المكان، وتجربة الضيافة في صور تشجّع الناس على الزيارة.",
  },
  {
    number: "02",
    title: "تصوير الكافيهات",
    description:
      "القهوة والمشروبات وروح المكان، مع مقاطع قصيرة مناسبة لحسابات التواصل.",
  },
  {
    number: "03",
    title: "تصوير المتاجر والبراندات",
    description:
      "صور منتجات مرتّبة ومتناسقة مع الهوية البصرية، من اللقطة القريبة حتى مشهد العرض.",
  },
  {
    number: "04",
    title: "بورتريه ومناسبات",
    description:
      "لقطات إنسانية وتوثيق عفوي يحفظ أجواء المناسبة وتفاصيلها.",
  },
] as const;

export const gear = [
  {
    number: "01",
    title: "iPhone 17 Pro Max",
    description:
      "عدة تصوير محمولة لالتقاط الصور ومحتوى الفيديو بتفاصيل واضحة وألوان طبيعية.",
    icon: "camera",
  },
  {
    number: "02",
    title: "إضاءة محمولة",
    description:
      "إضاءة مرنة لضبط الجو البصري وإبراز تفاصيل الأطباق والمشروبات والمنتجات.",
    icon: "light",
  },
  {
    number: "03",
    title: "Gimbal",
    description:
      "تثبيت وحركة انسيابية للمقاطع القصيرة والجولات داخل المكان.",
    icon: "motion",
  },
] as const;

export const reasons = [
  "رؤية بصرية تخدم هدف المشروع",
  "ألوان دافئة ومتناسقة مع المكان",
  "مرونة في التنفيذ والتسليم",
  "اهتمام بالتفاصيل من الفكرة إلى اللقطة",
] as const;

export const projectTypes = [
  "مطعم",
  "كافيه",
  "متجر أو علامة تجارية",
  "بورتريه أو مناسبة",
  "أخرى",
] as const;
