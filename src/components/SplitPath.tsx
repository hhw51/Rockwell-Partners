"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Home, Building } from "lucide-react";

export default function SplitPath() {
  const [hoveredSide, setHoveredSide] = useState<"zillow" | "airbnb" | null>(null);

  return (
    <section className="relative w-full overflow-hidden bg-rockwell-cream border-b border-rockwell-beige/20">
      <div className="flex flex-col lg:flex-row min-h-[500px] lg:h-[650px] w-full">
        {/* Zillow Path */}
        <motion.div
          onMouseEnter={() => setHoveredSide("zillow")}
          onMouseLeave={() => setHoveredSide(null)}
          animate={{
            flexGrow: hoveredSide === "zillow" ? 1.4 : hoveredSide === "airbnb" ? 0.7 : 1,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="relative flex flex-col justify-between p-8 md:p-16 bg-rockwell-green text-rockwell-cream overflow-hidden border-b lg:border-b-0 lg:border-r border-rockwell-green-dark"
        >
          {/* Subtle logo background overlay */}
          <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-[0.03] scale-150 pointer-events-none text-white">
            <Building size={400} />
          </div>

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Building className="w-3.5 h-3.5 text-rockwell-beige" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-beige">
                For Real Estate Agents
              </span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-medium leading-tight">
              Zillow Operations
            </h2>
            <p className="text-sm md:text-base text-rockwell-beige-light/80 max-w-md font-sans font-light leading-relaxed">
              We stop the lead leakage that kills your conversion. From sub-3-minute follow-ups to CRM auditing and transaction coordination, we handle the admin work so you can close deals.
            </p>

            <ul className="space-y-3 pt-4 text-sm text-rockwell-beige-light/95 font-sans">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rockwell-beige" />
                <span>Instant Zillow Connection Follow-up</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rockwell-beige" />
                <span>CRM Cleanup & Database Reactivation</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rockwell-beige" />
                <span>Showings & Appointments Scheduling</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rockwell-beige" />
                <span>Under-Contract Transaction Coordination</span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 pt-12 lg:pt-0">
            <Link
              href="/zillow-solutions"
              className="inline-flex items-center justify-between w-full md:w-auto md:min-w-[240px] px-6 py-4 bg-rockwell-beige text-rockwell-charcoal hover:bg-rockwell-beige-light transition-all duration-300 font-medium tracking-wider group text-sm rounded-sm"
            >
              <span>Explore Zillow Solutions</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Airbnb Path */}
        <motion.div
          onMouseEnter={() => setHoveredSide("airbnb")}
          onMouseLeave={() => setHoveredSide(null)}
          animate={{
            flexGrow: hoveredSide === "airbnb" ? 1.4 : hoveredSide === "zillow" ? 0.7 : 1,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="relative flex flex-col justify-between p-8 md:p-16 bg-rockwell-beige-light text-rockwell-charcoal overflow-hidden"
        >
          {/* Subtle home background overlay */}
          <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-[0.03] scale-150 pointer-events-none text-rockwell-green">
            <Home size={400} />
          </div>

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rockwell-green/5 border border-rockwell-green/10">
              <Home className="w-3.5 h-3.5 text-rockwell-green" />
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-green">
                For Short-Term Rental Hosts
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-medium leading-tight text-rockwell-green">
              Airbnb Operations
            </h2>
            <p className="text-sm md:text-base text-rockwell-charcoal/80 max-w-md font-sans font-light leading-relaxed">
              We eliminate guest communication errors and turnover friction. We respond to inquiries 24/7, schedule cleaning partners, check turnover photos, and run occupancy-maximizing dynamic pricing.
            </p>

            <ul className="space-y-3 pt-4 text-sm text-rockwell-charcoal/90 font-sans">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rockwell-green" />
                <span>24/7 Guest Message & In-Stay Support</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rockwell-green" />
                <span>Turnover Scheduling & Inspection Verification</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rockwell-green" />
                <span>Revenue Management & Daily Pricing Optimization</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-rockwell-green" />
                <span>Immediate Guest Issue & Maintenance Escalation</span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 pt-12 lg:pt-0">
            <Link
              href="/airbnb-solutions"
              className="inline-flex items-center justify-between w-full md:w-auto md:min-w-[240px] px-6 py-4 bg-rockwell-green text-rockwell-cream hover:bg-rockwell-green-light transition-all duration-300 font-medium tracking-wider group text-sm rounded-sm"
            >
              <span>Explore Airbnb Solutions</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
