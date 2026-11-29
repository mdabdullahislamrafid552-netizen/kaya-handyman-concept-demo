"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { leadConfig } from "@/data/leadConfig";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-5 pt-0">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[84px] max-w-[1392px] items-center justify-between rounded-b-[20px] bg-white px-5 sm:px-8 shadow-[0_1px_12px_rgba(17,17,17,0.04)] border-x border-b border-[#141c22]/8"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 focus:outline-none"
          aria-label={leadConfig.business.name}
        >
          <SafeImage
            src={leadConfig.business.logo}
            alt={leadConfig.business.name}
            className="max-h-10 w-auto object-contain"
          />
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {leadConfig.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] font-medium text-[#111111]/80 transition-colors hover:text-[#0D2446]"
            >
              {link.label}
            </a>
          ))}

          <a
            href={leadConfig.business.phoneHref}
            className="text-[14px] font-medium text-[#0D2446] transition-colors hover:text-[#1E5AA8]"
          >
            {leadConfig.business.phoneDisplay}
          </a>

          <a
            href={leadConfig.nav.ctaHref}
            className="inline-flex h-[40px] items-center justify-center rounded-[8px] bg-[#0D2446] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1E5AA8]"
          >
            {leadConfig.nav.ctaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#111111] lg:hidden hover:bg-[#eeede9]"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1392px] rounded-[16px] bg-white p-5 shadow-lg border border-[#141c22]/8 lg:hidden">
          <div className="flex flex-col gap-3">
            {leadConfig.nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-[15px] font-medium text-[#111111] hover:bg-[#eeede9]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={leadConfig.business.phoneHref}
              className="rounded-lg px-3 py-2 text-[15px] font-semibold text-[#0D2446] hover:bg-[#eeede9]"
            >
              Call {leadConfig.business.phoneDisplay}
            </a>
            <a
              href={leadConfig.nav.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex h-[44px] items-center justify-center rounded-[8px] bg-[#0D2446] px-5 text-[14px] font-medium text-white hover:bg-[#1E5AA8]"
            >
              {leadConfig.nav.ctaLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
