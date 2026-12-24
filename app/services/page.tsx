import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageIntro } from "@/components/layout/PageIntro";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { SolutionDirectory } from "@/components/services/SolutionDirectory";
import { ServicesPageSections } from "@/components/sections/PageSections";
import { fallbackServicesPage } from "@/content/fallbacks";
import { clientPortalPath } from "@/content/client-portal";
import { getGlobalContent, getSeoData, getServicesPage, getSiteSettingsForMetadata } from "@/sanity/lib/data";
import { buildPageMetadata } from "@/sanity/lib/metadata";
import { servicesPageQuery } from "@/sanity/lib/queries";
import type { ServicesPage } from "@/sanity/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([getSeoData<ServicesPage>(servicesPageQuery, "servicesPage", fallbackServicesPage), getSiteSettingsForMetadata()]);
  return buildPageMetadata("/services", page.seo, settings);
}

export default async function ServicesPageRoute() {
  const [page, { navigation, siteSettings }] = await Promise.all([getServicesPage(), getGlobalContent()]);
  const services = page.sections.flatMap((section) => {
    if (section._type === "servicePackagesSection") {
      return section.packages.filter((item) => !item.isHidden).map((item) => ({
        "@type": "Service",
        name: item.title,
        description: item.description,
        provider: { "@id": `${siteSettings.publicSiteUrl.replace(/\/$/, "")}/#organization` },
        areaServed: { "@type": "Country", name: "فلسطين" },
      }));
    }
    if (section._type === "marketingServicesSection") {
      return section.services.filter((item) => !item.isHidden).map((item) => ({
        "@type": "Service",
        name: item.title,
        description: item.description,
        provider: { "@id": `${siteSettings.publicSiteUrl.replace(/\/$/, "")}/#organization` },
        areaServed: { "@type": "Country", name: "فلسطين" },
      }));
    }
    return [];
  });
  return (
    <main className="min-h-screen bg-background">
      <Navbar navigation={navigation} />
      <PageIntro {...page.pageIntro} fallbackImage={fallbackServicesPage.pageIntro.image} />
      {page.showSolutionDirectory !== false && <SolutionDirectory />}
      <ServicesPageSections sections={page.sections} globalCta={siteSettings.consultationCta} />
      <section className="border-y border-border bg-surface-muted py-10" aria-labelledby="project-follow-up">
        <div className="container-custom">
          <h2 id="project-follow-up" className="text-2xl font-black text-secondary">متابعة تنفيذ المشاريع الاستشارية</h2>
          <p className="mt-3 max-w-3xl leading-8 text-muted-foreground">بعد الاتفاق على خطة المشروع، تساعد بوابة سُبُل فرق الاستشارات على متابعة التنفيذ ومشاركة التقدّم مع العميل حتى اعتماد المخرجات.</p>
          <Link href={`${clientPortalPath}?from=services`} className="mt-4 inline-flex items-center gap-2 rounded-lg py-2 font-bold text-primary hover:underline">
            تعرّف على بوابة سُبُل <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <Footer navigation={navigation} siteSettings={siteSettings} />
      <PageStructuredData settings={siteSettings} path="/services" name={page.seo?.metaTitle || page.pageIntro.heading} description={page.seo?.metaDescription || page.pageIntro.description} type="CollectionPage" mainEntity={services} />
    </main>
  );
}
