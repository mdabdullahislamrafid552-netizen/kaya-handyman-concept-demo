"use client";

import React from "react";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/SafeImage";
import { StarburstEyebrow } from "@/components/StarburstEyebrow";
import { leadConfig, type ProcessStep } from "@/data/leadConfig";

export function ProcessSection() {
  const steps: readonly ProcessStep[] = leadConfig.process.steps;
  return (
    <section id="process" className="px-4 sm:px-8 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="max-w-[540px]"
        >
          <StarburstEyebrow text={leadConfig.process.eyebrow} />
          <h2 className="mt-4 text-[32px] sm:text-[42px] lg:text-[46px] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]">
            {leadConfig.process.headingLine1}
            <br />
            {leadConfig.process.headingLine2}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step, idx) => {
            const isDark = step.variant === "dark";
            const isPhoto = step.variant === "photo";

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative flex min-h-[340px] sm:min-h-[380px] flex-col justify-between overflow-hidden rounded-[18px] p-7 sm:p-8 ${
                  isDark
                    ? "bg-[#1c1c1c] text-white"
                    : isPhoto
                      ? "bg-[#1c1c1c] text-white"
                      : "bg-[#eeede9] text-[#111111]"
                }`}
              >
                {isPhoto && step.image && (
                  <>
                    <SafeImage
                      src={step.image}
                      alt={step.alt ?? step.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25"
                    />
                  </>
                )}

                <div
                  className={`relative z-10 text-[28px] sm:text-[32px] font-normal tracking-[-0.02em] ${
                    isDark || isPhoto ? "text-white/90" : "text-[#686866]"
                  }`}
                >
                  {step.number}
                </div>

                <h3 className="relative z-10 text-[20px] sm:text-[22px] font-medium leading-[1.25] tracking-[-0.02em]">
                  {step.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
