"use client";

import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { openCookieSettings } from "@/lib/consent";
import { PRIVACY_CONFIG } from "@/lib/privacy";

/** Header and footer for ad pages: no links to other pages, so ad visitors stay here. */
export function LandingHeader() {
  return (
    <header className="flex justify-center px-5 pt-6">
      <Image
        src="/groX-Logo.png"
        alt="Grox Media"
        width={120}
        height={48}
        className="h-11 w-auto object-contain"
        priority
      />
    </header>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-gray-100 bg-white text-sm text-gray-600">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-10 md:grid-cols-3">
        <div>
          <Image
            src="/groX-Logo.png"
            alt="Grox Media"
            width={180}
            height={72}
            className="h-14 w-auto object-contain"
          />
          <p className="mt-3 font-bold text-orange-600">{PRIVACY_CONFIG.entityName}</p>
          <p className="mt-1 text-xs">LLPIN: ACZ-6112</p>
          <p className="mt-1 text-xs">GSTIN: 09ABEFG8952C1Z9</p>
        </div>
        <div>
          <p className="font-semibold text-[#111827]">Registered Office</p>
          <p className="mt-3 flex items-start gap-3 leading-relaxed">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-groxBlue" aria-hidden />
            {PRIVACY_CONFIG.registeredAddress}, India
          </p>
        </div>
        <div>
          <p className="font-semibold text-[#111827]">Contact</p>
          <a href="tel:+919266806477" className="mt-3 flex items-center gap-3 hover:text-groxBlue">
            <Phone className="h-4 w-4 shrink-0 text-groxBlue" aria-hidden />
            Enquire: {PRIVACY_CONFIG.contactPhone}
          </a>
          <a href="tel:+919354734436" className="mt-3 flex items-center gap-3 hover:text-groxBlue">
            <Phone className="h-4 w-4 shrink-0 text-groxBlue" aria-hidden />
            Support: +91 935 473 4436
          </a>
          <a
            href={`mailto:${PRIVACY_CONFIG.contactEmail}`}
            className="mt-3 flex items-center gap-3 hover:text-groxBlue"
          >
            <Mail className="h-4 w-4 shrink-0 text-orange-600" aria-hidden />
            {PRIVACY_CONFIG.contactEmail}
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-gray-100 px-5 py-5 text-xs sm:flex-row">
        <p>
          © {new Date().getFullYear()} {PRIVACY_CONFIG.entityName}. All rights reserved.
        </p>
        <button type="button" onClick={openCookieSettings} className="py-1 hover:text-groxBlue">
          Cookie settings
        </button>
      </div>
    </footer>
  );
}
