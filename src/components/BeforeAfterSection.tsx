"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/SafeImage";
import { StarburstEyebrow } from "@/components/StarburstEyebrow";
import { leadConfig } from "@/data/leadConfig";

export function BeforeAfterSection() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section id="renovations" className="px-4 sm:px-8 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[600px]"
        >
          <StarburstEyebrow text={leadConfig.beforeAfter.eyebrow} />
          <h2 className="mt-4 text-[32px] sm:text-[42px] lg:text-[46px] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]">
            {leadConfig.beforeAfter.headingLine1}
            <br />
            {leadConfig.beforeAfter.headingLine2}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#373735]">
            {leadConfig.beforeAfter.subcopy}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          ref={containerRef}
          role="slider"
          aria-label="Before and after remodeling comparison"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 4));
            if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 4));
          }}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          className="relative mt-10 aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-[20px] bg-[#eeede9]"
        >
          {/* After image (base layer) */}
          <SafeImage
            src={leadConfig.beforeAfter.afterImage}
            alt={leadConfig.beforeAfter.afterAlt}
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          />

          {/* Before image (clipped on the left) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <SafeImage
              src={leadConfig.beforeAfter.beforeImage}
              alt={leadConfig.beforeAfter.beforeAlt}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Labels matching HeyRebuild */}
          <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#1c1c1c]/80 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-sm">
            {leadConfig.beforeAfter.beforeLabel}
          </span>
          <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#1c1c1c]/80 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-sm">
            {leadConfig.beforeAfter.afterLabel}
          </span>
          <span className="pointer-events-none absolute bottom-4 left-4 text-[12px] font-medium text-[#111111]/75 bg-white/75 backdrop-blur-sm px-3 py-1 rounded-full">
            {leadConfig.beforeAfter.dragLabel}
          </span>

          {/* Divider line & handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.3)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111111] shadow-md">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M5.5 4L2 8L5.5 12M10.5 4L14 8L10.5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
