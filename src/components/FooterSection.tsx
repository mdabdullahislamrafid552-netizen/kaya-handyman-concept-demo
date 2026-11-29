"use client";

import React from "react";
import { SafeImage } from "@/components/SafeImage";
import { leadConfig } from "@/data/leadConfig";

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="px-3 sm:px-5 pt-4 pb-6">
      <div className="mx-auto max-w-[1392px] rounded-[20px] bg-[#1c1c1c] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 text-white">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-5 flex flex-col items-start justify-between gap-6">
            <div>
              <a href="#top" className="inline-block">
                <SafeImage
                  src={leadConfig.business.logo}
                  alt={leadConfig.business.name}
                  className="max-h-10 w-auto object-contain brightness-0 invert"
                />
              </a>
              <p className="mt-4 max-w-[320px] text-[14px] leading-[1.6] text-white/75">
                {leadConfig.footer.tagline}
              </p>
              <p className="mt-2 text-[13px] text-white/60">
                {leadConfig.business.address} · {leadConfig.business.phoneDisplay}
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex h-[38px] items-center justify-center rounded-[8px] bg-[#2e2e2e] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#0D2446]"
            >
              {leadConfig.footer.backToTop}
            </button>
          </div>

          {/* Right 3 columns matching HeyRebuild */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:pl-12">
            <div>
              <div className="text-[14px] font-medium text-white">
                Navigation
              </div>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px] text-white/70">
                <li>
                  <a href="#top" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#renovations"
                    className="hover:text-white transition-colors"
                  >
                    Our work
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[14px] font-medium text-white">Explore</div>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px] text-white/70">
                <li>
                  <a
                    href="#why-us"
                    className="hover:text-white transition-colors"
                  >
                    Why choose us
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="hover:text-white transition-colors"
                  >
                    Our process
                  </a>
                </li>
                <li>
                  <a
                    href="#approach"
                    className="hover:text-white transition-colors"
                  >
                    About us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[14px] font-medium text-white">
                Information
              </div>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px] text-white/70">
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-white transition-colors"
                  >
                    Free Estimate
                  </a>
                </li>
                <li>
                  <a
                    href={leadConfig.business.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[12px] text-white/60">
          <div>
            {leadConfig.footer.attribution}
            <a
              href={leadConfig.footer.attributionLinkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/85 underline-offset-4 hover:text-white hover:underline"
            >
              {leadConfig.footer.attributionLinkLabel}
            </a>
          </div>
          <div>{leadConfig.business.hours}</div>
        </div>
      </div>
    </footer>
  );
}
