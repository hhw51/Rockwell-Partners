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
      description: "Pipeline protection for agents seeking routine operational consistency.",
      features: [
        "Lead follow-up within 15 minutes",
        "Initial CRM setup & database cleanup",
        "Calendar synchronization & details log",
        "Property listing updates & pricing updates",
        "Basic client check-in message flows",
      ],
      recommended: false,
      ctaText: "Start Starter",
    },
    {
      name: "Growth",
      priceRange: "$899 – $1,299 / mo",
      description: "Direct active support for growing agents and small sales teams.",
      features: [
        "Lead response under 3 minutes (24/7)",
        "Complete CRM cleanup & pipeline audits",
        "Direct appointment setting (listings & showings)",
        "Database reactivation re-engagement campaigns",
        "Under-contract coordination support",
        "Weekly pipeline metric reporting",
      ],
      recommended: true,
      ctaText: "Start Growth",
    },
    {
      name: "Premium",
      priceRange: "$1,599 – $2,499 / mo",
      description: "Dedicated coordination support for high-volume real estate teams.",
      features: [
        "Full lead pipeline management & routing",
        "Complete listing coordination & upload",
        "Priority VIP lead follow-up queues",
        "Full transaction coordination contract-to-close",
        "Monthly yield audits & performance reviews",
        "Dedicated virtual operations coordinator",
      ],
      recommended: false,
      ctaText: "Start Premium",
    },
  ];

  const airbnbTiers: ServiceTier[] = [
    {
      name: "Starter",
      priceRange: "$399 – $599 / mo",
      description: "Basic guest messaging and cleaner coordination for 1-2 properties.",
      features: [
        "Guest message replies & booking accepts",
        "Calendar updates & reservation support",
        "Automated review requests & tracking",
        "Basic turnover cleaners scheduling",
        "Check-in directions dispatching",
      ],
      recommended: false,
      ctaText: "Start Starter",
    },
    {
      name: "Growth",
      priceRange: "$799 – $1,199 / mo",
      description: "Active guest response and turnover coordination for scaling hosts.",
      features: [
        "24/7 guest answers under 5 minutes",
        "Full turnover scheduling & cleaner tracking",
        "Post-cleaning photo inspections check",
        "Revenue management & dynamic pricing sync",
        "Guest emergency handling & vendor dispatch",
        "Weekly operations and rating checks",
      ],
      recommended: true,
      ctaText: "Start Growth",
    },
    {
      name: "Premium",
      priceRange: "$1,399 – $2,199 / mo",
      description: "Hands-off operations management for scaled hosts and property managers.",
      features: [
        "Full guest messaging & VIP support",
        "Platform yield optimization & listing builds",
        "Review disputes & damage documentation (AirCover)",
        "Turnover quality control inspections",
        "Monthly yield summaries & operations checks",
        "Immediate emergency maintenance dispatches",
      ],
      recommended: false,
      ctaText: "Start Premium",
    },
  ];

  const faqs = [
    {
      q: "How is the pricing calculated within the monthly ranges?",
      a: "Retainer fees are set based on active lead volumes (Zillow) or property count and occupancy (Airbnb). We establish a fixed monthly fee in the proposal prior to starting operations.",
    },
    {
      q: "Are software subscriptions included in the fees?",
      a: "No. You pay directly for your CRM (Follow Up Boss) or PMS/pricing software (PriceLabs). We charge for human operations management.",
    },
    {
      q: "Can I cancel or change plans at any time?",
      a: "Yes. All support contracts run month-to-month. You can scale support up or down with a 30-day notice. We offer a low-risk pilot month.",
    },
    {
      q: "How does the sub-3-minute response speed work?",
      a: "We connect directly to your lead routes (Zillow, MLS, website) via APIs. Our team monitors notifications 24/7/365 to text, email, or call leads immediately.",
    },
  ];

  const activeTiers = platform === "zillow" ? zillowTiers : airbnbTiers;

  return (
    <div className="bg-rockwell-alabaster min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-rockwell-forest/5 border border-rockwell-forest/10 mb-4">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-forest">
              Pricing Matrices
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-medium text-rockwell-forest tracking-tight leading-[1.08] mb-6">
            Fixed retainer <br />
            <span className="italic">pricing brackets</span>.
          </h1>
          <p className="text-sm md:text-base text-rockwell-charcoal/80 font-sans font-light leading-relaxed">
            Select your operations track and choose a plan. Fixed ranges keep your administrative overhead metrics predictable.
          </p>

          {/* Interactive Toggle Switch */}
          <div className="inline-flex p-1 bg-rockwell-sand-light rounded-none border border-rockwell-sand/30 mt-8 shadow-sm">
            <button
              onClick={() => setPlatform("zillow")}
              className={`px-6 py-2.5 rounded-none text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                platform === "zillow"
                  ? "bg-rockwell-forest text-rockwell-alabaster"
                  : "text-rockwell-forest/70 hover:text-rockwell-forest"
              }`}
            >
              Zillow Operations
            </button>
            <button
              onClick={() => setPlatform("airbnb")}
              className={`px-6 py-2.5 rounded-none text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                platform === "airbnb"
                  ? "bg-rockwell-forest text-rockwell-alabaster"
                  : "text-rockwell-forest/70 hover:text-rockwell-forest"
              }`}
            >
              Airbnb Operations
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
                transition={{ duration: 0.25, delay: index * 0.05 }}
                className={`flex flex-col justify-between p-8 rounded-none border transition-all duration-300 relative ${
                  tier.recommended
                    ? "bg-white border-rockwell-forest shadow-xl lg:scale-105 z-10"
                    : "bg-white border-rockwell-forest/10 shadow-sm opacity-90"
                }`}
              >
                {tier.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rockwell-forest text-rockwell-sand text-[0.6rem] font-bold uppercase tracking-[0.2em] py-1 px-4 rounded-none flex items-center gap-1 shadow-md">
                    <Star className="w-3 h-3 fill-rockwell-sand text-rockwell-sand" />
                    <span>Recommended Support</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-rockwell-forest">
                      {tier.name}
                    </h3>
                    <div className="text-2xl md:text-3.5xl font-display font-bold text-rockwell-forest mt-3.5">
                      {tier.priceRange}
                    </div>
                    <p className="text-xs text-rockwell-charcoal/70 mt-3 leading-relaxed font-sans font-light">
                      {tier.description}
                    </p>
                  </div>

                  <div className="h-px bg-rockwell-forest/10" />

                  <div className="space-y-3.5">
                    <div className="text-[0.65rem] font-bold uppercase tracking-widest text-rockwell-forest">
                      Deliverables Included
                    </div>
                    <ul className="space-y-3">
                      {tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs text-rockwell-charcoal/90">
                          <Check className="w-4 h-4 text-rockwell-forest shrink-0 mt-0.5" />
                          <span className="leading-relaxed font-sans font-light">{feature}</span>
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
        <div className="max-w-3xl mx-auto border-t border-rockwell-forest/10 pt-16">
          <h2 className="text-2xl font-display font-medium text-rockwell-forest text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-rockwell-forest/10 rounded-none overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-display text-sm font-semibold text-rockwell-forest pr-4">
                      {faq.q}
                    </span>
                    <HelpCircle
                      className={`w-4 h-4 text-rockwell-forest shrink-0 transition-transform duration-300 ${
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
                        transition={{ duration: 0.2, type: "spring" as const, stiffness: 200, damping: 25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-xs text-rockwell-charcoal/70 leading-relaxed font-sans border-t border-rockwell-forest/5 pt-3 font-light">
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
