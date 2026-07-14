"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building, Home } from "lucide-react";

export default function SplitPath() {
  const [hoveredSide, setHoveredSide] = useState<"zillow" | "airbnb" | null>(null);

  return (
    <section className="relative w-full overflow-hidden bg-rockwell-alabaster">
      <div className="flex flex-col lg:flex-row min-h-[550px] lg:h-[600px] w-full">
        
        {/* Zillow Segment Panel */}
        <motion.div
          onMouseEnter={() => setHoveredSide("zillow")}
          onMouseLeave={() => setHoveredSide(null)}
          animate={{
            flexGrow: hoveredSide === "zillow" ? 1.5 : hoveredSide === "airbnb" ? 0.7 : 1,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 24 }}
          className="relative flex flex-col justify-between p-8 md:p-16 bg-rockwell-forest text-rockwell-alabaster overflow-hidden border-b lg:border-b-0 lg:border-r border-rockwell-forest-dark"
        >
          {/* Subtle icon backing */}
          <div className="absolute right-6 bottom-6 opacity-[0.02] pointer-events-none scale-150 text-white">
            <Building size={350} />
          </div>

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 text-rockwell-sand">
              <Building className="w-3.5 h-3.5" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em]">
                Zillow Agent Solutions
              </span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-medium leading-tight text-rockwell-sand">
              Zillow Operations
            </h2>
            <p className="text-sm text-rockwell-sand-light/80 max-w-md font-sans font-light leading-relaxed">
              Stop lead leakage. Real estate leads fail due to delayed responses. We deliver rapid follow-ups, CRM organization, appointment setups, and under-contract management.
            </p>

            <ul className="space-y-3 pt-4 text-xs text-rockwell-sand-light/90 font-sans tracking-wide">
              <li className="flex items-center gap-3">
                <span className="w-1 h-1 bg-rockwell-sand" />
                <span>Sub-3 minute follow-up sequences</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1 h-1 bg-rockwell-sand" />
                <span>CRM pipeline audits & tag updates</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1 h-1 bg-rockwell-sand" />
                <span>Showing calendar setups</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1 h-1 bg-rockwell-sand" />
                <span>Contract-to-close files tracking</span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 pt-12 lg:pt-0">
            <Link
              href="/zillow-solutions"
              className="inline-flex items-center justify-between w-full md:w-auto md:min-w-[220px] px-6 py-4 bg-rockwell-sand text-rockwell-slate hover:bg-rockwell-sand-light transition-all duration-300 font-bold tracking-widest uppercase text-xs group"
            >
              <span>Zillow Services</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Airbnb Segment Panel */}
        <motion.div
          onMouseEnter={() => setHoveredSide("airbnb")}
          onMouseLeave={() => setHoveredSide(null)}
          animate={{
            flexGrow: hoveredSide === "airbnb" ? 1.5 : hoveredSide === "zillow" ? 0.7 : 1,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 24 }}
          className="relative flex flex-col justify-between p-8 md:p-16 bg-rockwell-sand text-rockwell-slate overflow-hidden"
        >
          {/* Subtle icon backing */}
          <div className="absolute right-6 bottom-6 opacity-[0.02] pointer-events-none scale-150 text-rockwell-forest">
            <Home size={350} />
          </div>

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-rockwell-forest/5 border border-rockwell-forest/10 text-rockwell-forest">
              <Home className="w-3.5 h-3.5" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em]">
                Airbnb Host Solutions
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-medium leading-tight text-rockwell-forest">
              Airbnb Operations
            </h2>
            <p className="text-sm text-rockwell-slate/80 max-w-md font-sans font-light leading-relaxed">
              Stop turnover confusion. Hospitality requires immediate responses and clean rooms. We coordinate 24/7 guest communications, cleaners calendars, pricing yield checks, and emergency vendor dispatches.
            </p>

            <ul className="space-y-3 pt-4 text-xs text-rockwell-slate/90 font-sans tracking-wide">
              <li className="flex items-center gap-3">
                <span className="w-1 h-1 bg-rockwell-forest" />
                <span>24/7 guest inquiry responses</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1 h-1 bg-rockwell-forest" />
                <span>Turnover calendars & photos check</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1 h-1 bg-rockwell-forest" />
                <span>Daily pricing calibration</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1 h-1 bg-rockwell-forest" />
                <span>Direct vendor dispatch protocols</span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 pt-12 lg:pt-0">
            <Link
              href="/airbnb-solutions"
              className="inline-flex items-center justify-between w-full md:w-auto md:min-w-[220px] px-6 py-4 bg-rockwell-forest text-rockwell-alabaster hover:bg-rockwell-forest-light transition-all duration-300 font-bold tracking-widest uppercase text-xs group"
            >
              <span>Airbnb Services</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
