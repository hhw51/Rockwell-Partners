import React from "react";
import { ShieldX, ShieldCheck, Clock, Users, RefreshCw, AlertCircle } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="bg-rockwell-cream-dark/40 py-20 md:py-28 border-b border-rockwell-beige/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-rockwell-green mb-4">
            Protecting Your Top Line
          </h2>
          <h3 className="text-3xl md:text-5xl font-display font-medium text-rockwell-charcoal leading-tight">
            We close the operational gaps where you lose revenue and client trust.
          </h3>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Lead Leakage Audit Panel */}
          <div className="flex flex-col justify-between space-y-8 bg-rockwell-cream p-8 md:p-12 border border-rockwell-beige/20 shadow-sm relative rounded-sm">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-sm bg-amber-500/10 text-amber-700">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-display font-semibold text-rockwell-charcoal">
                  The Threat: Lead Leakage
                </h4>
              </div>
              <p className="text-sm text-rockwell-charcoal/70 leading-relaxed font-sans">
                Zillow leads cost hundreds of dollars each, but real estate agents struggle with slow response times. A lead left for over 5 minutes drops in conversion rate by 391%. Messy CRMs lead to forgotten follow-ups and lost commissions.
              </p>

              {/* Comparison columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-rockwell-beige/20">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-red-600 flex items-center gap-1.5">
                    <ShieldX className="w-4 h-4" /> The Old Way
                  </span>
                  <ul className="space-y-2 text-xs text-rockwell-charcoal/60">
                    <li>• Leads ignored during showing appointments</li>
                    <li>• Duplicate records and missing follow-ups</li>
                    <li>• Database decays without reactivation</li>
                    <li>• Lost listing appointments</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-rockwell-green flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> The Rockwell Way
                  </span>
                  <ul className="space-y-2 text-xs text-rockwell-charcoal/80">
                    <li className="font-semibold text-rockwell-green">• Sub-3 minute responses 24/7</li>
                    <li>• Active CRM management & cleanup</li>
                    <li>• Re-engagement campaigns for old leads</li>
                    <li>• Clean, direct showing setting</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-rockwell-beige/10 flex items-center gap-6">
              <div>
                <div className="text-2xl font-display font-bold text-rockwell-green">
                  -85%
                </div>
                <div className="text-[0.65rem] text-rockwell-charcoal/50 uppercase tracking-widest font-semibold mt-0.5">
                  Response Delay
                </div>
              </div>
              <div className="w-px h-8 bg-rockwell-beige/30" />
              <div>
                <div className="text-2xl font-display font-bold text-rockwell-green">
                  +30%
                </div>
                <div className="text-[0.65rem] text-rockwell-charcoal/50 uppercase tracking-widest font-semibold mt-0.5">
                  CRM Engagement
                </div>
              </div>
            </div>
          </div>

          {/* Turnover Confusion Panel */}
          <div className="flex flex-col justify-between space-y-8 bg-rockwell-cream p-8 md:p-12 border border-rockwell-beige/20 shadow-sm relative rounded-sm">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-sm bg-amber-500/10 text-amber-700">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-display font-semibold text-rockwell-charcoal">
                  The Threat: Turnover Confusion
                </h4>
              </div>
              <p className="text-sm text-rockwell-charcoal/70 leading-relaxed font-sans">
                For Airbnb hosts, poor review scores stem directly from guest checkout delays, cleaner miscommunications, or maintenance oversight. A single 1-star review from an uncleaned property ruins occupancy rates for months.
              </p>

              {/* Comparison columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-rockwell-beige/20">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-red-600 flex items-center gap-1.5">
                    <ShieldX className="w-4 h-4" /> The Old Way
                  </span>
                  <ul className="space-y-2 text-xs text-rockwell-charcoal/60">
                    <li>• Scrambling to schedule cleaners last-minute</li>
                    <li>• No inspection verification for check-in</li>
                    <li>• Missing checkout requests or delay inquiries</li>
                    <li>• Slow reactions to in-stay maintenance</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-rockwell-green flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> The Rockwell Way
                  </span>
                  <ul className="space-y-2 text-xs text-rockwell-charcoal/80">
                    <li className="font-semibold text-rockwell-green">• Automatic scheduling sync</li>
                    <li>• Photographic inspection checks</li>
                    <li>• Instant guest messaging support</li>
                    <li>• Quick response dispatch protocols</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-rockwell-beige/10 flex items-center gap-6">
              <div>
                <div className="text-2xl font-display font-bold text-rockwell-green">
                  4.9★
                </div>
                <div className="text-[0.65rem] text-rockwell-charcoal/50 uppercase tracking-widest font-semibold mt-0.5">
                  Average Cleanliness Score
                </div>
              </div>
              <div className="w-px h-8 bg-rockwell-beige/30" />
              <div>
                <div className="text-2xl font-display font-bold text-rockwell-green">
                  &lt; 5m
                </div>
                <div className="text-[0.65rem] text-rockwell-charcoal/50 uppercase tracking-widest font-semibold mt-0.5">
                  Guest Response Time
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
