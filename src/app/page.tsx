import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ApproachSection } from "@/components/ApproachSection";
import { FaqSection } from "@/components/FaqSection";
import { EstimateFormSection } from "@/components/EstimateFormSection";
import { BottomCtaSection } from "@/components/BottomCtaSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#fafaf8] text-[#111111]">
      <Navbar />
      <main>
        <HeroSection />
        <BeforeAfterSection />
        <ServicesSection />
        <TestimonialsSection />
        <WhyChooseUsSection />
        <ProcessSection />
        <ApproachSection />
        <FaqSection />
        <EstimateFormSection />
        <BottomCtaSection />
      </main>
      <FooterSection />
    </div>
  );
}
