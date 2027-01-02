"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import type { Project } from "@/data/projects";
import type { LeadCity } from "@/lib/lead";
import LeadForm from "./LeadForm";

/** With `city`, a card opens a popup with the project details and an enquiry form. */
export default function PortfolioGrid({ items, city }: { items: Project[]; city?: LeadCity }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    // Stop the page behind the popup from scrolling.
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <div
            key={p.title}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm ${city ? "transition-shadow focus-within:ring-2 focus-within:ring-[#002D91] hover:shadow-lg" : ""}`}
          >
            <div className="relative aspect-[16/10] bg-gray-100">
              <Image
                src={p.image}
                alt={`${p.title} website`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg text-[#111827]">{p.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{p.category}</p>
              {city && (
                <div className="mt-auto pt-4">
                  {/* The ::after covers the card, so a click anywhere on it opens the popup. */}
                  <button
                    type="button"
                    onClick={() => setOpen(p)}
                    aria-haspopup="dialog"
                    className="flex items-center gap-2 text-sm font-semibold text-[#c2410c] after:absolute after:inset-0 focus:outline-none"
                  >
                    View Details<span className="sr-only">: {p.title}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                      aria-hidden
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {city && (
        <dialog
          ref={dialog}
          aria-labelledby="project-title"
          onClose={() => setOpen(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}
          className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-left shadow-2xl backdrop:bg-[#001238]/80"
        >
          {open && (
            <div>
              <div className="sticky top-0 z-10 h-0 text-right">
                <button
                  type="button"
                  onClick={() => dialog.current?.close()}
                  aria-label="Close"
                  className="mr-3 mt-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-[#111827] shadow-sm transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002D91]"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr]">
                <div className="bg-gray-50 p-5 pt-16 md:p-8">
                  <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                    {open.link && (
                      <p className="border-b border-gray-200 bg-gray-100 px-4 py-2 text-xs text-gray-600">
                        {new URL(open.link).hostname.replace(/^www\./, "")}
                      </p>
                    )}
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={open.image}
                        alt={`${open.title} website`}
                        fill
                        sizes="(max-width: 768px) 100vw, 540px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                  <h2 id="project-title" className="mt-6 text-2xl text-[#111827]">
                    {open.title}
                  </h2>
                  <p className="mt-1 text-sm text-gray-600">{open.category}</p>
                  <p className="mt-4 text-sm leading-relaxed text-gray-700">{open.description}</p>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-[#002D91]">
                    {open.results}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {open.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 md:p-8 md:pt-16">
                  <h3 className="mb-5 text-xl text-[#111827]">
                    Want a website like this for your business?
                  </h3>
                  <LeadForm city={city} project={open.title} />
                </div>
              </div>
            </div>
          )}
        </dialog>
      )}
    </>
  );
}
