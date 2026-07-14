"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, HelpCircle, ArrowRight, Star } from "lucide-react";
import Button from "@/components/ui/Button";

type ServiceTier = {
  name: string;
  priceRange: string;
  description: string;
  features: string[];
  recommended: boolean;
  ctaText: string;
};

export default function Pricing() {
  const [platform, setPlatform] = useState<"zillow" | "airbnb">("zillow");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const zillowTiers: ServiceTier[] = [
    {
      name: "Starter",
      priceRange: "$499 – $699 / mo",
      description: "Essential pipeline coverage for solo agents seeking order and consistency.",
      features: [
        "Lead follow-up within 15 minutes",
        "Initial CRM setup & database cleanup",
        "Calendar synchronization & management",
        "Property listing updates & price edits",
        "Basic client check-in messages",
      ],
      recommended: false,
      ctaText: "Start with Starter",
    },
    {
      name: "Growth",
      priceRange: "$899 – $1,299 / mo",
      description: "Active operational support for growing agents and small real estate teams.",
      features: [
        "Immediate lead response (sub-3 minutes)",
        "Complete CRM cleanup & pipeline organization",
        "Appointment setting (listings & showings)",
        "Database reactivation outreach campaigns",
        "Transaction support coordination",
        "Weekly pipeline health reporting",
      ],
      recommended: true,
      ctaText: "Choose Growth",
    },
    {
      name: "Premium",
      priceRange: "$1,599 – $2,499 / mo",
      description: "Dedicated executive-level operations coordination for high-volume teams.",
      features: [
        "Full lead management & follow-up routing",
        "Comprehensive listing management & upload",
        "Priority VIP lead follow-up queues",
        "Full transaction coordination (under-contract)",
        "Monthly performance audits & strategy reviews",
        "Dedicated virtual operations coordinator",
      ],
      recommended: false,
      ctaText: "Go Premium",
    },
  ];

  const airbnbTiers: ServiceTier[] = [
    {
      name: "Starter",
      priceRange: "$399 – $599 / mo",
      description: "Basic guest and scheduling support for hosts with 1-2 listings.",
      features: [
        "Guest messaging & booking confirmations",
        "Calendar updates & reservation support",
        "Automated review requests & tracking",
        "Basic turnover cleaners scheduling",
        "Check-in instruction delivery",
      ],
      recommended: false,
      ctaText: "Start with Starter",
    },
    {
      name: "Growth",
      priceRange: "$799 – $1,199 / mo",
      description: "Active hospitality operations management for serious multi-listing hosts.",
      features: [
        "24/7 Guest message responses (sub-5 mins)",
        "Full turnover scheduling & cleaner tracking",
        "Post-cleaning photographic inspections check",
        "Revenue management & dynamic pricing support",
        "Guest issue handling & vendor dispatching",
        "Weekly operations and review tracking",
      ],
      recommended: true,
      ctaText: "Choose Growth",
    },
    {
      name: "Premium",
      priceRange: "$1,399 – $2,199 / mo",
      description: "Complete hands-off operations management for scaled hosts & managers.",
      features: [
        "Full guest communication & VIP responses",
        "Complete revenue optimization & platform management",
        "Review disputes & guest damage claims tracking",
        "Turnover quality control & site auditing",
        "Monthly operational reviews & yield reporting",
        "Direct emergency maintenance coordination",
      ],
      recommended: false,
      ctaText: "Go Premium",
    },
  ];

  const faqs = [
    {
      q: "How do you calculate where my pricing falls in the monthly range?",
      a: "Our monthly retainers are tiered and tailored based on your volume. For Zillow agents, this is based on your active lead volume and CRM size. For Airbnb hosts, it depends on the number of properties and average occupancy rates. We set a clear, fixed price in our proposal before work begins.",
    },
    {
      q: "Are software costs included in the monthly pricing?",
      a: "No. You are responsible for your own CRM subscription (e.g. Follow Up Boss), channel managers, or pricing software (e.g. PriceLabs). We charge strictly for our operational expertise and human support. However, we keep actual software expenses minimal.",
    },
    {
      q: "Do I have to sign a long-term contract?",
      a: "No. All our retainers operate on a month-to-month agreement. You can upgrade, downgrade, or cancel at any time with a 30-day notice. We also offer a low-risk first-month pilot period so you can test our services first.",
    },
    {
      q: "How does the sub-3-minute lead response guarantee work?",
      a: "We integrate with your lead sources (Zillow, local MLS sites, Google Ads) to receive instant notifications. Our operations specialists monitor these feeds 24/7. The moment a lead is received, we text or call them. If we miss the response target, we credit your account.",
    },
  ];

  const activeTiers = platform === "zillow" ? zillowTiers : airbnbTiers;

  return (
    <div className="bg-rockwell-cream min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h1 className="text-4xl md:text-5xl font-display font-medium text-rockwell-charcoal tracking-tight leading-[1.15]">
            Transparent, Predictable{" "}
            <span className="text-rockwell-green italic">Retainer Pricing</span>
          </h1>
          <p className="text-sm md:text-base text-rockwell-charcoal/70 font-sans font-light max-w-2xl mx-auto">
            Choose your platform and choose a plan matching your scale. We offer fixed pricing within standard brackets so you can accurately forecast your operational overhead.
          </p>

          {/* Interactive Toggle Switch */}
          <div className="inline-flex p-1 bg-rockwell-cream-dark/60 rounded-full border border-rockwell-beige/30 mt-6 shadow-sm">
            <button
              onClick={() => setPlatform("zillow")}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                platform === "zillow"
                  ? "bg-rockwell-green text-rockwell-cream shadow-sm"
                  : "text-rockwell-charcoal/65 hover:text-rockwell-green"
              }`}
            >
              Zillow Solutions
            </button>
            <button
              onClick={() => setPlatform("airbnb")}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                platform === "airbnb"
                  ? "bg-rockwell-green text-rockwell-cream shadow-sm"
                  : "text-rockwell-charcoal/65 hover:text-rockwell-green"
              }`}
            >
              Airbnb Solutions
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
          <AnimatePresence mode="wait">
            {activeTiers.map((tier, index) => (
              <motion.div
                key={`${platform}-${tier.name}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`flex flex-col justify-between p-8 rounded-sm border transition-all duration-300 relative ${
                  tier.recommended
                    ? "bg-white border-rockwell-green shadow-xl lg:scale-105 z-10"
                    : "bg-white/80 border-rockwell-beige/25 shadow-sm"
                }`}
              >
                {tier.recommended && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-rockwell-green text-rockwell-cream text-[0.6rem] font-bold uppercase tracking-[0.2em] py-1.5 px-4 rounded-full flex items-center gap-1 shadow-md">
                    <Star className="w-3 h-3 fill-rockwell-beige text-rockwell-beige" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-rockwell-green">
                      {tier.name}
                    </h3>
                    <div className="text-2xl md:text-3xl font-display font-bold text-rockwell-charcoal mt-3.5">
                      {tier.priceRange}
                    </div>
                    <p className="text-xs text-rockwell-charcoal/60 mt-3 leading-relaxed font-sans font-light">
                      {tier.description}
                    </p>
                  </div>

                  <div className="h-px bg-rockwell-beige/20" />

                  <div className="space-y-3.5">
                    <div className="text-[0.65rem] font-bold uppercase tracking-widest text-rockwell-green">
                      Features & Scope
                    </div>
                    <ul className="space-y-3">
                      {tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs text-rockwell-charcoal/80">
                          <Check className="w-4 h-4 text-rockwell-green shrink-0 mt-0.5" />
                          <span className="leading-relaxed font-sans">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <Button
                    href="/audit"
                    variant={tier.recommended ? "primary" : "outline"}
                    className="w-full text-xs uppercase tracking-wider justify-between"
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto border-t border-rockwell-beige/30 pt-16">
          <h2 className="text-2xl font-display font-medium text-rockwell-charcoal text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-rockwell-beige/20 rounded-sm overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-display text-sm font-medium text-rockwell-charcoal pr-4">
                      {faq.q}
                    </span>
                    <HelpCircle
                      className={`w-4 h-4 text-rockwell-green shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-xs text-rockwell-charcoal/70 leading-relaxed font-sans border-t border-rockwell-beige/10 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
