import Link from "next/link";
import { ArrowLeft, PanelsTopLeft } from "lucide-react";
import { clientPortalName, clientPortalPath } from "@/content/client-portal";

export function ClientPortalCard() {
  return (
    <section className="container-custom py-10 sm:py-16" aria-labelledby="client-portal-card">
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-surface-muted p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
            <PanelsTopLeft className="size-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-primary">منتج رقمي من سُبُل</p>
            <h2 id="client-portal-card" className="mt-1 text-2xl font-black text-secondary">{clientPortalName}</h2>
            <p className="mt-2 max-w-xl leading-8 text-muted-foreground">بوابة عربية لشركات الاستشارات لمتابعة المشاريع مع العملاء واعتماد التقارير والمخرجات.</p>
          </div>
        </div>
        <Link href={`${clientPortalPath}?from=home`} className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg py-3 font-bold text-primary hover:underline">
          تعرّف على البوابة <ArrowLeft className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
