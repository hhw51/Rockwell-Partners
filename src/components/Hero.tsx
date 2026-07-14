"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "./ui/Button";

export default function Hero() {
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

  return (
    <section className="relative overflow-hidden bg-rockwell-alabaster pt-12 pb-20 md:pt-16 md:pb-28">
      {/* Editorial top hairline border */}
      <div className="w-full h-px bg-rockwell-forest/10 mb-12 md:mb-16" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
        >
          {/* Typographic offset layout */}
          <div className="lg:col-span-8 flex flex-col justify-center space-y-8">
            <motion.div variants={itemVariants} className="text-xs font-bold tracking-[0.25em] uppercase text-rockwell-forest">
              Operations support agency • USA
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-7xl font-display font-medium text-rockwell-forest tracking-tight leading-[1.05]"
            >
              Operations <br className="hidden sm:inline" />
              Without the <span className="italic">Friction</span>.
            </motion.h1>

            {/* Core statement exact match */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-rockwell-charcoal/90 font-sans font-light leading-relaxed max-w-2xl"
            >
              I help Zillow agents and Airbnb hosts save time, stay organized, and avoid lost revenue by handling the follow-up, coordination, and operational tasks that slow them down.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button href="/audit" variant="primary" size="lg" withArrow>
                Request Operations Audit
              </Button>
              <Button href="/pricing" variant="outline" size="lg">
                View Retainers
              </Button>
            </motion.div>
          </div>

          {/* Editorial Metric Divider Panel (Right Column) */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:editorial-border-l border-rockwell-forest/10 pt-12 lg:pt-0 lg:pl-12 flex flex-col justify-between">
            <motion.div
              variants={itemVariants}
              className="space-y-12"
            >
              {/* Metric Block 1 */}
              <div className="space-y-3">
                <div className="text-6xl font-display font-bold text-rockwell-forest leading-none">
                  &lt; 3m
                </div>
                <div className="h-px bg-rockwell-forest/10 w-full" />
                <p className="text-xs text-rockwell-charcoal/70 font-sans tracking-wide leading-relaxed">
                  Zillow connection call-back delay. Quick response secures lead close rates before prospects drop off.
                </p>
              </div>

              {/* Metric Block 2 */}
              <div className="space-y-3">
                <div className="text-6xl font-display font-bold text-rockwell-forest leading-none">
                  100%
                </div>
                <div className="h-px bg-rockwell-forest/10 w-full" />
                <p className="text-xs text-rockwell-charcoal/70 font-sans tracking-wide leading-relaxed">
                  Cleaner alignment score. Automated schedule triggers eliminate guest checkout delays and turnover confusion.
                </p>
              </div>

              {/* Metric Block 3 */}
              <div className="space-y-3">
                <div className="text-6xl font-display font-bold text-rockwell-forest leading-none">
                  +30%
                </div>
                <div className="h-px bg-rockwell-forest/10 w-full" />
                <p className="text-xs text-rockwell-charcoal/70 font-sans tracking-wide leading-relaxed">
                  Average pipeline database reactivation response rate. Lost leads recovered via systemized email and text follow-up.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Editorial bottom hairline border */}
      <div className="w-full h-px bg-rockwell-forest/10 mt-16 md:mt-24" />
    </section>
  );
}
