import { clientPortalDemo, clientPortalPath } from "@/content/client-portal";
import type { Article } from "@/sanity/lib/types";

function block(key: string, text: string, style = "normal") {
  return { _key: key, _type: "block", style, markDefs: [], children: [{ _key: `${key}-text`, _type: "span", marks: [], text }] };
}

export const portalArticle: Article = {
  _id: "consulting-project-follow-up",
  slug: "consulting-project-follow-up",
  title: "كيف تتابع مشروعاً استشارياً من الخطة إلى اعتماد التقرير؟",
  excerpt: "طريقة عملية لتحديد مسؤوليات الفريق والعميل ومتابعة تقدّم المشروع وتوثيق قرارات المراجعة، بمثال توضيحي من مشروع تشخيص الأعمال.",
  directAnswer: "ابدأ بتحديد المسارات والمخرجات والمسؤول عن كل مهمة. شارك مع العميل ما يخص تقدّم المشروع وما يحتاج إلى قراره. عند تسليم التقرير، اربط الاعتماد أو طلب التعديل بالمخرج نفسه، حتى يعرف الفريق أي نسخة اعتُمدت وما الذي بقي مفتوحاً.",
  publishedAt: "2026-12-24",
  featuredImage: clientPortalDemo[0].image,
  author: { type: "Organization", name: "سُبُل لتطوير الأعمال", slug: "sobol", role: "فريق تطوير الأعمال" },
  seo: { metaTitle: "متابعة مشروع استشاري من الخطة إلى اعتماد التقرير | سُبُل" },
  body: [
    block("plan", "اربط المهام بمخرج واضح", "h2"),
    block("plan-example", "في مشروع تشخيص الأعمال التوضيحي، حدّد الفريق مسارين هما تحليل العمليات وإعداد تقرير التشخيص. يتولى المستشار تحليل المقابلات ورسم خريطة رحلة الطلب، ويزوّده ممثل العميل ببيانات الطلبات ويراجع الخريطة. اربط كل مهمة بمسارها وحدّد مسؤولها وموعدها. يعرف الطرفان بذلك ما يجب إنجازه قبل إعداد التقرير."),
    block("client", "اجعل تحديث العميل قابلاً للتصرف", "h2"),
    block("client-example", "عند نشر خريطة العمليات أو التقرير، يظهر كل مخرج بانتظار مراجعة العميل. اكتب في تحديثك ما أُنجز وما تحتاجه من العميل والموعد الذي يساعد الفريق على الاستمرار. مثلاً، اطلب منه مراجعة مسؤولية تسليم الطلب من المبيعات إلى العمليات قبل اعتماد تقرير التشخيص."),
    block("decision", "احفظ القرار مع المخرج الذي راجعه العميل", "h2"),
    block("decision-example", "إذا طلب العميل توضيح مسؤولية متابعة الطلب بعد تسليمه لفريق العمليات، سجّل ملاحظته مع التقرير. حدّد من سينفّذ التعديل، ثم شارك النسخة المحدّثة للمراجعة. عندما يعتمد العميل التقرير، استخدم النسخة المعتمدة وقرارها مرجعاً للاتفاق على خطوات التنفيذ."),
    { _key: "decision-image", _type: "editorialImage", ...clientPortalDemo[2].image },
    block("finish", "قبل إغلاق المشروع، راجع المخرجات المعتمدة والملاحظات المفتوحة ومن سيتابع كل إجراء. يفيد هذا السجل أيضاً في بداية أي مرحلة تنفيذ تلي التشخيص."),
    {
      ...block("portal", ""),
      markDefs: [{ _key: "product", _type: "internalLink", href: `${clientPortalPath}?from=article#demo` }],
      children: [
        { _key: "portal-intro", _type: "span", marks: [], text: "شاهد اللقطات الثلاث من مشروع تشخيص الأعمال في " },
        { _key: "portal-link", _type: "span", marks: ["product"], text: "بوابة سُبُل لإدارة مشاريع الاستشارات" },
        { _key: "portal-end", _type: "span", marks: [], text: "، واطّلع على طريقة طلب عرض وتجهيز تجربة على مشروع واحد." },
      ],
    },
  ],
};

export const portalArticlePath = `/blog/${portalArticle.slug}`;
