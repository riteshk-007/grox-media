"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import ConsentCheckbox from "@/components/shared/ConsentCheckbox";
import { CONSENT_REQUIRED_MESSAGE, consentPayload } from "@/lib/privacy";
import { trackLeadSubmission } from "@/lib/gtm";
import { WEBSITE_TYPES, indianMobile, type LeadCity } from "@/lib/lead";
import { cn } from "@/lib/utils";

const EMPTY = { name: "", phone: "", websiteType: "", budget: "", email: "", message: "" };
type Field = keyof typeof EMPTY;

const control =
  "mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-[#111827] placeholder:text-gray-500 focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/30";

export default function LeadForm({ city }: { city: LeadCity }) {
  const router = useRouter();
  const formName = `website_designing_${city.toLowerCase()}_form`;
  const [data, setData] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  // State updates are async, so a fast double tap needs a synchronous lock too.
  const locked = useRef(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (locked.current) return;

    const phone = indianMobile(data.phone);
    const found: typeof errors = {};
    if (!data.name.trim()) found.name = "Please enter your name.";
    if (!phone) found.phone = "Please enter a valid 10-digit mobile number.";
    if (!data.websiteType) found.websiteType = "Please choose a website type.";
    if (!data.budget.trim()) found.budget = "Please enter your budget.";
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim()))
      found.email = "Please enter a valid email, or leave it empty.";
    setErrors(found);
    setConsentError(consent ? "" : CONSENT_REQUIRED_MESSAGE);
    setFormError("");

    const firstBad = (Object.keys(EMPTY) as Field[]).find((f) => found[f]);
    if (firstBad || !consent) {
      document.getElementById(firstBad ? `lead-${firstBad}` : "lead-consent")?.focus();
      return;
    }

    locked.current = true;
    setSending(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          websiteType: data.websiteType,
          budget: data.budget,
          mobileNumber: phone,
          page: city,
          ...consentPayload(formName),
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        trackLeadSubmission(formName);
        // Stay locked: the button keeps loading until /thank-you replaces the page.
        router.push("/thank-you");
        return;
      }
      setFormError(json?.error || "We could not send your enquiry. Please try again.");
    } catch {
      setFormError("Network problem. Please check your connection and try again.");
    }
    locked.current = false;
    setSending(false);
  };

  const field = (name: Field) => ({
    id: `lead-${name}`,
    name,
    value: data[name],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
      setData((prev) => ({ ...prev, [name]: e.target.value }));
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    },
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `lead-${name}-error` : undefined,
    className: cn(
      control,
      name === "websiteType" && !data.websiteType && "text-gray-500",
      errors[name] && "border-red-500"
    ),
  });

  const label = (name: Field, text: string, required = false) => (
    <label htmlFor={`lead-${name}`} className="text-sm font-medium text-[#111827]">
      {text}{" "}
      {required ? (
        <span className="text-red-600">*</span>
      ) : (
        <span className="text-gray-500">(optional)</span>
      )}
    </label>
  );

  const error = (name: Field) =>
    errors[name] && (
      <p id={`lead-${name}-error`} className="mt-1 text-sm text-red-600">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        {label("name", "Name", true)}
        <input
          type="text"
          autoComplete="name"
          maxLength={100}
          placeholder="Enter your full name"
          aria-required
          {...field("name")}
        />
        {error("name")}
      </div>
      <div>
        {label("phone", "Phone", true)}
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={20}
          placeholder="Enter your 10-digit mobile number"
          aria-required
          {...field("phone")}
        />
        {error("phone")}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          {label("websiteType", "Website type", true)}
          <select aria-required {...field("websiteType")}>
            <option value="">Select website type</option>
            {WEBSITE_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {error("websiteType")}
        </div>
        <div>
          {label("budget", "Budget", true)}
          <input
            type="text"
            maxLength={50}
            placeholder="Enter your budget"
            aria-required
            {...field("budget")}
          />
          {error("budget")}
        </div>
      </div>
      <div>
        {label("email", "Email")}
        <input
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="name@example.com"
          {...field("email")}
        />
        {error("email")}
      </div>
      <div>
        {label("message", "Message")}
        <textarea
          rows={3}
          maxLength={5000}
          placeholder="Tell us about your business and the website you need"
          {...field("message")}
        />
      </div>
      <ConsentCheckbox
        id="lead-consent"
        checked={consent}
        onChange={(v) => {
          setConsent(v);
          if (v) setConsentError("");
        }}
        error={consentError}
      />
      {formError && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {formError}
        </p>
      )}
      <button
        type="submit"
        disabled={sending}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ea580c] py-4 text-lg font-semibold text-white transition hover:bg-[#c2410c] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending...
          </>
        ) : (
          <>
            Get My Free Quote <ArrowRight className="h-5 w-5" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
