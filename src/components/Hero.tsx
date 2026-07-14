"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "./ui/Button";
import { CheckCircle2, ShieldAlert } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-rockwell-cream py-16 md:py-28 border-b border-rockwell-beige/10">
      {/* Decorative subtle texture/grid background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#2A3E34_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rockwell-green/5 border border-rockwell-green/10 self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-rockwell-green animate-pulse" />
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-rockwell-green">
                Operations & Support Agency
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-rockwell-charcoal tracking-tight leading-[1.1]"
            >
              Systemized Operations for{" "}
              <span className="text-rockwell-green italic">High-Volume</span> Agents & Hosts
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-rockwell-charcoal/80 font-sans leading-relaxed font-light"
            >
              We help Zillow agents and Airbnb hosts save time, stay organized, and avoid lost revenue by handling the follow-up, coordination, and operational tasks that slow them down.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <Button href="/audit" variant="primary" size="lg" withArrow>
                Request a Free Operations Audit
              </Button>
              <Button href="/pricing" variant="outline" size="lg">
                View Service Retainers
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4 border-t border-rockwell-beige/30 pt-6 mt-2"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rockwell-green shrink-0" />
                <span className="text-xs text-rockwell-charcoal/70 uppercase tracking-wider font-semibold">
                  Zero Lead Leakage
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rockwell-green shrink-0" />
                <span className="text-xs text-rockwell-charcoal/70 uppercase tracking-wider font-semibold">
                  Smooth Turnovers
                </span>
              </div>
            </motion.div>
          </div>

          {/* Premium Visual Mockup (Right Column) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative aspect-square w-full max-w-[450px] mx-auto bg-gradient-to-tr from-rockwell-green to-rockwell-green-light rounded-sm p-6 shadow-2xl flex flex-col justify-between text-rockwell-cream overflow-hidden"
            >
              {/* Abstract decorative elements */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
              <div className="absolute -bottom-16 -left-16 w-60 h-60 bg-rockwell-beige/10 rounded-full blur-3xl" />

              {/* CRM mockup header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                </div>
                <span className="text-[0.65rem] tracking-[0.15em] uppercase text-rockwell-beige opacity-80">
                  Operations Control Center
                </span>
              </div>

              {/* Status metrics grid */}
              <div className="grid grid-cols-2 gap-4 my-auto">
                <div className="bg-white/5 backdrop-blur-sm p-4 border border-white/10 rounded-sm">
                  <div className="text-xs text-rockwell-beige uppercase tracking-wider font-medium opacity-80">
                    Lead Response Time
                  </div>
                  <div className="text-2xl font-semibold mt-1 font-display">
                    &lt; 3 mins
                  </div>
                  <div className="text-[0.65rem] text-emerald-400 mt-1">
                    &darr; 85% vs Industry Avg
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm p-4 border border-white/10 rounded-sm">
                  <div className="text-xs text-rockwell-beige uppercase tracking-wider font-medium opacity-80">
                    Turnover Accuracy
                  </div>
                  <div className="text-2xl font-semibold mt-1 font-display">
                    100%
                  </div>
                  <div className="text-[0.65rem] text-emerald-400 mt-1">
                    0 Missed Check-ins
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm p-4 border border-white/10 rounded-sm">
                  <div className="text-xs text-rockwell-beige uppercase tracking-wider font-medium opacity-80">
                    CRM Audit Status
                  </div>
                  <div className="text-sm font-semibold mt-1.5 flex items-center gap-1.5 text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" /> Healthy
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm p-4 border border-white/10 rounded-sm">
                  <div className="text-xs text-rockwell-beige uppercase tracking-wider font-medium opacity-80">
                    Leakage Risk
                  </div>
                  <div className="text-sm font-semibold mt-1.5 flex items-center gap-1.5 text-amber-300">
                    <ShieldAlert className="w-4 h-4" /> Secured
                  </div>
                </div>
              </div>

              {/* CRM footer status */}
              <div className="border-t border-white/10 pt-4 flex justify-between items-center text-[0.65rem] opacity-75">
                <span>ACTIVE PIPELINES: 8</span>
                <span className="font-semibold text-rockwell-beige">ROCKWELL SYSTEM ACTIVE</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
