"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  CONSENT_STORAGE_KEY,
  OPEN_SETTINGS_EVENT,
  clearTrackingCookies,
  readConsent,
  updateGoogleConsent,
  writeConsent,
  type ConsentStatus,
} from "@/lib/consent";
import { LANDING_PATHS } from "@/data/landingPaths";
import { cn } from "@/lib/utils";

/**
 * Cookie strip at the bottom of the page, and the only place the OpenAI pixel is
 * loaded (after Accept). Google Tag Manager is loaded for everyone in the root
 * layout; the choice made here reaches it through `writeConsent`. "Cookie
 * settings" in the footer re-opens the strip.
 */
export default function CookieConsent() {
  const landing = LANDING_PATHS.includes(usePathname());
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<ConsentStatus | null>(null);
  const [open, setOpen] = useState(false);
  // Was tracking running in this page view? If so, withdrawing needs a reload.
  const trackingWasLoaded = useRef(false);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = readConsent();
    setStatus(saved);
    trackingWasLoaded.current = saved === "granted";
    setReady(true);

    const openSettings = () => setOpen(true);
    // Keep several open tabs in step with each other.
    const onStorage = (e: StorageEvent) => {
      if (e.key !== null && e.key !== CONSENT_STORAGE_KEY) return;
      const next = readConsent();
      setStatus(next);
      if (next === "granted") trackingWasLoaded.current = true;
      updateGoogleConsent(next ?? "denied");
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const choose = useCallback((next: ConsentStatus) => {
    writeConsent(next);
    setStatus(next);
    setOpen(false);

    if (next === "granted") {
      trackingWasLoaded.current = true;
    } else if (trackingWasLoaded.current) {
      // Scripts already ran in this page view and cannot be unloaded: remove
      // their cookies and reload so the page continues without them.
      clearTrackingCookies();
      window.location.reload();
    }
  }, []);

  const show = ready && (open || status === null);

  // Publish the strip's height so the page, floating buttons and focused fields
  // keep clear of it (used in the root layout, globals.css and FloatingButtons).
  useEffect(() => {
    const el = strip.current;
    if (!show || !el) return;
    const root = document.documentElement.style;
    const observer = new ResizeObserver(() =>
      root.setProperty("--cookie-strip", `${el.offsetHeight}px`)
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.removeProperty("--cookie-strip");
    };
  }, [show]);

  return (
    <>
      {status === "granted" && <OpenAiPixel />}

      {show && (
        <div
          ref={strip}
          role="region"
          aria-label="Cookie choices"
          className={cn(
            "fixed inset-x-0 bottom-0 z-[45] border-t border-gray-200 bg-white px-4 py-2",
            // The landing pages have a 75px Call / WhatsApp bar on mobile: sit on top of it.
            landing && "max-md:bottom-[calc(75px+env(safe-area-inset-bottom))]"
          )}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1.5 md:flex-row md:items-center md:gap-6">
            <p className="text-[11px] leading-snug text-gray-700 md:flex-1 md:text-xs">
              We use cookies to measure visits and ad performance. If you
              reject, no analytics or advertising cookies are stored, but
              Google may receive limited cookieless signals.{" "}
              <Link
                href="/privacy#cookies"
                target={landing ? "_blank" : undefined}
                className="text-[#1e40af] underline"
              >
                Privacy Policy
              </Link>
            </p>
            <div className="grid grid-cols-2 gap-3 md:w-56">
              {(["granted", "denied"] as const).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => choose(choice)}
                  className="min-h-[32px] rounded-lg bg-[#002D91] px-3 text-sm font-semibold text-white hover:bg-[#001f66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D91] focus-visible:ring-offset-2"
                >
                  {choice === "granted" ? "Accept" : "Reject"}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** Rendered only after consent is granted. */
function OpenAiPixel() {
  return (
    <Script id="openai-pixel" strategy="afterInteractive">
      {`!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"S5zogTL9MvAiWfuPh1Wz1b"});`}
    </Script>
  );
}
