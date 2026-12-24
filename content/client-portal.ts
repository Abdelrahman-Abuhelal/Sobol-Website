export const clientPortalPath = "/products/client-portal";
export const clientPortalName = "بوابة سُبُل";
export const clientPortalRequestText = "اطلب عرضاً للبوابة";

export const portalSources = {
  home: "الرئيسية",
  navigation: "التنقل",
  services: "الخدمات",
  diagnosis: "تشخيص المشروع",
  article: "المقال",
  "contact-form": "نموذج التواصل",
  direct: "دخول مباشر",
} as const;

export function getPortalSource(value: unknown): keyof typeof portalSources {
  return typeof value === "string" && Object.hasOwn(portalSources, value)
    ? value as keyof typeof portalSources
    : "direct";
}

export function getPortalCampaign(value: unknown) {
  return typeof value === "string" && /^[a-z0-9][a-z0-9_.-]{0,79}$/i.test(value) ? value : "";
}

export const clientPortalDemo = [
  {
    title: "المخرجات التي تنتظر رد العميل",
    description: "يرى العميل تقرير تشخيص الأعمال وخريطة العمليات عندما ينشرهما الفريق للمراجعة.",
    image: { fallbackSrc: "/images/client-portal/client-review.webp", alt: "مساحة العميل في مشروع تشخيص الأعمال تعرض التقرير وخريطة العمليات بانتظار المراجعة، مع خياري الاعتماد وطلب التعديل." },
  },
  {
    title: "مسارات المشروع ومسؤولياته",
    description: "يرتّب الفريق أعمال التشخيص في مسارات، ويحدد دوره ودور العميل والمهام المرتبطة بكل مسار.",
    image: { fallbackSrc: "/images/client-portal/team-project.webp", alt: "خطة مشروع تشخيص الأعمال في مساحة الفريق تعرض مسار تحليل العمليات ومسؤوليات الفريق والعميل والمهام المرتبطة." },
  },
  {
    title: "قرار على تقرير التشخيص",
    description: "يختار العميل اعتماد التقرير أو طلب تعديله، وتُحفظ الملاحظة مع قرار المراجعة.",
    image: { fallbackSrc: "/images/client-portal/review-decision.webp", alt: "نافذة طلب تعديل على تقرير تشخيص الأعمال مع ملاحظة توضح التعديل المطلوب." },
  },
] as const;
