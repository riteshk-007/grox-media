import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { MobileCtaBar, PortfolioGrid, btnBlue, btnOrange } from "@/components/landing/parts";
import { PHONE_HREF, whatsappHref } from "@/data/landing";

export const metadata: Metadata = {
  title: "Thank You",
  description: "We have received your enquiry.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  // Do not inherit the layout's canonical, which points at the homepage.
  alternates: { canonical: null },
};

const WHATSAPP = whatsappHref("Hi Grox Media, I just submitted an enquiry for a website.");

const steps = [
  "We review your requirement.",
  "We call you to discuss it.",
  "We share a clear quote.",
];

export default function ThankYouPage() {
  return (
    <main className="overflow-x-clip">
      <section className="mx-auto max-w-3xl px-5 pb-14 pt-10 text-center md:pt-16">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" aria-hidden />
        <h1 className="mt-6 text-3xl text-[#111827] md:text-5xl">
          Thank You! We Have Received Your Enquiry.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-gray-600">
          Our team will contact you within 24 hours. Need a faster reply? Call or message us on
          WhatsApp.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={btnOrange}>
            <FaWhatsapp className="h-5 w-5" aria-hidden /> Chat on WhatsApp
          </a>
          <a href={PHONE_HREF} className={btnBlue}>
            <Phone className="h-5 w-5" aria-hidden /> Call Now
          </a>
        </div>
      </section>

      <section className="bg-gray-50 py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-center text-2xl text-[#111827] sm:text-3xl">What Happens Next</h2>
          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#002D91] text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="text-2xl text-[#111827] sm:text-3xl">Websites We Have Built</h2>
          <PortfolioGrid limit={3} />
          <Link
            href="/"
            className="mt-10 inline-block py-2 font-semibold text-[#002D91] underline underline-offset-4"
          >
            Back to Home
          </Link>
        </div>
      </section>

      <MobileCtaBar whatsapp={WHATSAPP} />
    </main>
  );
}
