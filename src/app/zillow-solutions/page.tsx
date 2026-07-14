"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Database,
  Calendar,
  FileCheck,
  CheckCircle,
  TrendingDown,
  Clock,
} from "lucide-react";
import Button from "@/components/ui/Button";

export default function ZillowSolutions() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 120, damping: 20 },
    },
  };

  const services = [
    {
      title: "Lead Response & Follow-up",
      price: "$300 – $800 / mo",
      icon: MessageSquare,
      gridClass: "md:col-span-8 bg-white text-rockwell-slate p-8 md:p-14 border border-rockwell-forest/10",
      painPoint: "Delayed responses to portal connections kills conversion metrics.",
      desc: "We track your Zillow connections 24/7/365. When a new prospect hits the inbox, we initiate text, phone, and email sequences in under 3 minutes, transferring pre-qualified hot buyers directly to your mobile device.",
      deliverables: [
        "Sub-3 minute response guarantee",
        "Multi-channel drip sequences (SMS/Email)",
        "Lead pre-qualification filtering",
        "Direct live phone transfers",
      ],
    },
    {
      title: "CRM Cleanup & Pipeline Audits",
      price: "$250 – $700 / mo",
      icon: Database,
      gridClass: "md:col-span-4 bg-rockwell-slate text-rockwell-alabaster p-6 md:p-8 border border-white/5",
      painPoint: "Dirty data pipelines hide active, commission-paying opportunities.",
      desc: "We audit your database structures inside Follow Up Boss, KVCore, or LionDesk. We merge duplicates, correct tag rules, and rebuild pipeline stages to optimize sales tracking.",
      deliverables: [
        "Duplicate record consolidation",
        "Staging pipeline re-alignment",
        "Automated routing setup",
        "Pipeline health diagnostics",
      ],
    },
    {
      title: "Appointment Setting System",
      price: "$300 – $900 / mo",
      icon: Calendar,
      gridClass: "md:col-span-4 bg-white text-rockwell-slate p-6 md:p-8 border border-rockwell-forest/10",
      painPoint: "Agents waste hours chasing showing approvals and playing phone tag.",
      desc: "We coordinate with buyers and listing agents directly. We confirm details, run geographic routing, and schedule showing calendars, listing setups, and consultations on your Google Calendar.",
      deliverables: [
        "Direct Google Calendar setups",
        "Automated showing confirmations",
        "Pre-meeting briefing updates",
        "Showing route optimization",
      ],
    },
    {
      title: "Transaction Coordination",
      price: "$300 – $500 / deal",
      icon: FileCheck,
      gridClass: "md:col-span-8 bg-rockwell-sand text-rockwell-slate p-8 md:p-14 border border-rockwell-sand-dark/20",
      painPoint: "Under-contract compliance documents and title files delay closings.",
      desc: "We coordinate the timeline between escrow, title companies, mortgage brokers, and cooperating agents. We review contracts, track disclosure timelines, obtain required signatures, and compile files for brokerage compliance checks.",
      deliverables: [
        "Milestone tracking for closing dates",
        "Escrow & title coordination",
        "Signature collections (DocuSign)",
        "Compliance file uploads (Skyslope/Dotloop)",
      ],
    },
  ];

  return (
    <div className="bg-rockwell-alabaster min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Heading */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-rockwell-forest/5 border border-rockwell-forest/10 mb-4">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-forest">
              Zillow Operations
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-medium text-rockwell-forest tracking-tight leading-[1.08] mb-6">
            Operational leverage for <br />
            <span className="italic">active real estate agents</span>.
          </h1>
          <p className="text-sm md:text-base text-rockwell-charcoal/80 font-sans font-light leading-relaxed">
            Real estate commissions are lost to follow-up speed gaps. We handle your incoming connection responses, organize your pipelines, and coordinate compliance files.
          </p>
        </div>

        {/* Dynamic Pain Points Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 md:mb-24 border-t border-b border-rockwell-forest/10 py-8">
          {[
            {
              title: "Connection Lag",
              desc: "Lead close rates decline by 80% if response delay exceeds 5 minutes. We resolve this by contacting incoming portal leads immediately.",
            },
            {
              title: "Database Decay",
              desc: "Unorganized CRM software leads to forgotten follow-ups. We stage, tag, and clean databases daily.",
            },
            {
              title: "Compliance Risk",
              desc: "Under-contract paperwork gets lost in text threads. We track dates and signatures contract-to-close.",
            },
          ].map((item, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-rockwell-forest">
                {item.title}
              </h3>
              <p className="text-xs text-rockwell-charcoal/70 leading-relaxed font-sans font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Sophisticated Bento Grid */}
        <div className="space-y-6 mb-16 md:mb-24">
          <div className="flex justify-between items-end border-b border-rockwell-forest/10 pb-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-rockwell-forest">
              Retainer Modules
            </h2>
            <span className="text-xs text-rockwell-charcoal/50">4 Asymmetric Segments</span>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -3, boxShadow: "0 12px 30px -15px rgba(44,54,43,0.15)" }}
                  className={`flex flex-col justify-between rounded-none transition-all duration-300 ${service.gridClass}`}
                >
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="p-3 bg-rockwell-forest/5 rounded-none text-rockwell-forest shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <div className="text-[0.6rem] uppercase tracking-wider font-bold opacity-60">
                          Retainer pricing
                        </div>
                        <div className="text-lg font-display font-bold mt-0.5">
                          {service.price}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-display font-medium">
                        {service.title}
                      </h3>
                      <div className="text-[0.65rem] uppercase tracking-wider text-amber-800 font-semibold bg-amber-500/5 py-1 px-2 border border-amber-800/10 inline-block">
                        Problem: {service.painPoint}
                      </div>
                      <p className="text-xs leading-relaxed font-sans font-light opacity-90">
                        {service.desc}
                      </p>
                    </div>

                    {/* Deliverables */}
                    <div className="space-y-2 pt-4 border-t border-rockwell-forest/10">
                      <div className="text-[0.65rem] uppercase tracking-widest font-bold text-rockwell-forest">
                        Core Deliverables
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs opacity-90 font-sans">
                        {service.deliverables.map((del, dIdx) => (
                          <li key={dIdx} className="flex items-center gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-rockwell-forest shrink-0" />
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
        <div className="bg-rockwell-forest text-rockwell-alabaster p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 rounded-none">
          <div className="max-w-xl space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-medium text-rockwell-sand">
              Determine your current leakage rate.
            </h2>
            <p className="text-xs md:text-sm text-rockwell-sand-light/80 leading-relaxed font-sans font-light">
              We perform a direct pipeline audit. Our team scans lead speed tracking, duplicate logs, and tagging errors to show exact commissions lost.
            </p>
          </div>
          <Button href="/audit" variant="beige" size="lg" className="w-full md:w-auto uppercase tracking-wider shrink-0 text-xs">
            Start Zillow Audit
          </Button>
        </div>

      </div>
    </div>
  );
}
