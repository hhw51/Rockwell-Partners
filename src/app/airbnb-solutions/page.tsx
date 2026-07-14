"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  RefreshCw,
  Coins,
  AlertTriangle,
  Clock,
  Sparkles,
  Award,
  CheckCircle,
} from "lucide-react";
import Button from "@/components/ui/Button";

export default function AirbnbSolutions() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 22 },
    },
  };

  const modules = [
    {
      title: "Guest Message Handling",
      price: "$400 – $1,200 / mo",
      icon: MessageCircle,
      painPoint: "Hosts missing booking requests or delayed responses during late-night hours.",
      desc: "We respond to guest inquiries, booking requests, and pre-arrival messages within 5 minutes, 24/7. We send customized check-in instructions, check on guest satisfaction mid-stay, and follow up to secure 5-star reviews.",
      deliverables: [
        "24/7/365 inquiry response monitoring",
        "Sub-5 minute average response speed",
        "Pre-arrival & checkout messaging flows",
        "Review request sequences & feedback management",
      ],
    },
    {
      title: "Turnover Coordination",
      price: "$300 – $600 / mo",
      icon: RefreshCw,
      painPoint: "Cleaning team confusion, missing checkout timing, or uncleaned check-in errors.",
      desc: "We coordinate with your cleaners dynamically. We monitor calendars across platforms (Airbnb, VRBO, Direct), auto-schedule cleanings, verify post-cleaning inspection photos, and dispatch back-ups if a cleaner fails to show.",
      deliverables: [
        "Multi-platform calendar sync (iCal/Channel Manager)",
        "Automated cleaner dispatching & scheduling",
        "Photographic quality check audits",
        "Back-up cleaner emergency protocols",
      ],
    },
    {
      title: "Revenue & Pricing Support",
      price: "$250 – $700 / mo",
      icon: Coins,
      painPoint: "Static pricing resulting in underpriced weekends or empty mid-week dates.",
      desc: "We run dynamic revenue management. We monitor local occupancy rates, competitor calendars, and local events to adjust your nightly pricing daily. We optimize parameters inside Wheelhouse, PriceLabs, or Beyond Pricing.",
      deliverables: [
        "Daily price adjustments & market parity auditing",
        "Event and seasonal surge pricing adjustments",
        "Orphan-day fill campaigns",
        "Weekly performance & revenue reports",
      ],
    },
    {
      title: "Guest Issue Escalation",
      price: "$200 – $600 / mo",
      icon: AlertTriangle,
      painPoint: "Late-night emergencies, toilet leaks, lockouts, or noise complaints causing stress.",
      desc: "We act as your local dispatcher. When a guest encounters a lockout or utility emergency, we handle the first response, walk them through simple troubleshooting, and dispatch local pre-approved plumbers, locksmiths, or handymen.",
      deliverables: [
        "First-line emergency call handling",
        "Local vendor list management & dispatching",
        "Airbnb AirCover claim evidence collection",
        "Noise monitoring alerts response (Minut/NoiseAware)",
      ],
    },
  ];

  return (
    <div className="bg-rockwell-cream min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Heading */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rockwell-green/5 border border-rockwell-green/10 mb-4">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-green">
              Airbnb Operations Page
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-medium text-rockwell-charcoal tracking-tight leading-[1.1] mb-6">
            Flawless hospitality. <span className="text-rockwell-green italic">Zero operations headache</span>.
          </h1>
          <p className="text-lg text-rockwell-charcoal/70 font-sans font-light leading-relaxed">
            Short-term rental management is a 24/7 job. Delayed responses cost you bookings, and poor cleaning coordination ruins your reviews. We step in as your operational command center to keep check-ins smooth and reviews at a solid 5.0★.
          </p>
        </div>

        {/* Highlight Stats Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-rockwell-beige/30 py-8 mb-20">
          <div className="text-center md:text-left space-y-1">
            <div className="text-3xl font-display font-bold text-rockwell-green">&lt; 5 mins</div>
            <div className="text-[0.65rem] uppercase tracking-wider font-semibold text-rockwell-charcoal/60">
              Avg. Guest Response Time
            </div>
          </div>
          <div className="text-center md:text-left space-y-1">
            <div className="text-3xl font-display font-bold text-rockwell-green">4.92★</div>
            <div className="text-[0.65rem] uppercase tracking-wider font-semibold text-rockwell-charcoal/60">
              Mean Cleanliness & Communication Score
            </div>
          </div>
          <div className="text-center md:text-left space-y-1">
            <div className="text-3xl font-display font-bold text-rockwell-green">+18%</div>
            <div className="text-[0.65rem] uppercase tracking-wider font-semibold text-rockwell-charcoal/60">
              Average Revenue Growth (Pricing Optim.)
            </div>
          </div>
        </div>

        {/* Asymmetric Alternating Layout */}
        <div className="space-y-24 mb-24">
          <div className="border-b border-rockwell-beige/25 pb-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-rockwell-green">
              Operations Portfolio
            </h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-20"
          >
            {modules.map((mod, index) => {
              const Icon = mod.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center`}
                >
                  {/* Visual Representation (Asymmetric columns) */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    } relative`}
                  >
                    <div className="bg-rockwell-cream-dark/40 border border-rockwell-beige/30 p-8 rounded-sm aspect-[4/3] flex flex-col justify-between shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="p-3 bg-rockwell-green text-rockwell-cream rounded-sm">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="text-xs font-bold uppercase tracking-wider text-rockwell-green bg-rockwell-green/5 py-1 px-2.5 rounded-sm">
                          {mod.price}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-[0.65rem] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" /> Pain Point Addressed
                        </div>
                        <p className="text-xs text-rockwell-charcoal/80 italic font-sans font-light">
                          "{mod.painPoint}"
                        </p>
                      </div>

                      <div className="border-t border-rockwell-beige/20 pt-4 flex items-center gap-2 text-xs font-semibold text-rockwell-charcoal/50">
                        <Award className="w-4 h-4 text-rockwell-green" />
                        <span>ROCKWELL GUARANTEE COMPLIANCE</span>
                      </div>
                    </div>
                  </div>

                  {/* Description Details (Asymmetric columns) */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    } space-y-6`}
                  >
                    <h3 className="text-2xl md:text-3xl font-display font-medium text-rockwell-charcoal">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-rockwell-charcoal/70 leading-relaxed font-sans">
                      {mod.desc}
                    </p>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-rockwell-green">
                        Key Deliverables
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-rockwell-charcoal/85">
                        {mod.deliverables.map((del, dIdx) => (
                          <li key={dIdx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-rockwell-green shrink-0" />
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
        <div className="bg-rockwell-charcoal text-rockwell-cream p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 rounded-sm">
          <div className="max-w-xl space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-medium text-rockwell-beige">
              Struggling with check-in issues or cleaner scheduling?
            </h2>
            <p className="text-xs md:text-sm text-rockwell-beige/70 leading-relaxed font-light">
              Request a free Operations & Turnover Audit. We will analyze your sync setup, message templates, guest reviews, and pricing settings, identifying areas where you are losing stars or booking margin.
            </p>
          </div>
          <Button href="/audit" variant="beige" size="lg" className="w-full md:w-auto uppercase tracking-wider shrink-0 text-xs text-rockwell-charcoal hover:bg-rockwell-beige-light">
            Request Airbnb Operations Audit
          </Button>
        </div>

      </div>
    </div>
  );
}
