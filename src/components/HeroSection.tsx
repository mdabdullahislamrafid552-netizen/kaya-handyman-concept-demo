"use client";

import React from "react";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/SafeImage";
import { StarburstEyebrow } from "@/components/StarburstEyebrow";
import { leadConfig } from "@/data/leadConfig";

export function HeroSection() {
  return (
    <section id="top" className="px-3 sm:px-5 pt-4 pb-12 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-[1392px] overflow-hidden rounded-[20px] min-h-[580px] sm:min-h-[680px] lg:min-h-[760px] flex flex-col justify-between p-6 sm:p-10 lg:p-14"
      >
        <SafeImage
          src={leadConfig.hero.image}
          alt={leadConfig.hero.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/45 to-black/15"
        />

        <div className="relative z-10 my-auto max-w-[660px] py-12">
          <StarburstEyebrow text={leadConfig.hero.eyebrow} light />

          <h1 className="mt-5 text-[36px] sm:text-[50px] lg:text-[60px] font-medium leading-[1.06] tracking-[-0.03em] text-white">
            {leadConfig.hero.headingLine1}
            <br />
            {leadConfig.hero.headingLine2}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={leadConfig.hero.primaryHref}
              className="inline-flex h-[46px] items-center justify-center rounded-[8px] bg-white px-6 text-[14px] font-medium text-[#111111] transition-all hover:bg-[#0D2446] hover:text-white"
            >
              {leadConfig.hero.primaryCta}
            </a>

            <a
              href={leadConfig.hero.secondaryHref}
              className="inline-flex h-[46px] items-center justify-center rounded-[8px] px-2 text-[14px] font-medium text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {leadConfig.hero.secondaryCta}
            </a>
          </div>
        </div>

        <p className="relative z-10 max-w-[460px] text-[14px] sm:text-[15px] leading-[1.55] text-white/85">
          {leadConfig.hero.subcopy}
        </p>
      </motion.div>
    </section>
  );
}
