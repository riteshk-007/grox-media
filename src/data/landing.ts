import { projects } from "./projects";
import type { LeadCity } from "@/lib/lead";

/** Content for the two Google Ads landing pages and /thank-you. No prices anywhere. */

export const PHONE_HREF = "tel:+919266806477";
export const whatsappHref = (text: string) =>
  `https://wa.me/919266806477?text=${encodeURIComponent(text)}`;

/** Titles from projects.ts, best first. /thank-you shows the first three. */
const PORTFOLIO_TITLES = [
  "One Ten Home Solutions",
  "Fitovance",
  "Panacea Medcare",
  "Humsafar Event",
  "Wool Jute Rug",
  "Basmni",
];
export const portfolio = PORTFOLIO_TITLES.flatMap((t) => projects.filter((p) => p.title === t));

export const packages = [
  {
    name: "Business Website",
    purpose: "Presents your business and brings in enquiries.",
    time: "3–5 days",
    included: [
      "As many pages as you need",
      "Works on mobile, tablet and desktop",
      "Domain and hosting: we manage it, or you keep your own",
      "Basic SEO",
      "Enquiry form, WhatsApp and call buttons",
      "Free minor changes after launch",
    ],
  },
  {
    name: "E-commerce Website",
    purpose: "Sells your products online.",
    time: "15–20 days",
    included: [
      "As many pages as you need",
      "Product pages, cart and checkout",
      "Payment gateway integration",
      "Order management",
      "Domain and hosting: we manage it, or you keep your own",
      "Basic SEO",
      "Free minor changes after launch",
    ],
  },
  {
    name: "Custom Website",
    purpose: "Built around the features your business needs.",
    time: "As per requirement",
    included: [
      "As many pages as you need",
      "Features planned around your business",
      "Admin panel to update content",
      "Third-party integrations",
      "Domain and hosting: we manage it, or you keep your own",
      "Basic SEO",
      "Free minor changes after launch",
    ],
  },
];

export const processSteps = [
  { title: "Discussion", text: "We understand your business, your customers and what the website must do." },
  { title: "Design", text: "We design the pages and you review them before we build." },
  { title: "Development", text: "We build the approved design into a working website." },
  { title: "Testing", text: "We check the pages, forms and links on mobile and desktop." },
  { title: "Launch and Support", text: "We put the website live and support you after launch." },
];

export const getFaqs = (city: LeadCity) => [
  {
    q: `How much does a website cost in ${city}?`,
    a: "Our pricing is affordable and good value. The final cost depends on the pages and features you need, so we give you a free consultation and a clear custom quote before any work starts.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A business website takes 3–5 days. An e-commerce website takes 15–20 days. For a custom website, we share the timeline after we understand your requirement.",
  },
  {
    q: "What is included?",
    a: "We handle both design and development, and we launch the finished website for you. Every website includes as many pages as you need, basic SEO and free minor changes after launch. We can manage the domain and hosting for you, or you can keep them in your own account.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. Share your current website link in the form. We will review it and suggest what to improve, and you can keep your existing domain.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. Minor changes are free, any time you need them. For major changes or new development, we share a separate quote.",
  },
];
