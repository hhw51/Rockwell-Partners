"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Database,
  Calendar,
  FileSpreadsheet,
  Clock,
  CheckCircle,
  TrendingUp,
  FileCheck,
} from "lucide-react";
import Button from "@/components/ui/Button";

export default function ZillowSolutions() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  const services = [
    {
      title: "Lead Response & Follow-up",
      price: "$300 – $800 / mo",
      icon: MessageSquare,
      gridSpan: "md:col-span-2",
      painPoint: "High lead cost but slow response times leads to wasted ad spend.",
      description:
        "We monitor your incoming inquiries 24/7. When a Zillow connection or portal lead arrives, we text, email, or call within 3 minutes to nurture them, filter out unqualified tire-kickers, and live-transfer hot leads.",
      deliverables: [
        "Sub-3 minute response guarantee",
        "Multi-channel outreach sequences",
        "Lead pre-qualification based on your criteria",
        "Live phone transfers for hot prospects",
      ],
      bg: "bg-white",
    },
    {
      title: "CRM Cleanup",
      price: "$250 – $700 / mo",
      icon: Database,
      gridSpan: "md:col-span-1",
      painPoint: "Dirty pipelines and forgotten contacts in active databases.",
      description:
        "We audit your entire CRM database (Follow Up Boss, LionDesk, KVCore). We merge duplicates, correct tag categorizations, log pending tasks, and organize pipelines so your active prospects are easy to manage.",
      deliverables: [
        "Duplicate identification & merging",
        "Pipeline staging alignment",
        "Automated tagging & routing setup",
        "System health auditing reports",
      ],
      bg: "bg-white",
    },
    {
      title: "Appointment Setting",
      price: "$300 – $900 / mo",
      icon: Calendar,
      gridSpan: "md:col-span-1",
      painPoint: "Agents spending hours playing phone tag to book listing or buyer appointments.",
      description:
        "We follow up with your qualified leads to book buyer consultations, listing presentations, or home showings directly on your Google Calendar, complete with calendar invites and confirmation notifications.",
      deliverables: [
        "Direct Google Calendar booking",
        "Automated email/SMS confirmations",
        "Pre-meeting briefing sheets",
        "Showings routing maps and calendar logic",
      ],
      bg: "bg-white",
    },
    {
      title: "Transaction Coordination",
      price: "$300 – $500 / deal",
      icon: FileCheck,
      gridSpan: "md:col-span-2",
      painPoint: "Under-contract paperwork and title/lender deadlines delaying closings.",
      description:
        "We manage the transaction from contract-to-close. We coordinate title companies, mortgage lenders, and cooperating agents, manage disclosures, collect signatures via DocuSign, and ensure compliance files are 100% complete.",
      deliverables: [
        "Contract timeline milestone tracking",
        "Document collection and review",
        "DocuSign signature tracking",
        "Compliance file assembly (Skyslope, Dotloop)",
      ],
      bg: "bg-white",
    },
  ];

  return (
    <div className="bg-rockwell-cream min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Heading */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rockwell-green/5 border border-rockwell-green/10 mb-4">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-green">
              Zillow Operations Page
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-medium text-rockwell-charcoal tracking-tight leading-[1.1] mb-6">
            Operational leverage built for <span className="text-rockwell-green italic">active agents</span>.
          </h1>
          <p className="text-lg text-rockwell-charcoal/70 font-sans font-light leading-relaxed">
            Real estate agents lose thousands of dollars each month not because of poor sales skills, but due to administrative leaks. We manage the pipeline, clear out the inbox, book appointments, and handle your contract paperwork.
          </p>
        </div>

        {/* Pain points section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 md:mb-24">
          {[
            {
              title: "Slow Lead Follow-up",
              desc: "Agents are busy showing homes or in listings. When lead response takes hours instead of minutes, close rates plummet.",
              metric: "Sub-3m Lead Responding",
            },
            {
              title: "Messy CRM Pipelines",
              desc: "Leads sit in the wrong stage, duplicate records pile up, and database contacts are left without nurture sequences.",
              metric: "Database Clean & Configured",
            },
            {
              title: "Lost Deal deadliness",
              desc: "Compliance checks, title files, and lender documents get buried in email threads, threatening contract dates.",
              metric: "Contract-to-Close Secured",
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-rockwell-cream-dark/20 border border-rockwell-beige/25 p-6 rounded-sm space-y-3">
              <div className="text-xs uppercase tracking-widest font-bold text-rockwell-green">
                {item.metric}
              </div>
              <h3 className="text-lg font-display font-medium text-rockwell-charcoal">
                {item.title}
              </h3>
              <p className="text-xs text-rockwell-charcoal/70 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Sophisticated Bento Grid */}
        <div className="space-y-6 mb-16 md:mb-24">
          <div className="flex justify-between items-end border-b border-rockwell-beige/20 pb-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-rockwell-green">
              Services Portfolio
            </h2>
            <span className="text-xs text-rockwell-charcoal/50">4 Premium Support Modules</span>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(42,62,52,0.12)" }}
                  className={`border border-rockwell-beige/35 p-6 md:p-8 flex flex-col justify-between rounded-sm transition-all duration-300 ${service.gridSpan} ${service.bg}`}
                >
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="p-3 rounded-sm bg-rockwell-green/5 text-rockwell-green">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <div className="text-[0.65rem] text-rockwell-charcoal/40 uppercase tracking-wider font-semibold">
                          Retainer pricing
                        </div>
                        <div className="text-lg font-display font-bold text-rockwell-green mt-0.5">
                          {service.price}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-display font-medium text-rockwell-charcoal">
                        {service.title}
                      </h3>
                      <div className="text-[0.7rem] uppercase tracking-wider text-amber-800 font-semibold bg-amber-500/5 py-1 px-2.5 rounded-sm inline-block">
                        Pain: {service.painPoint}
                      </div>
                      <p className="text-xs text-rockwell-charcoal/70 leading-relaxed font-sans">
                        {service.description}
                      </p>
                    </div>

                    {/* Deliverables */}
                    <div className="space-y-2 pt-2 border-t border-rockwell-beige/10">
                      <div className="text-[0.65rem] uppercase tracking-widest font-bold text-rockwell-green">
                        What's Included
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-rockwell-charcoal/80">
                        {service.deliverables.map((del, dIdx) => (
                          <li key={dIdx} className="flex items-center gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-rockwell-green shrink-0" />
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
        <div className="bg-rockwell-green text-rockwell-cream p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 rounded-sm">
          <div className="max-w-xl space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-medium">
              Want to see exactly where your database is leaking leads?
            </h2>
            <p className="text-xs md:text-sm text-rockwell-beige-light/80 leading-relaxed font-light">
              We perform a full CRM and Response Audit, mapping out response times, duplicate rates, and missed contact opportunities. We will provide a simple report detailing what commission is slipping away.
            </p>
          </div>
          <Button href="/audit" variant="beige" size="lg" className="w-full md:w-auto uppercase tracking-wider shrink-0 text-xs">
            Book Zillow Operations Audit
          </Button>
        </div>

      </div>
    </div>
  );
}
