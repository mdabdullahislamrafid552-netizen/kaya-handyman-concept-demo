"use client";

import React from "react";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/SafeImage";
import { StarburstEyebrow } from "@/components/StarburstEyebrow";
import { leadConfig } from "@/data/leadConfig";

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="px-4 sm:px-8 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="max-w-[540px]"
        >
          <StarburstEyebrow text={leadConfig.whyUs.eyebrow} />
          <h2 className="mt-4 text-[32px] sm:text-[42px] lg:text-[46px] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]">
            {leadConfig.whyUs.headingLine1}
            <br />
            {leadConfig.whyUs.headingLine2}
          </h2>
        </motion.div>

        <div className="mt-10 flex flex-col gap-6">
          {leadConfig.whyUs.cards.map((card, idx) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="grid grid-cols-1 gap-8 rounded-[20px] bg-[#eeede9] p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-6 lg:pr-8">
                <div className="text-[12px] font-medium tracking-[0.06em] text-[#686866] uppercase">
                  {card.number} / {card.tag}
                </div>
                <h3 className="mt-4 text-[24px] sm:text-[28px] font-medium leading-[1.18] tracking-[-0.02em] text-[#111111]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#373735]">
                  {card.description}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#e2e0da]">
                  <SafeImage
                    src={card.image}
                    alt={card.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
