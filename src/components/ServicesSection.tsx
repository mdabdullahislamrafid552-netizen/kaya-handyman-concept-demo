"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { StarburstEyebrow } from "@/components/StarburstEyebrow";
import { leadConfig } from "@/data/leadConfig";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = leadConfig.services.items[activeIndex];

  return (
    <section id="services" className="px-4 sm:px-8 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="max-w-[540px]"
        >
          <StarburstEyebrow text={leadConfig.services.eyebrow} />
          <h2 className="mt-4 text-[32px] sm:text-[42px] lg:text-[46px] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]">
            {leadConfig.services.headingLine1}
            <br />
            {leadConfig.services.headingLine2}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#eeede9]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0.4, scale: 1.01 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full"
                >
                  <SafeImage
                    src={activeService.image}
                    alt={activeService.alt}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right 5 accordion cards */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {leadConfig.services.items.map((item, idx) => {
              const isOpen = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  className="rounded-[12px] bg-[#eeede9] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[16px] sm:text-[17px] font-medium tracking-[-0.015em] text-[#111111]">
                      {item.title}
                    </span>
                    <span className="shrink-0 text-[#111111]/70">
                      {isOpen ? (
                        <X className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-[14px] sm:text-[15px] leading-[1.6] text-[#373735]">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
