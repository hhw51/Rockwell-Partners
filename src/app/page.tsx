import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SplitPath from "@/components/SplitPath";
import TrustSection from "@/components/TrustSection";
import Button from "@/components/ui/Button";
import { ArrowRight, Sparkles, ClipboardCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Real Estate & Airbnb Operations Support",
  description:
    "We provide direct lead response, CRM cleanup, guest messaging, and cleaner syncs. We help Zillow agents and Airbnb hosts protect their revenue pipelines.",
};

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-rockwell-alabaster">
      {/* Hero Section */}
      <Hero />

      {/* Trust & Comparison Section */}
      <TrustSection />

      {/* Dual Path Segmentation Section */}
      <SplitPath />

      {/* Asymmetric Bottom CTA Section */}
      <section className="bg-rockwell-slate text-rockwell-alabaster py-20 md:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            
            {/* CTA copy */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/10 text-rockwell-sand">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em]">
                  Complimentary Analysis
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-rockwell-sand tracking-tight leading-tight">
                Secure your conversion pipelines.
              </h2>
              <p className="text-sm text-rockwell-sand-light/70 max-w-2xl font-sans font-light leading-relaxed">
                We perform direct audits of Zillow lead response tracks and short-term rental calendars. Get a clear report displaying where tasks slip through and where your business loses money.
              </p>
            </div>

            {/* Action buttons layout */}
            <div className="lg:col-span-4 flex flex-col gap-4 border-t lg:border-t-0 lg:editorial-border-l border-white/10 pt-8 lg:pt-0 lg:pl-12">
              <Button href="/audit" variant="beige" size="lg" className="w-full justify-between">
                <span>Request Free Audit</span>
                <ClipboardCheck className="w-4 h-4" />
              </Button>
              <Button href="/pricing" variant="outlineLight" size="lg" className="w-full justify-between">
                <span>View Service Retainers</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <div className="text-[0.65rem] text-rockwell-sand/40 text-center font-sans tracking-wide">
                Takes 2 minutes • Direct operations review
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
