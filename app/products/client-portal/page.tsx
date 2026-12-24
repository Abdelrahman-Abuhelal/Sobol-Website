import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ClipboardList, FileCheck2, Users } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { clientPortalDemo, clientPortalName, clientPortalPath, clientPortalRequestText } from "@/content/client-portal";
import { portalArticlePath } from "@/content/portal-article";
import { getContactPage, getGlobalContent, getSiteSettingsForMetadata } from "@/sanity/lib/data";
import { buildPageMetadata } from "@/sanity/lib/metadata";

const title = "بوابة سُبُل لإدارة مشاريع الاستشارات";
const description = "بوابة عربية لشركات الاستشارات تتيح متابعة المشاريع والمهام، ومشاركة ما يخص العميل، واعتماد التقارير والمخرجات. اطلب عرضاً من سُبُل.";
const steps = [
  { icon: ClipboardList, title: "ينظّم فريقك المشروع", description: "رتّب العمل في مسارات ومهام، وحدد المسؤوليات والمواعيد وما تريد مشاركته مع العميل." },
  { icon: Users, title: "يرى العميل ما يخص مشروعه", description: "يطّلع على التقدّم وما أُنجز وما يحتاج إلى رده." },
  { icon: FileCheck2, title: "تُوثّق الموافقة مع المخرج", description: "يراجع العميل التقرير أو الملف، ويعتمده أو يطلب تعديله مع ملاحظة. يرجع الفريق إلى سجل القرار عند المتابعة." },
];

const questions = [
  { question: "لمن تناسب البوابة؟", answer: "لشركات الاستشارات وتطوير الأعمال التي تدير عدة مشاريع وتحتاج إلى مشاركة التقدّم وجمع قرارات العملاء حول التقارير والمخرجات." },
  { question: "ماذا يرى العميل؟", answer: "يرى ما يشاركه فريقك من مشروعه، ويمكنه مراجعة المخرجات المنشورة له. يدير الفريق ملاحظاته وخططه الداخلية داخل مساحة عمله." },
  { question: "كيف أبدأ؟", answer: "اطلب عرضاً لنراجع مثالاً من عملك ونحدد نطاق إعداد تجربة على مشروع واحد." },
];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(clientPortalPath, {
    metaTitle: `${title} وموافقات العملاء`,
    metaDescription: description,
    openGraphImage: clientPortalDemo[0].image,
  }, await getSiteSettingsForMetadata());
}

export default async function ClientPortalPage() {
  const [{ navigation, siteSettings }, { contactSection }] = await Promise.all([getGlobalContent(), getContactPage()]);
  const [preview] = clientPortalDemo;

  return (
    <>
      <Navbar navigation={navigation} />
      <main className="min-h-screen bg-background">
        <header className="border-b border-border bg-surface-muted">
          <div className="container-custom grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-23">
            <div>
              <p className="text-sm font-bold text-primary">أول منتج رقمي من سُبُل لتطوير الأعمال</p>
              <h1 className="mt-4 text-[clamp(2rem,3.4vw,3.05rem)] font-black text-secondary">{title}</h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
                تابع مشاريع عملائك من خطة العمل إلى اعتماد المخرجات. تتيح بوابة سُبُل لفريقك إدارة المهام والمواعيد، ولعميلك متابعة تقدّم مشروعه ومراجعة ما يحتاج إلى قراره، من مكان واحد وبواجهة عربية.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="#request-demo" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4">
                  {clientPortalRequestText}<ArrowLeft className="size-4" aria-hidden="true" />
                </Link>
                <Link href="#demo" className="inline-flex min-h-12 items-center gap-2 rounded-lg px-2 text-sm font-bold text-primary hover:underline">
                  شاهد كيف تعمل <ArrowDown className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-secondary/8">
              <Image src={preview.image.fallbackSrc} alt={preview.image.alt} width={1280} height={800} priority sizes="(max-width: 1023px) 100vw, 580px" className="h-auto w-full" />
              <figcaption className="border-t border-border px-4 py-3 text-sm font-medium text-muted-foreground">مساحة العميل في مشروع تشخيص الأعمال · بيانات توضيحية</figcaption>
            </figure>
          </div>
        </header>

        <section className="container-custom py-12 sm:py-18" aria-labelledby="workflow-heading">
          <h2 id="workflow-heading" className="text-3xl font-black text-secondary sm:text-4xl">كيف تعمل؟</h2>
          <ol className="mt-7 grid gap-x-8 gap-y-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, description }) => (
              <li key={title} className="border-t border-border pt-5">
                <Icon className="mb-3 size-6 text-primary" aria-hidden="true" />
                <h3 className="text-lg font-extrabold text-secondary">{title}</h3>
                <p className="mt-2 leading-8 text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="demo" className="scroll-mt-24 border-y border-border bg-surface-muted py-12 sm:py-18" aria-labelledby="demo-heading">
          <div className="container-custom">
            <p className="mb-2 text-sm font-bold text-primary">عرض توضيحي · بيانات توضيحية</p>
            <h2 id="demo-heading" className="text-3xl font-black text-secondary sm:text-4xl">طُوّرت من واقع العمل الاستشاري</h2>
            <p className="mt-4 max-w-3xl leading-8 text-muted-foreground">بنينا البوابة انطلاقاً من طريقة عملنا في سُبُل. بعد الاتفاق على خطة المشروع، يحتاج الفريق إلى متابعة التنفيذ، ويحتاج العميل إلى رؤية واضحة لما تم وما ينتظر قراره. شاهد مثالاً توضيحياً يبدأ بتجهيز تقرير تشخيص الأعمال وينتهي باعتماد التقرير أو طلب تعديله.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {clientPortalDemo.map(({ title, description, image }) => (
                <figure key={title} className="overflow-hidden rounded-2xl border border-border bg-surface">
                  <a href={image.fallbackSrc} aria-label={`عرض لقطة ${title} بالحجم الكامل`} className="block focus-visible:outline-2 focus-visible:-outline-offset-4">
                    <Image src={image.fallbackSrc} alt={image.alt} width={1280} height={800} sizes="(max-width: 767px) 100vw, 390px" className="h-auto w-full border-b border-border hover:opacity-85" />
                  </a>
                  <figcaption className="p-5">
                    <h3 className="text-base font-extrabold text-secondary">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <Link href={portalArticlePath} className="mt-6 inline-flex items-center gap-2 rounded-lg py-2 text-sm font-bold text-primary hover:underline">اقرأ كيف تتابع مشروعاً استشارياً من الخطة إلى اعتماد التقرير <ArrowLeft className="size-4 shrink-0" aria-hidden="true" /></Link>
          </div>
        </section>

        <div className="container-custom grid gap-10 py-12 sm:py-18 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <section aria-labelledby="roadmap-heading">
            <p className="text-sm font-bold text-primary">ميزة مخططة</p>
            <h2 id="roadmap-heading" className="mt-2 text-xl font-black text-secondary">ذكاء اصطناعي على خارطة التطوير</h2>
            <p className="mt-3 max-w-lg leading-8 text-muted-foreground">نخطط لإضافة مساعد يُعدّ مسودة تحديث للعميل من تقدّم المشروع والقرارات المعلّقة، ليُراجعها فريقك قبل مشاركتها.</p>
          </section>
          <section aria-labelledby="questions-heading">
            <h2 id="questions-heading" className="text-2xl font-black text-secondary sm:text-3xl">أسئلة شائعة</h2>
            <dl className="mt-4 divide-y divide-border border-y border-border">
              {questions.map(({ question, answer }) => (
                <div key={question} className="py-4">
                  <dt className="font-extrabold text-secondary">{question}</dt>
                  <dd className="mt-2 leading-8 text-muted-foreground">{answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section id="request-demo" className="scroll-mt-24 border-t border-border bg-surface py-12 sm:py-18" aria-labelledby="request-heading">
          <div className="container-custom grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 id="request-heading" className="text-3xl font-black text-secondary sm:text-4xl">ابدأ بمشروع واحد</h2>
              <p className="mt-4 leading-8 text-muted-foreground">في العرض، نراجع كيف تتابع فريقك وعملاءك اليوم، ونمرّ معك على دورة تسليم من واقع عملك. إذا ناسبتك البوابة، نتفق على نطاق تجربة مدفوعة تشمل إعدادها باسم شركتك، وتهيئة مشروع وفريق وأول دورة اعتماد، ثم نحدد تكلفة التشغيل والدعم بناءً على الاستخدام المطلوب.</p>
              <a href={`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent("أرغب في طلب عرض لبوابة سُبُل.")}`} className="mt-4 inline-flex w-fit py-2 text-sm font-bold text-primary underline underline-offset-4">تواصل بشأن البوابة عبر واتساب</a>
            </div>
            <ContactForm content={contactSection} portalOnly />
          </div>
        </section>
        <PageStructuredData settings={siteSettings} path={clientPortalPath} name={title} description={description}
          mainEntity={{
            "@type": "SoftwareApplication",
            name: clientPortalName,
            description,
            applicationCategory: "BusinessApplication",
            inLanguage: "ar",
            publisher: { "@id": `${siteSettings.publicSiteUrl.replace(/\/$/, "")}/#organization` },
          }}
        />
      </main>
      <Footer navigation={navigation} siteSettings={siteSettings} />
    </>
  );
}
