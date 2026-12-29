"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { LANDING_PATHS } from "@/data/landingPaths";
import { cn } from "@/lib/utils";

const WHATSAPP = "https://wa.me/919266806477?text=Hi!%20I%27m%20interested%20in%20Grox%20Media%20IT%20services.%20Can%20you%20help%20me%3F";

export default function FloatingButtons() {
  // Ad landing pages: no Instagram, and a bottom bar replaces WhatsApp on mobile.
  const landing = LANDING_PATHS.includes(usePathname());

  return (
    <>
      {!landing && (
      <motion.div
        className="fixed bottom-[calc(1.5rem+var(--cookie-strip,0px))] left-4 z-50 md:bottom-[calc(2rem+var(--cookie-strip,0px))] md:left-8"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Link
          href="https://www.instagram.com/groxmedia1?igsh=MW5wYTA4aTQ2aWt6bw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 text-white shadow-lg md:h-14 md:w-14"
        >
          <motion.span
            whileHover={{ scale: 1.1 }}
            className="inline-flex"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Instagram className="h-6 w-6 md:h-7 md:w-7" />
          </motion.span>
        </Link>
      </motion.div>
      )}

      <motion.div
        className={cn("fixed bottom-[calc(1.5rem+var(--cookie-strip,0px))] right-4 z-50 md:bottom-[calc(2rem+var(--cookie-strip,0px))] md:right-8", landing && "hidden md:block")}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.35 }}
      >
        <Link
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg md:h-14 md:w-14"
        >
          <motion.span
            whileHover={{ scale: 1.1 }}
            className="inline-flex"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
          >
            <FaWhatsapp className="h-7 w-7 md:h-8 md:w-8" />
          </motion.span>
        </Link>
      </motion.div>
    </>
  );
}
