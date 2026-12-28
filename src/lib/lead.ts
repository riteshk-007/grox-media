/** Lead-form choices and phone rule, shared by the landing form and /api/lead. */
export const LEAD_CITIES = ["Delhi", "Gurgaon"] as const;
export type LeadCity = (typeof LEAD_CITIES)[number];

export const WEBSITE_TYPES = [
  "Business Website",
  "E-commerce Website",
  "Website Redesign",
  "Other",
] as const;

/** Returns the 10-digit Indian mobile number, or null. Accepts +91 / 0 prefixes. */
export function indianMobile(value: string): string | null {
  const digits = value.replace(/[\s()+-]/g, "").replace(/^(?:91(?=\d{10}$)|0(?=\d{10}$))/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}
