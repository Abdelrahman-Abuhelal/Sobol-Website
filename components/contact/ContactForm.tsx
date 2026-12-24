"use client";

import { useState } from "react";
import { BriefcaseBusiness, Building2, Mail, MessageSquareText, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clientPortalName, clientPortalRequestText, getPortalCampaign, getPortalSource } from "@/content/client-portal";
import { trackEvent } from "@/lib/analytics";
import type { ContactSection } from "@/sanity/lib/types";

type ContactResponse = { ok?: boolean; error?: string };

async function readContactResponse(response: Response, fallback: string): Promise<ContactResponse> {
  const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) throw new Error(fallback);
  let result: unknown;
  try { result = await response.json(); } catch { throw new Error(fallback); }
  if (!result || typeof result !== "object") throw new Error(fallback);
  return result as ContactResponse;
}

export function ContactForm({ content, portalOnly = false }: { content: ContactSection; portalOnly?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const copy = content.form;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (payload.service === "client-portal") {
      const params = new URLSearchParams(window.location.search);
      payload.source = portalOnly ? getPortalSource(params.get("from")) : "contact-form";
      payload.campaignSource = getPortalCampaign(params.get("utm_source"));
    }
    setStatus("sending"); setErrorMessage("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await readContactResponse(response, copy.errorFallback);
      if (!response.ok || result.ok !== true) throw new Error(result.error || copy.errorFallback);
      if (payload.service === "client-portal") {
        trackEvent("client_portal_demo_requested", {
          entry_point: String(payload.source),
          ...(payload.campaignSource ? { campaign_source: String(payload.campaignSource) } : {}),
        });
      }
      setStatus("success");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : copy.errorFallback);
      setStatus("error");
    }
  };

  if (status === "success") return <div className="rounded-2xl border border-border bg-primary-soft px-5 py-12 text-center" role="status"><h3 className="text-2xl font-bold mb-2 text-secondary">{copy.successHeading}</h3><p className="text-primary">{portalOnly ? "سيتواصل معك فريق سُبُل لترتيب عرض للبوابة." : copy.successMessage}</p><Button onClick={() => setStatus("idle")} variant="ghost" className="mt-6 text-primary hover:bg-primary-light/40 hover:text-primary-hover">{copy.resetText}</Button></div>;

  const labelClass = "flex items-center gap-2 text-sm font-bold text-secondary/82";
  const fieldClass = "min-h-13 w-full rounded-xl border border-border bg-surface px-4 py-3 text-secondary outline-none transition-[border-color,box-shadow,background-color] placeholder:text-muted-foreground/65 hover:border-primary/45 focus:border-primary focus:bg-surface focus:ring-3 focus:ring-primary/15";

  return <div className="rounded-2xl border border-border bg-surface-muted/55 p-6 sm:p-9"><form onSubmit={handleSubmit} className="space-y-6">
    <div className="pointer-events-none absolute size-px overflow-hidden opacity-0" aria-hidden="true"><label htmlFor="website">الموقع الإلكتروني</label><input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <div className="grid gap-6 md:grid-cols-2"><div className="space-y-2"><label htmlFor="name" className={labelClass}><User className="size-4 text-primary" strokeWidth={1.8} aria-hidden="true" />{copy.nameLabel}</label><input type="text" id="name" name="name" autoComplete="name" placeholder={copy.namePlaceholder} required className={fieldClass} /></div><div className="space-y-2"><label htmlFor="email" className={labelClass}><Mail className="size-4 text-primary" strokeWidth={1.8} aria-hidden="true" />{copy.emailLabel || "البريد الإلكتروني"}</label><input type="email" id="email" name="email" autoComplete="email" dir="ltr" placeholder={copy.emailPlaceholder} required className={fieldClass} /></div></div>
    <div className="grid gap-6 md:grid-cols-2"><div className="space-y-2"><label htmlFor="phone" className={labelClass}><Phone className="size-4 text-primary" strokeWidth={1.8} aria-hidden="true" />{copy.phoneLabel}</label><input type="tel" id="phone" name="phone" autoComplete="tel" dir="ltr" placeholder={copy.phonePlaceholder} required className={fieldClass} /></div><div className="space-y-2"><label htmlFor="company" className={labelClass}><Building2 className="size-4 text-primary" strokeWidth={1.8} aria-hidden="true" />{copy.companyLabel}</label><input type="text" id="company" name="company" autoComplete="organization" placeholder={copy.companyPlaceholder} className={fieldClass} /></div></div>
    {portalOnly ? <input type="hidden" name="service" value="client-portal" /> : (
      <div className="space-y-2"><label htmlFor="service" className={labelClass}><BriefcaseBusiness className="size-4 text-primary" strokeWidth={1.8} aria-hidden="true" />{copy.serviceLabel}</label><select id="service" name="service" required className={`${fieldClass} font-sans`} defaultValue=""><option value="" disabled>{copy.servicePlaceholder}</option><option value="firefighting">{content.serviceLabels.firefighting}</option><option value="structuring">{content.serviceLabels.structuring}</option><option value="growth">{content.serviceLabels.growth}</option><option value="marketing">{content.serviceLabels.marketing}</option><option value="client-portal">{clientPortalName}</option><option value="other">{content.serviceLabels.other}</option></select></div>
    )}
    <div className="space-y-2"><label htmlFor="message" className={labelClass}><MessageSquareText className="size-4 text-primary" strokeWidth={1.8} aria-hidden="true" />{copy.messageLabel}</label><textarea id="message" name="message" placeholder={copy.messagePlaceholder} rows={5} className={fieldClass}></textarea></div>
    <Button type="submit" size="lg" className="h-14 w-full text-sm font-semibold shadow-none hover:bg-primary-hover hover:shadow-none" disabled={status === "sending"}>{status === "sending" ? copy.sendingText : portalOnly ? clientPortalRequestText : copy.submitText}</Button>
    {status === "error" && <p className="text-center text-sm font-medium text-red-700" role="alert">{errorMessage}</p>}
  </form></div>;
}
