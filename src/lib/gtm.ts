import { hasTrackingConsent } from "./consent";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    oaiq?: {
      (...args: unknown[]): void;
      q: unknown[];
    };
  }
}

/**
 * Google Tag Manager (GTM) / Google Ads conversion tracking helper.
 * Call only after a form was sent successfully. The event is pushed whatever the
 * cookie choice: Google Consent Mode decides what Google may store. Never add
 * the visitor's name, phone or email. The OpenAI pixel still needs Accept.
 */
export function trackLeadSubmission(formName: string = "lead_form") {
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "lead_form_submitted",
      form_name: formName,
      page_url: window.location.href,
      timestamp: new Date().toISOString(),
    });

    // OpenAI Pixel conversion event
    if (hasTrackingConsent() && typeof window.oaiq === "function") {
      window.oaiq("measure", "lead_created", { type: "customer_action" });
    }
  }
}
