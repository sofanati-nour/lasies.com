export const GA_ID = "G-7SFQN95E17";
export const ADS_ID = "AW-18091080306";
/** gtag.js loader – injected only after consent (see ConsentBanner). */
export const GA_LOADER_SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

/**
 * Only the live site reports to Google. Vercel previews and localhost would
 * otherwise show up in Analytics as real visitors.
 */
export const PRODUCTION_HOST = "www.lasies.com";

export function isProductionHost(): boolean {
  return typeof window !== "undefined" && window.location.hostname === PRODUCTION_HOST;
}

type LeadEvent =
  | { name: "generate_lead"; params: { form: "contact" } }
  | { name: "contact_click"; params: { method: "phone" | "email" | "whatsapp" } };

/**
 * Queue a GA4 event. gtag() is defined by the inline consent script in the
 * layout; without consent the Google tag never loads, so queued events are
 * never sent anywhere.
 */
export function trackEvent({ name, params }: LeadEvent) {
  if (!isProductionHost()) return;
  // @ts-ignore – defined by the inline consent script in the layout
  window.gtag?.("event", name, params);
}
