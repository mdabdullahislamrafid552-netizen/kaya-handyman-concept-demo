"use client";

import React from "react";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/SafeImage";
import { leadConfig } from "@/data/leadConfig";

export function BottomCtaSection() {
  return (
    <section className="px-4 sm:px-8 py-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto flex min-h-[380px] sm:min-h-[440px] max-w-[1060px] flex-col items-center justify-center overflow-hidden rounded-[20px] px-6 py-16 text-center"
      >
        <SafeImage
          src={leadConfig.bottomCta.image}
          alt={leadConfig.bottomCta.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/58"
        />

        <div className="relative z-10 max-w-[560px]">
          <div className="text-[13px] font-medium text-white/85">
            {leadConfig.bottomCta.eyebrow}
          </div>
          <h2 className="mt-3 text-[34px] sm:text-[46px] font-medium leading-[1.08] tracking-[-0.025em] text-white">
            {leadConfig.bottomCta.headingLine1}
            <br />
            {leadConfig.bottomCta.headingLine2}
          </h2>
          <p className="mx-auto mt-4 max-w-[420px] text-[14px] sm:text-[15px] leading-[1.6] text-white/85">
            {leadConfig.bottomCta.subcopy}
          </p>
          <div className="mt-7">
            <a
              href={leadConfig.bottomCta.ctaHref}
              className="inline-flex h-[44px] items-center justify-center rounded-[8px] bg-white px-6 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#0D2446] hover:text-white"
            >
              {leadConfig.bottomCta.ctaLabel}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
