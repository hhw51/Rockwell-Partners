import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SplitPath from "@/components/SplitPath";
import TrustSection from "@/components/TrustSection";
import Button from "@/components/ui/Button";
import { ArrowRight, Sparkles, ClipboardCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Operations & Lead Management Support",
  description:
    "We provide sub-3-minute lead response, CRM cleanup, transaction coordination, and short-term rental turnover operations support for agents and hosts.",
};

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <Hero />

      {/* Trust Comparison Section */}
      <TrustSection />

      {/* Dual Path Navigation Split Section */}
      <SplitPath />

      {/* Action CTA Section */}
      <section className="bg-rockwell-charcoal text-rockwell-cream py-20 md:py-32 relative overflow-hidden">
        {/* Abstract background grid */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#FAF9F6_1px,transparent_1px)] [background-size:32px_32px]" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mx-auto">
            <Sparkles className="w-4 h-4 text-rockwell-beige" />
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-rockwell-beige">
              Limited Opportunity
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium leading-tight">
            Stop losing opportunities to administrative friction.
          </h2>
          
          <p className="text-sm md:text-base text-rockwell-beige/70 max-w-2xl mx-auto font-sans font-light leading-relaxed">
            We will conduct a detailed, custom Lead Leakage & Operations Audit of your current systems. No charge, no obligation. We will identify exactly where tasks are falling through and outline a structured monthly plan to fix it.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button href="/audit" variant="beige" size="lg" className="w-full sm:w-auto">
              <ClipboardCheck className="w-5 h-5" />
              <span>Get Your Free Audit</span>
            </Button>
            <Button href="/pricing" variant="outline" size="lg" className="text-rockwell-cream border-white/10 hover:bg-white/5 hover:border-white/30 w-full sm:w-auto">
              <span>View Service Retainers</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="text-xs text-rockwell-beige/40 pt-4 font-sans">
            Takes under 2 minutes • Tailored specifically for Zillow agents and Airbnb hosts
          </div>
        </div>
      </section>
    </div>
  );
}
