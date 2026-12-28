import Image from "next/image";
import { ExternalLink, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PHONE_HREF, portfolio } from "@/data/landing";
import { cn } from "@/lib/utils";

export const btn =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D91] focus-visible:ring-offset-2";
export const btnOrange = cn(btn, "bg-[#ea580c] text-white hover:bg-[#c2410c]");
export const btnBlue = cn(btn, "bg-[#002D91] text-white hover:bg-[#001f66]");
export const btnWhite = cn(btn, "border border-gray-200 bg-white text-[#111827] hover:bg-gray-50");

export function PortfolioGrid({ limit }: { limit: number }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {portfolio.slice(0, limit).map((p) => (
            <a key={p.title} href={p.link} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="relative aspect-[16/10] bg-gray-100">
                <Image
                  src={p.image}
                  alt={`${p.title} website`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg text-[#111827]">{p.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{p.category}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#002D91]">
                  Visit website <ExternalLink className="h-4 w-4" aria-hidden />
                </p>
              </div>
            </a>
          ))}
    </div>
  );
}

/** Fixed Call / WhatsApp bar, mobile only. FloatingButtons hides its own there. */
export function MobileCtaBar({ whatsapp }: { whatsapp: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-gray-200 bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
      <a href={PHONE_HREF} className={cn(btnBlue, "min-h-[48px] px-4")}>
        <Phone className="h-5 w-5" aria-hidden /> Call Now
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(btnWhite, "min-h-[48px] px-4")}
      >
        <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden /> WhatsApp
      </a>
    </div>
  );
}
