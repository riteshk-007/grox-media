import { Check, LayoutTemplate, Phone, RefreshCw, ShoppingCart, Building2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import SectionBadge from "@/components/ui/SectionBadge";
import {
  PHONE_HREF,
  getFaqs,
  packages,
  processSteps,
  reviews,
  whatsappHref,
} from "@/data/landing";
import type { LeadCity } from "@/lib/lead";
import LeadForm from "./LeadForm";
import { MobileCtaBar, PortfolioGrid, btnBlue, btnOrange, btnWhite } from "./parts";

const services = [
  { icon: Building2, title: "Business Websites", text: "A complete website that presents your business and brings in enquiries." },
  { icon: ShoppingCart, title: "E-commerce Websites", text: "An online store where customers can browse your products and order." },
  { icon: RefreshCw, title: "Website Redesign", text: "A new design and a fresh build for the website you already have." },
  { icon: LayoutTemplate, title: "Landing Pages", text: "A single focused page for one service, offer or ad campaign." },
];

const WHATSAPP = whatsappHref("Hi Grox Media, I want a website for my business.");

function CtaButtons({ className }: { className: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href="#contact-form" className={btnOrange}>
        Get Free Quote
      </a>
      <a href={PHONE_HREF} className={btnBlue}>
        <Phone className="h-5 w-5" aria-hidden /> Call Now
      </a>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={btnWhite}>
        <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden /> WhatsApp
      </a>
    </div>
  );
}

function Heading({ badge, title, text }: { badge: string; title: string; text?: string }) {
  return (
    <div className="text-center">
      <SectionBadge>{badge}</SectionBadge>
      <h2 className="mt-4 text-2xl text-[#111827] sm:text-3xl md:text-4xl">{title}</h2>
      {text && <p className="mx-auto mt-4 max-w-2xl text-gray-600">{text}</p>}
    </div>
  );
}

const card = "rounded-2xl border border-gray-100 bg-white p-6 shadow-sm";
const section = "py-14 md:py-20";
const inner = "mx-auto max-w-6xl px-5";

export default function LandingPage({ city }: { city: LeadCity }) {
  return (
    <main className="overflow-x-clip">
      <section className="pb-14 pt-10 md:pt-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-2 lg:items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl text-[#111827] sm:text-4xl md:text-5xl">
              Website Designing Company in {city}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-gray-600 lg:mx-0">
              We design, develop and launch your complete business website.
            </p>
            <CtaButtons className="mt-7 sm:justify-center lg:justify-start" />
          </div>
          <div
            id="contact-form"
            className="scroll-mt-28 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm md:p-8"
          >
            <h2 className="mb-5 text-2xl text-[#111827]">Get a Free Quote</h2>
            <LeadForm city={city} />
          </div>
        </div>
      </section>

      <section className={`bg-gray-50 ${section}`}>
        <div className={inner}>
          <Heading badge="Portfolio" title="Websites We Have Built" />
          <PortfolioGrid limit={6} />
        </div>
      </section>

      <section className={section}>
        <div className={inner}>
          <Heading badge="Packages" title="Website Packages" />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {packages.map((p) => (
              <div key={p.name} className={`flex flex-col ${card}`}>
                <h3 className="text-lg text-[#111827]">{p.name}</h3>
                <ul className="mb-6 mt-5 space-y-3 text-sm text-gray-700">
                  {p.included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-5 w-5 shrink-0 text-[#ea580c]" aria-hidden />
                      <span>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <a href="#contact-form" className={`mt-auto ${btnOrange}`}>
                  Get Free Quote
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-gray-50 ${section}`}>
        <div className={inner}>
          <Heading
            badge="Services"
            title="Design and Development, Both Done by Us"
            text="We design your website, develop it and launch it. You get a complete working website."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className={card}>
                <s.icon className="h-8 w-8 text-[#ea580c]" aria-hidden />
                <h3 className="mt-4 text-lg text-[#111827]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={inner}>
          <Heading badge="Testimonials" title="What Our Clients Say" />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className={card}>
                <blockquote className="text-sm leading-relaxed text-gray-700">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-[#111827]">
                  {r.name}
                  <span className="block font-normal text-gray-600">
                    {r.role}, {r.company}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-gray-50 ${section}`}>
        <div className={inner}>
          <Heading badge="Process" title="How We Work" />
          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-5">
            {processSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4 md:block">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#002D91] text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg text-[#111827] md:mt-4">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={section}>
        <div className="mx-auto max-w-3xl px-5">
          <Heading badge="FAQs" title="Common Questions" />
          <div className="mt-10 space-y-4">
            {getFaqs(city).map((f) => (
              <div key={f.q} className={card}>
                <h3 className="text-lg text-[#111827]">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-orange-50 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-2xl text-[#111827] sm:text-3xl md:text-4xl">
            Ready to Get Your Business Website?
          </h2>
          <p className="mt-4 text-gray-600">Tell us what you need and get a free quote.</p>
          <CtaButtons className="mt-8 sm:justify-center" />
        </div>
      </section>

      <MobileCtaBar whatsapp={WHATSAPP} />
    </main>
  );
}
