import type { ControlledLink } from "@/sanity/lib/types";

const sobolBookingUrl = "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3vFqByekq-Wnru5n-0iNZ-cH2FbssQEsmp1rp57HwIFOBFzzRg9Ce8fKNDcrT9qKmEU5NABxr-";

export function getBookingUrl() {
  const value = process.env.GOOGLE_APPOINTMENT_BOOKING_URL?.trim() ?? sobolBookingUrl;
  if (!URL.canParse(value)) return undefined;

  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.port) return undefined;

  if (
    (url.hostname === "calendar.app.google" && /^\/[\w-]+\/?$/.test(url.pathname)) ||
    (url.hostname === "calendar.google.com" && /^\/calendar\/(?:u\/\d+\/)?appointments\/schedules\/[\w-]+\/?$/.test(url.pathname))
  ) return url.href;
}

export function consultationDestination(link: ControlledLink): ControlledLink {
  if (link.kind === "internal" && link.internalRoute === "/contact" && getBookingUrl()) {
    return { ...link, internalRoute: "/book" };
  }
  return link;
}
