"use client";

import { useEffect } from "react";
import { trackEvent } from "@/libs/analytics";

/**
 * Reports clicks on phone, e-mail and WhatsApp links as `contact_click`, so
 * Analytics and Google Ads can count enquiries that don't use the form.
 * One listener for the whole page covers every link, present and future.
 */
export default function LeadClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const method = href.startsWith("tel:")
        ? "phone"
        : href.startsWith("mailto:")
        ? "email"
        : href.startsWith("https://wa.me/")
        ? "whatsapp"
        : null;
      if (method) trackEvent({ name: "contact_click", params: { method } });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
