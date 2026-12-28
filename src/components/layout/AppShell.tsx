"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import CookieConsent from "@/components/layout/CookieConsent";
import { LandingFooter, LandingHeader } from "@/components/landing/LandingChrome";
import { LANDING_PATHS } from "@/data/landingPaths";
import { Toaster } from "@/components/ui/sonner";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const landing = LANDING_PATHS.includes(usePathname());

  return (
    <>
      <CookieConsent />
      {landing ? <LandingHeader /> : <Navbar />}
      {children}
      <FloatingButtons />
      <Toaster />
      {landing ? <LandingFooter /> : <Footer />}
    </>
  );
}

