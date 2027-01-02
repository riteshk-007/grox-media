import Image, { type StaticImageData } from "next/image";
import { ArrowRight, Check, Phone, Plus, Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import ctaBg from "@/assets/landing-cta.jpg";
import heroBg from "@/assets/landing-hero.jpg";
import businessImg from "@/assets/service-business.jpg";
import ecommerceImg from "@/assets/service-ecommerce.jpg";
import landingImg from "@/assets/service-landing.jpg";
import redesignImg from "@/assets/service-redesign.jpg";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SectionBadge from "@/components/ui/SectionBadge";
import { PHONE_HREF, getFaqs, packages, portfolio, processSteps, whatsappHref } from "@/data/landing";
import { testimonials } from "@/data/testimonials";
import type { LeadCity } from "@/lib/lead";
import LeadForm from "./LeadForm";
import PortfolioGrid from "./PortfolioGrid";
import { MobileCtaBar, btnOrange, btnWhite } from "./parts";

const services = [
  { image: businessImg, title: "Business Websites", text: "A complete website that presents your business and brings in enquiries." },
  { image: ecommerceImg, title: "E-commerce Websites", text: "An online store where customers can browse your products and order." },
  { image: redesignImg, title: "Website Redesign", text: "A new design and a fresh build for the website you already have." },
  { image: landingImg, title: "Landing Pages", text: "A single focused page for one service, offer or ad campaign." },
];

const WHATSAPP = whatsappHref("Hi Grox Media, I want a website for my business.");

function CtaButtons({ className }: { className: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href="#contact-form" className={btnOrange}>
        Get Free Quote
      </a>
      <a href={PHONE_HREF} className={btnWhite}>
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
      {text && <p className="mx-auto mt-4 max-w-2xl text-balance text-gray-600">{text}</p>}
    </div>
  );
}

/** Decorative photo behind a section, darkened so white text stays readable. */
function SectionBg({
  src,
  priority,
  overlay = "bg-[#001238]/60",
}: {
  src: StaticImageData;
  priority?: boolean;
  overlay?: string;
}) {
  return (
    <>
      <Image src={src} alt="" fill sizes="100vw" priority={priority} className="-z-10 object-cover" />
      <div className={`absolute inset-0 -z-10 ${overlay}`} />
    </>
  );
}

const card = "rounded-2xl border border-gray-100 bg-white p-6 shadow-sm";
const arrow = "static h-11 w-11 translate-y-0 border-gray-200 bg-white text-[#002D91]";
const section = "py-8 md:py-12";
const inner = "mx-auto max-w-6xl px-5";

export default function LandingPage({ city }: { city: LeadCity }) {
  return (
    <main className="overflow-x-clip">
      <section className="relative isolate mt-6 bg-[#001238] py-10 md:py-14">
        <SectionBg src={heroBg} priority />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-2 lg:items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl text-white sm:text-4xl md:text-5xl">
              Website Designing Company in {city}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-gray-100 lg:mx-0">
              We design, develop and launch your complete business website.
            </p>
            <CtaButtons className="mt-7 sm:justify-center lg:justify-start" />
          </div>
          <div
            id="contact-form"
            className="scroll-mt-6 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm md:p-8"
          >
            <h2 className="mb-5 text-2xl text-[#111827]">Get a Free Quote</h2>
            <LeadForm city={city} />
          </div>
        </div>
      </section>

      <section className={`bg-gray-50 ${section}`}>
        <div className={inner}>
          <Heading badge="Portfolio" title="Websites We Have Built" />
          <PortfolioGrid items={portfolio} city={city} />
        </div>
      </section>

      <section className={section}>
        <div className={inner}>
          <Heading badge="Packages" title="Website Packages" />
          <div className="mx-auto mt-10 grid max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className="flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-md transition-shadow hover:shadow-xl"
              >
                <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#001238] via-[#002D91] to-[#2563eb] p-6 text-white">
                  {/* Soft colour behind the glass panel. */}
                  <div
                    className="absolute -bottom-16 -right-10 -z-10 h-48 w-48 rounded-full bg-[#ea580c]/70 blur-3xl"
                    aria-hidden
                  />
                  <div
                    className="absolute -left-12 bottom-0 -z-10 h-32 w-32 rounded-full bg-sky-400/40 blur-3xl"
                    aria-hidden
                  />
                  <h3 className="text-xl text-white">{p.name}</h3>
                  <p className="mt-2 text-sm text-blue-100 lg:min-h-10">{p.purpose}</p>
                  <p className="mt-5 rounded-2xl border border-white/30 bg-gradient-to-br from-white/25 to-white/5 px-5 py-4 text-sm text-white shadow-lg shadow-[#001238]/30 backdrop-blur-md">
                    Delivery time
                    <span className="mt-1 block text-xl font-semibold xl:text-2xl">{p.time}</span>
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <ul className="mb-7 space-y-3.5 text-[15px] text-gray-700">
                    {p.included.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100">
                          <Check className="h-3.5 w-3.5 text-[#c2410c]" strokeWidth={3} aria-hidden />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact-form" className={`mt-auto ${btnOrange}`}>
                    Get Free Quote
                  </a>
                </div>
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
              <a
                key={s.title}
                href="#contact-form"
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D91] focus-visible:ring-offset-2"
              >
                <Image
                  src={s.image}
                  alt=""
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[3/2] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg text-[#111827]">{s.title}</h3>
                  <p className="mb-5 mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
                  <span className="mt-auto flex items-center gap-2 text-sm font-semibold text-[#c2410c]">
                    Get Free Quote
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                      aria-hidden
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={inner}>
          <Heading badge="Testimonials" title="What Our Clients Say" />
          {/* Rating on our Google Business Profile, confirmed by the owner on 2 Jan 2027. Update it when it changes. */}
          <p className="mx-auto mt-5 flex w-fit items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-2.5 shadow-sm">
            <FcGoogle className="h-7 w-7" aria-hidden />
            <span className="text-lg font-semibold text-[#111827]">4.9/5</span>
            <span className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="text-sm text-gray-600">on Google</span>
          </p>
          <Carousel
            opts={{ loop: true, align: "start" }}
            aria-label="Client testimonials"
            className="mt-10"
          >
            <CarouselContent>
              {testimonials.map((t) => (
                <CarouselItem key={t.name} className="pb-2 md:basis-1/2 lg:basis-1/3">
                  <figure className={`flex h-full flex-col ${card}`}>
                    <div role="img" aria-label={`${t.stars} out of 5 stars`} className="flex gap-1">
                      {Array.from({ length: t.stars }, (_, i) => (
                        <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" aria-hidden />
                      ))}
                    </div>
                    <blockquote className="mb-6 mt-4 leading-relaxed text-gray-700">
                      {t.quote}
                    </blockquote>
                    <figcaption className="mt-auto flex items-center gap-3 border-t border-gray-100 pt-5 text-sm">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#002D91] text-base font-semibold text-white"
                        aria-hidden
                      >
                        {t.name.replace("Dr. ", "").charAt(0)}
                      </span>
                      <span className="font-semibold text-[#111827]">
                        {t.name}
                        <span className="block font-normal text-gray-600">
                          {t.role}, {t.company}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-5 flex justify-center gap-3">
              <CarouselPrevious className={arrow} />
              <CarouselNext className={arrow} />
            </div>
          </Carousel>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#001238] via-[#002D91] to-[#1d4ed8] py-10 md:py-16">
        {/* Soft colour behind the glass cards. */}
        <div
          className="absolute -bottom-32 -right-24 -z-10 h-96 w-96 rounded-full bg-[#ea580c]/30 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute -left-24 top-1/3 -z-10 h-80 w-80 rounded-full bg-sky-400/30 blur-3xl"
          aria-hidden
        />
        <div className={inner}>
          <div className="text-center">
            <SectionBadge className="border-white/25 bg-white/10 text-white">Process</SectionBadge>
            <h2 className="mt-4 text-2xl text-white sm:text-3xl md:text-4xl">How We Work</h2>
          </div>
          {/* Joined cards: stacked on phones and tablets, in a row on desktop. */}
          <ol className="mx-auto mt-10 grid max-w-xl grid-cols-1 gap-4 lg:max-w-none lg:grid-cols-5">
            {processSteps.map((s, i) => (
              <li
                key={s.title}
                className="relative flex gap-4 rounded-2xl border border-white/25 bg-gradient-to-br from-white/20 to-white/5 p-5 shadow-lg shadow-[#001238]/30 backdrop-blur-md lg:block"
              >
                {i < processSteps.length - 1 && (
                  <span
                    className="absolute left-11 top-full h-4 w-0.5 bg-white/50 lg:left-full lg:top-11 lg:h-0.5 lg:w-4"
                    aria-hidden
                  />
                )}
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ea580c] text-lg font-semibold text-white shadow-md shadow-[#001238]/40">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg text-white lg:mt-5">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-50">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <a href="#contact-form" className={btnOrange}>
              Get Free Quote
            </a>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={inner}>
          <Heading badge="FAQs" title="Common Questions" />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
            {/* Native accordion: the answers stay in the HTML and it works without JavaScript. */}
            <div className="space-y-3">
              {getFaqs(city).map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow open:border-[#002D91]/40 open:shadow-md hover:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D91] [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base text-[#111827] group-open:text-[#002D91] sm:text-lg">
                      {f.q}
                    </h3>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[#c2410c] transition group-open:rotate-45 group-open:bg-[#ea580c] group-open:text-white motion-reduce:transition-none">
                      <Plus className="h-5 w-5" aria-hidden />
                    </span>
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-gray-600 sm:pr-16">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#001238] via-[#002D91] to-[#2563eb] p-7 text-center lg:sticky lg:top-6">
              <div
                className="absolute -bottom-16 -right-10 -z-10 h-48 w-48 rounded-full bg-[#ea580c]/40 blur-3xl"
                aria-hidden
              />
              <h3 className="text-xl text-white">Have another question?</h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-50">
                Call us or send a message on WhatsApp.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a href={PHONE_HREF} className={btnOrange}>
                  <Phone className="h-5 w-5" aria-hidden /> Call Now
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={btnWhite}>
                  <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#001238] py-12 text-center md:py-20">
        <SectionBg
          src={ctaBg}
          overlay="bg-gradient-to-r from-[#002D91]/50 via-[#001238]/20 to-[#002D91]/50"
        />
        <div className="mx-auto max-w-4xl px-5">
          <div className="relative isolate overflow-hidden rounded-3xl border border-white/30 bg-gradient-to-br from-white/20 to-white/5 px-5 py-9 shadow-2xl shadow-[#001238]/60 backdrop-blur-md md:px-12 md:py-12">
            <div
              className="absolute -bottom-28 -right-20 -z-10 h-64 w-64 rounded-full bg-[#ea580c]/40 blur-3xl"
              aria-hidden
            />
            <h2 className="text-balance text-2xl text-white sm:text-3xl md:text-4xl">
              Ready to Get Your Business Website?
            </h2>
            <p className="mt-4 text-blue-50 md:text-lg">
              Tell us what you need and get a free quote.
            </p>
            <CtaButtons className="mt-8 sm:justify-center" />
            <ul className="mt-8 flex flex-col items-center gap-3 border-t border-white/20 pt-6 text-sm text-white sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
              {["Free consultation", "Design and development by us", "Free minor changes after launch"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-orange-300" strokeWidth={3} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <MobileCtaBar whatsapp={WHATSAPP} />
    </main>
  );
}
