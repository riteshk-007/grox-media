import Image, { type StaticImageData } from "next/image";
import { ArrowRight, Check, Phone, Star } from "lucide-react";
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
function SectionBg({ src, priority }: { src: StaticImageData; priority?: boolean }) {
  return (
    <>
      <Image src={src} alt="" fill sizes="100vw" priority={priority} className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[#001238]/60" />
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

      <section className="bg-[#001238] py-10 md:py-16">
        <div className={inner}>
          <div className="text-center">
            <SectionBadge className="border-white/25 bg-white/10 text-white">Process</SectionBadge>
            <h2 className="mt-4 text-2xl text-white sm:text-3xl md:text-4xl">How We Work</h2>
          </div>
          {/* Joined steps: a vertical line on phones and tablets, a horizontal one on desktop. */}
          <ol className="mx-auto mt-10 grid max-w-md grid-cols-1 lg:max-w-none lg:grid-cols-5 lg:gap-6">
            {processSteps.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 pb-8 last:pb-0 lg:block lg:pb-0">
                {i < processSteps.length - 1 && (
                  <span
                    className="absolute bottom-0 left-6 top-12 w-px bg-white/30 lg:-right-6 lg:bottom-auto lg:left-12 lg:top-6 lg:h-px lg:w-auto"
                    aria-hidden
                  />
                )}
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ea580c] text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg text-white lg:mt-5">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">{s.text}</p>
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

      <section className="relative isolate bg-[#001238] py-10 text-center md:py-16">
        <SectionBg src={ctaBg} />
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-2xl text-white sm:text-3xl md:text-4xl">
            Ready to Get Your Business Website?
          </h2>
          <p className="mt-4 text-gray-100">Tell us what you need and get a free quote.</p>
          <CtaButtons className="mt-8 sm:justify-center" />
        </div>
      </section>

      <MobileCtaBar whatsapp={WHATSAPP} />
    </main>
  );
}
