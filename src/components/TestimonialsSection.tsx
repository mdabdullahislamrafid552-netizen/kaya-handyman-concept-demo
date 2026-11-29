"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { StarburstEyebrow } from "@/components/StarburstEyebrow";
import { leadConfig } from "@/data/leadConfig";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const items = leadConfig.testimonials.items;
  const current = items[index];

  const handlePrev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const handleNext = () => setIndex((i) => (i + 1) % items.length);

  return (
    <section className="px-4 sm:px-8 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
            className="max-w-[540px]"
          >
            <StarburstEyebrow text={leadConfig.testimonials.eyebrow} />
            <h2 className="mt-4 text-[32px] sm:text-[42px] lg:text-[46px] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]">
              {leadConfig.testimonials.headingLine1}
              <br />
              {leadConfig.testimonials.headingLine2}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#373735]">
              {leadConfig.testimonials.subcopy}
            </p>
          </motion.div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#eeede9] text-[#111111] transition-colors hover:bg-[#0D2446] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#eeede9] text-[#111111] transition-colors hover:bg-[#0D2446] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 rounded-[20px] bg-[#eeede9] p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#e2e0da]">
                  <SafeImage
                    src={current.image}
                    alt={current.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:pl-6">
                <blockquote className="text-[20px] sm:text-[24px] lg:text-[26px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111111]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="flex items-center justify-between border-t border-[#141c22]/10 pt-5">
                  <div>
                    <div className="text-[16px] font-medium text-[#111111]">
                      {current.author}
                    </div>
                    <div className="mt-0.5 text-[13px] text-[#686866]">
                      {current.project}
                    </div>
                  </div>
                  <div className="text-[12px] font-medium text-[#0D2446] bg-white px-3 py-1.5 rounded-full">
                    {index + 1} / {items.length}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
