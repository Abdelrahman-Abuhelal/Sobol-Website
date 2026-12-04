import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, CalendarDays } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageIntro } from "@/components/layout/PageIntro";
import { getBookingUrl } from "@/lib/booking";
import { getGlobalContent, getSiteSettingsForMetadata } from "@/sanity/lib/data";
import { buildPageMetadata } from "@/sanity/lib/metadata";

const heading = "احجز استشارة مع سُبُل";
const description = "نتعرّف على احتياج مشروعك ونحدّد معك الخطوة المناسبة.";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettingsForMetadata();
  return buildPageMetadata("/book", {
    metaTitle: heading,
    metaDescription: description,
    noIndex: !getBookingUrl(),
  }, settings);
}

export default async function BookingPage() {
  const { navigation, siteSettings } = await getGlobalContent();
  const bookingUrl = getBookingUrl();
  const whatsappUrl = new URL(`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, "")}`);
  whatsappUrl.searchParams.set("text", "مرحبًا سُبُل، أود ترتيب موعد للاستشارة.");

  return (
    <main className="min-h-screen bg-background">
      <Navbar navigation={navigation} />
      <PageIntro heading={heading} description={description} />
      <section aria-labelledby="booking-options" className="bg-surface py-12 sm:py-16">
        <div className="container-custom">
          <div className="max-w-2xl rounded-2xl border border-border bg-primary-soft p-6 sm:p-9">
            <h2 id="booking-options" className="flex items-center gap-3 text-xl font-extrabold text-secondary sm:text-2xl">
              <CalendarDays className="size-6 shrink-0 text-primary" aria-hidden="true" />
              {bookingUrl ? "اختر موعدًا يناسبك" : "رتّب موعدًا مع فريقنا"}
            </h2>
            <p className="mt-3 leading-8 text-muted-foreground">
              {bookingUrl
                ? "تظهر المواعيد المتاحة حسب توقيتك في تقويم Google."
                : "الحجز عبر التقويم غير متاح حاليًا. تواصل معنا لترتيب موعد."}
            </p>
            {bookingUrl && (
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="عرض المواعيد في تقويم Google، يفتح في تبويب جديد"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-center text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                عرض المواعيد في تقويم Google
                <ArrowUpLeft className="size-4 shrink-0" aria-hidden="true" />
              </a>
            )}
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-primary">
              <a href={whatsappUrl.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                تواصل عبر واتساب
              </a>
              <Link href="/contact" className="underline underline-offset-4">أرسل طلب استشارة</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer navigation={navigation} siteSettings={siteSettings} />
    </main>
  );
}
