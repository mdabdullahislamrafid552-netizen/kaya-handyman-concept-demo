"use client";

import React from "react";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/SafeImage";
import { StarburstEyebrow } from "@/components/StarburstEyebrow";
import { leadConfig } from "@/data/leadConfig";

export function ApproachSection() {
  return (
    <section id="approach" className="px-4 sm:px-8 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-[20px] bg-[#eeede9]"
        >
          <SafeImage
            src={leadConfig.approach.image}
            alt={leadConfig.approach.imageAlt}
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="mt-10 max-w-[660px]"
        >
          <StarburstEyebrow text={leadConfig.approach.eyebrow} />
          <h2 className="mt-4 text-[32px] sm:text-[42px] lg:text-[46px] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]">
            {leadConfig.approach.headingLine1}
            <br />
            {leadConfig.approach.headingLine2}
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#373735]">
            {leadConfig.approach.body}
          </p>
          <div className="mt-6">
            <a
              href={leadConfig.approach.ctaHref}
              className="inline-flex h-[44px] items-center justify-center rounded-[8px] bg-[#0D2446] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#1E5AA8]"
            >
              {leadConfig.approach.ctaLabel}
            </a>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {leadConfig.approach.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-[16px] bg-[#eeede9] p-6 sm:p-7"
            >
              <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#111111]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#373735]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
