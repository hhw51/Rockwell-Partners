import React from "react";
import { ShieldX, ShieldCheck, AlertCircle } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="bg-rockwell-alabaster py-20 md:py-32 border-b border-rockwell-forest/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header - Editorial Asymmetric */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 md:mb-28">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-rockwell-forest">
              Threat Assessment
            </h2>
          </div>
          <div className="lg:col-span-8">
            <h3 className="text-3xl md:text-5.5xl font-display font-medium text-rockwell-forest leading-tight tracking-tight">
              We close the operational gaps where you lose revenue and client trust.
            </h3>
          </div>
        </div>

        {/* Asymmetric Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
          
          {/* Block 1: Lead Leakage (Asymmetric Left Column, spanning 7 cols) */}
          <div className="md:col-span-7 bg-[#F9F8F6] border-l-2 border-[#2C362B] p-8 md:p-14 space-y-12 shadow-sm">
            
            {/* Header + Paragraph + Metric row */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500/10 text-amber-800">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                </div>
                <h4 className="text-xl font-display font-bold text-rockwell-forest uppercase tracking-wider">
                  Lead Leakage
                </h4>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <p className="lg:col-span-7 text-xs sm:text-sm text-rockwell-charcoal/80 leading-relaxed font-sans font-light">
                  Zillow leads represent direct capital spend. When response delay exceeds 5 minutes, conversion chances fall by 391%. Disorganized pipelines lead to forgotten prospects and lost deals.
                </p>
                <div className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right border-l lg:border-l-0 lg:editorial-border-l border-rockwell-forest/10 pl-6 lg:pl-6">
                  <div className="text-5xl sm:text-6xl font-display font-bold text-[#2C362B] leading-none">
                    391%
                  </div>
                  <span className="text-[0.55rem] uppercase tracking-wider font-bold text-rockwell-charcoal/50 mt-2 block">
                    Drop in Conversion
                  </span>
                </div>
              </div>
            </div>

            {/* List Blocks turned into tight horizontal rows */}
            <div className="space-y-4">
              <div className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-forest border-b border-rockwell-forest/15 pb-2">
                Comparative Pipeline Audit
              </div>
              
              <div className="divide-y divide-rockwell-forest/10 text-xs font-sans">
                {/* Row 1 */}
                <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5 text-rockwell-charcoal/60">
                    <ShieldX className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <span>Connections ignored while hosting presentations</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rockwell-forest font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Guaranteed sub-3 minute response</span>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5 text-rockwell-charcoal/60">
                    <ShieldX className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <span>CRM contacts rot without follow-ups</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rockwell-forest font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>CRM pipelines cleaned & active daily</span>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5 text-rockwell-charcoal/60">
                    <ShieldX className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <span>Showings scheduling delayed in text threads</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rockwell-forest font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Calendar scheduling fully automated</span>
                  </div>
                </div>

                {/* Row 4 */}
                <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5 text-rockwell-charcoal/60">
                    <ShieldX className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <span>Under-contract file deadlines neglected</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rockwell-forest font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Compliance tracking contract-to-close</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Block 2: Turnover Confusion (Asymmetric Dark Column, spanning 5 cols, offset dynamically lower) */}
          <div className="md:col-span-5 md:col-start-8 bg-[#1A1D1A] text-[#EAE3D2] p-8 md:p-12 space-y-12 md:mt-20 border border-white/5 shadow-xl">
            
            {/* Header + Paragraph + Metric row */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 text-rockwell-sand">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                </div>
                <h4 className="text-xl font-display font-bold text-rockwell-sand uppercase tracking-wider">
                  Turnover Confusion
                </h4>
              </div>
              
              <div className="space-y-6">
                <p className="text-xs sm:text-sm text-rockwell-sand-light/80 leading-relaxed font-sans font-light">
                  Short-term rental reviews decide placement ranking algorithms. Cleaners who miss checkout times or skip checklist items trigger 1-star reviews, immediately dropping occupancy rates.
                </p>
                <div className="flex flex-col items-start border-l border-white/10 pl-6">
                  <div className="text-5xl font-display font-bold text-rockwell-sand leading-none">
                    1-Star
                  </div>
                  <span className="text-[0.55rem] uppercase tracking-wider font-bold text-rockwell-sand/50 mt-2 block">
                    Review score vulnerability
                  </span>
                </div>
              </div>
            </div>

            {/* List Blocks turned into tight horizontal rows */}
            <div className="space-y-4">
              <div className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-sand border-b border-white/15 pb-2">
                Comparative Operations Audit
              </div>
              
              <div className="divide-y divide-white/10 text-xs font-sans">
                {/* Row 1 */}
                <div className="py-4 space-y-2">
                  <div className="flex items-start gap-2.5 text-white/40">
                    <ShieldX className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>Cleaning dispatches scheduled manually</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rockwell-sand font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Automatic calendar trigger syncs</span>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="py-4 space-y-2">
                  <div className="flex items-start gap-2.5 text-white/40">
                    <ShieldX className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>Unverified cleanliness and checkout statuses</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rockwell-sand font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Photographic cleaning checklist audits</span>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="py-4 space-y-2">
                  <div className="flex items-start gap-2.5 text-white/40">
                    <ShieldX className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>Guest questions unanswered overnight</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rockwell-sand font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>24/7 client communication response desk</span>
                  </div>
                </div>

                {/* Row 4 */}
                <div className="py-4 space-y-2">
                  <div className="flex items-start gap-2.5 text-white/40">
                    <ShieldX className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>Dynamic nightly pricing uncalibrated</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rockwell-sand font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Daily rate yield optimization settings</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
