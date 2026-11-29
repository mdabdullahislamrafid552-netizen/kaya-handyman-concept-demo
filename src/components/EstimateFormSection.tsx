"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { StarburstEyebrow } from "@/components/StarburstEyebrow";
import { leadConfig } from "@/data/leadConfig";

interface FormState {
  projectType: string;
  timeline: string;
  zipCode: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
}

const initialFormState: FormState = {
  projectType: leadConfig.contactForm.projectTypes[0],
  timeline: leadConfig.contactForm.timelines[0],
  zipCode: "",
  name: "",
  phone: "",
  email: "",
  notes: "",
};

export function EstimateFormSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="px-4 sm:px-8 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 rounded-[20px] bg-[#eeede9] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Left column — HeyRebuild native /contact info layout */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            <div>
              <StarburstEyebrow text={leadConfig.contactForm.eyebrow} />
              <h2 className="mt-4 text-[32px] sm:text-[40px] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]">
                {leadConfig.contactForm.headingLine1}
                <br />
                {leadConfig.contactForm.headingLine2}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#373735]">
                {leadConfig.contactForm.subcopy}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-[#141c22]/10 pt-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <div className="text-[12px] font-medium uppercase tracking-[0.05em] text-[#686866]">
                  Call us
                </div>
                <a
                  href={leadConfig.business.phoneHref}
                  className="mt-1 inline-block text-[16px] font-medium text-[#0D2446] hover:text-[#1E5AA8]"
                >
                  {leadConfig.business.phoneDisplay}
                </a>
              </div>

              <div>
                <div className="text-[12px] font-medium uppercase tracking-[0.05em] text-[#686866]">
                  Opening hours
                </div>
                <div className="mt-1 text-[15px] text-[#111111]">
                  {leadConfig.business.hours}
                </div>
              </div>

              <div>
                <div className="text-[12px] font-medium uppercase tracking-[0.05em] text-[#686866]">
                  Our location
                </div>
                <div className="mt-1 text-[15px] text-[#111111]">
                  {leadConfig.business.address}
                </div>
                <div className="mt-1 text-[13px] text-[#686866]">
                  Serving {leadConfig.business.serviceAreas.join(", ")}
                </div>
              </div>

              <div>
                <div className="text-[12px] font-medium uppercase tracking-[0.05em] text-[#686866]">
                  Credentials
                </div>
                <div className="mt-1 text-[13px] text-[#373735]">
                  {leadConfig.business.trustLine}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column — Native form container */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[16px] bg-white p-6 sm:p-8 border border-[#141c22]/8">
              {submitted ? (
                <div className="py-10 text-center sm:text-left">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0D2446] text-white">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div className="mt-4 inline-block rounded-full bg-[#eeede9] px-3.5 py-1 text-[12px] font-semibold tracking-[0.02em] text-[#0D2446] sm:ml-3">
                    Instant SMS/Call Follow-Up Triggered
                  </div>
                  <h3 className="mt-4 text-[24px] font-medium tracking-[-0.02em] text-[#111111]">
                    Estimate request received for {form.projectType}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#373735]">
                    Thank you, {form.name || "neighbor"}. Our team has logged your{" "}
                    {form.timeline.toLowerCase()} request for zip code{" "}
                    {form.zipCode || "Pittsburgh"} and will follow up at{" "}
                    {form.phone || leadConfig.business.phoneDisplay}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(initialFormState);
                      setSubmitted(false);
                    }}
                    className="mt-6 inline-flex h-[42px] items-center justify-center rounded-[6px] bg-[#0D2446] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1E5AA8]"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[#111111]">
                      Project Type
                    </span>
                    <select
                      name="projectType"
                      required
                      value={form.projectType}
                      onChange={(e) =>
                        setForm({ ...form, projectType: e.target.value })
                      }
                      className="h-[44px] rounded-[6px] border border-[#141c22]/12 bg-[#fafaf8] px-3.5 text-[14px] text-[#111111] outline-none transition-colors focus:border-[#0D2446]"
                    >
                      {leadConfig.contactForm.projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[#111111]">
                      Preferred Timeline
                    </span>
                    <select
                      name="timeline"
                      required
                      value={form.timeline}
                      onChange={(e) =>
                        setForm({ ...form, timeline: e.target.value })
                      }
                      className="h-[44px] rounded-[6px] border border-[#141c22]/12 bg-[#fafaf8] px-3.5 text-[14px] text-[#111111] outline-none transition-colors focus:border-[#0D2446]"
                    >
                      {leadConfig.contactForm.timelines.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[#111111]">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="h-[44px] rounded-[6px] border border-[#141c22]/12 bg-[#fafaf8] px-3.5 text-[14px] text-[#111111] placeholder:text-[#686866]/70 outline-none transition-colors focus:border-[#0D2446]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[#111111]">
                      Pittsburgh Zip Code
                    </span>
                    <input
                      type="text"
                      name="zipCode"
                      required
                      inputMode="numeric"
                      placeholder="15220"
                      value={form.zipCode}
                      onChange={(e) =>
                        setForm({ ...form, zipCode: e.target.value })
                      }
                      className="h-[44px] rounded-[6px] border border-[#141c22]/12 bg-[#fafaf8] px-3.5 text-[14px] text-[#111111] placeholder:text-[#686866]/70 outline-none transition-colors focus:border-[#0D2446]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[#111111]">
                      Phone
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="(412) 555-0199"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="h-[44px] rounded-[6px] border border-[#141c22]/12 bg-[#fafaf8] px-3.5 text-[14px] text-[#111111] placeholder:text-[#686866]/70 outline-none transition-colors focus:border-[#0D2446]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[#111111]">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="h-[44px] rounded-[6px] border border-[#141c22]/12 bg-[#fafaf8] px-3.5 text-[14px] text-[#111111] placeholder:text-[#686866]/70 outline-none transition-colors focus:border-[#0D2446]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-[13px] font-medium text-[#111111]">
                      Project Notes
                    </span>
                    <textarea
                      name="notes"
                      required
                      rows={4}
                      placeholder="Tell us about your room, porch, flooring, or repair scope..."
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      className="rounded-[6px] border border-[#141c22]/12 bg-[#fafaf8] p-3.5 text-[14px] text-[#111111] placeholder:text-[#686866]/70 outline-none transition-colors focus:border-[#0D2446]"
                    />
                  </label>

                  <div className="sm:col-span-2 pt-1">
                    <button
                      type="submit"
                      className="inline-flex h-[46px] w-full items-center justify-center rounded-[6px] bg-[#0D2446] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#1E5AA8]"
                    >
                      {leadConfig.contactForm.submitLabel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
