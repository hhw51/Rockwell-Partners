"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  RefreshCw,
  Coins,
  AlertTriangle,
  Clock,
  CheckCircle,
  Award,
} from "lucide-react";
import Button from "@/components/ui/Button";

export default function AirbnbSolutions() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 120, damping: 22 },
    },
  };

  const modules = [
    {
      title: "24/7 Guest Message Handling",
      price: "$400 – $1,200 / mo",
      icon: MessageCircle,
      painPoint: "Booking request drops due to response delays during late-night hours.",
      desc: "Search algorithm placements drop when response delays occur. We answer booking requests and in-stay questions under 5 minutes, 24/7. We distribute check-in instructions and follow up after checkouts to secure 5-star ratings.",
      deliverables: [
        "24/7 message monitoring",
        "Sub-5 minute response speeds",
        "Custom pre-arrival & checkout messaging",
        "Automated review tracking sequences",
      ],
      panelBg: "bg-rockwell-forest text-rockwell-alabaster border border-rockwell-forest-dark",
      textRight: true,
    },
    {
      title: "Dynamic Turnover Coordination",
      price: "$300 – $600 / mo per property",
      icon: RefreshCw,
      painPoint: "Cleaning team coordination errors cause checkout delays and missed turnovers.",
      desc: "We align cleaning schedules dynamically. We coordinate cleaner calendars across Airbnb and VRBO feeds, confirm cleaner arrivals, inspect post-cleaning photographic evidence, and manage back-up cleaner dispatches.",
      deliverables: [
        "iCal & channel manager sync setups",
        "Cleaner dispatch scheduling checks",
        "Photographic inspection checklist audits",
        "Emergency backup cleaner coverage",
      ],
      panelBg: "bg-white text-rockwell-slate border border-rockwell-forest/10",
      textRight: false,
    },
    {
      title: "Revenue & Pricing Support Engine",
      price: "$250 – $700 / mo",
      icon: Coins,
      painPoint: "Flat rates causing empty mid-week slots and underpriced high-demand dates.",
      desc: "Static pricing reduces yields. We adjust your rates daily based on local occupancy checks, major events, and seasonal metrics. We optimize parameters inside PriceLabs or Beyond Pricing calendars.",
      deliverables: [
        "Daily dynamic price adjustments",
        "Local event surge pricing updates",
        "Orphan-day fill campaign triggers",
        "Weekly yield & performance summaries",
      ],
      panelBg: "bg-rockwell-sand text-rockwell-slate border border-rockwell-sand-dark/20",
      textRight: true,
    },
    {
      title: "Guest Issue & Maintenance Escalation",
      price: "$200 – $600 / mo",
      icon: AlertTriangle,
      painPoint: "Utility emergency dispatches and check-in lockouts cause host stress.",
      desc: "We manage late-night client emergency phone calls. When lockouts or water leaks occur, we respond, walk the guest through basic checks, and dispatch pre-approved local locksmiths or handymen.",
      deliverables: [
        "24/7 crisis dispatch response",
        "Pre-approved local contractor coordination",
        "AirCover documentation collection",
        "Noise monitor alarms response (Minut)",
      ],
      panelBg: "bg-white text-rockwell-slate border border-rockwell-forest/10",
      textRight: false,
    },
  ];

  return (
    <div className="bg-rockwell-alabaster min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Heading */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-rockwell-forest/5 border border-rockwell-forest/10 mb-4">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-forest">
              Airbnb Operations
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-medium text-rockwell-forest tracking-tight leading-[1.08] mb-6">
            Flawless hospitality. <br />
            <span className="italic">Zero management stress</span>.
          </h1>
          <p className="text-sm md:text-base text-rockwell-charcoal/80 font-sans font-light leading-relaxed">
            Short-term rentals are active operational businesses. Response speeds decide placement ranks, and check-in errors ruin cleanliness scores. We secure your reviews and cleaning schedules.
          </p>
        </div>

        {/* Data Metrics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-b border-rockwell-forest/10 py-8 mb-20 text-rockwell-forest">
          <div className="space-y-1">
            <div className="text-3xl font-display font-bold">&lt; 5 mins</div>
            <div className="text-[0.55rem] uppercase tracking-widest font-bold text-rockwell-charcoal/50">
              Inquiry Response Rate
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-display font-bold">4.9+★</div>
            <div className="text-[0.55rem] uppercase tracking-widest font-bold text-rockwell-charcoal/50">
              Average cleanliness feedback
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-display font-bold">+18%</div>
            <div className="text-[0.55rem] uppercase tracking-widest font-bold text-rockwell-charcoal/50">
              Yield improvement via dynamic pricing
            </div>
          </div>
        </div>

        {/* Asymmetric Alternating Layout */}
        <div className="space-y-28 mb-24">
          <div className="border-b border-rockwell-forest/10 pb-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-rockwell-forest">
              Retainer Modules
            </h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-24"
          >
            {modules.map((mod, index) => {
              const Icon = mod.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                >
                  {/* Visual block column */}
                  <div
                    className={`lg:col-span-5 ${
                      mod.textRight ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className={`${mod.panelBg} p-8 md:p-10 flex flex-col justify-between aspect-[4/3] rounded-none`}>
                      <div className="flex items-center justify-between">
                        <div className="p-3 bg-rockwell-forest/10 rounded-none">
                          <Icon className="w-5 h-5 shrink-0" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider bg-white/10 py-1 px-3">
                          {mod.price}
                        </span>
                      </div>

                      <div className="space-y-2 pt-6">
                        <div className="text-[0.6rem] font-bold uppercase tracking-widest opacity-60">
                          Primary Blockage
                        </div>
                        <p className="text-xs italic font-sans font-light leading-relaxed">
                          "{mod.painPoint}"
                        </p>
                      </div>

                      <div className="border-t border-current/10 pt-4 flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-wider opacity-50">
                        <Award className="w-4 h-4" />
                        <span>System Active</span>
                      </div>
                    </div>
                  </div>

                  {/* Text details column */}
                  <div
                    className={`lg:col-span-7 ${
                      mod.textRight ? "lg:order-2" : "lg:order-1"
                    } space-y-6`}
                  >
                    <h3 className="text-2xl md:text-3xl font-display font-medium text-rockwell-forest">
                      {mod.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-rockwell-charcoal/80 leading-relaxed font-sans font-light">
                      {mod.desc}
                    </p>

                    <div className="space-y-3 pt-2">
                      <h4 className="text-[0.65rem] font-bold uppercase tracking-widest text-rockwell-forest">
                        Core Deliverables
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-rockwell-charcoal/90">
                        {mod.deliverables.map((del, dIdx) => (
                          <li key={dIdx} className="flex items-center gap-2 font-sans font-light">
                            <CheckCircle className="w-4 h-4 text-rockwell-forest shrink-0" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* CTA Area */}
        <div className="bg-rockwell-slate text-rockwell-alabaster p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 rounded-none">
          <div className="max-w-xl space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-medium text-rockwell-sand">
              Verify your check-in triggers.
            </h2>
            <p className="text-xs md:text-sm text-rockwell-sand-light/80 leading-relaxed font-sans font-light">
              Request a free calendar audit. We analyze sync timings, check-in instructions, and review records to show where scheduling problems cost you score rankings.
            </p>
          </div>
          <Button href="/audit" variant="beige" size="lg" className="w-full md:w-auto uppercase tracking-wider shrink-0 text-xs">
            Start Airbnb Audit
          </Button>
        </div>

      </div>
    </div>
  );
}
