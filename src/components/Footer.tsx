import React from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-rockwell-slate text-rockwell-alabaster border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Logo & Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start space-y-6">
            <Link href="/" className="focus:outline-none">
              <Logo variant="horizontal" light />
            </Link>
            <p className="text-xs text-rockwell-sand/70 leading-relaxed max-w-sm font-sans font-light">
              Direct operational support, transaction coordination, and guest communication for US-based Zillow real estate agents and Airbnb hosts.
            </p>
            <div className="text-[0.65rem] tracking-wider text-rockwell-sand/50 uppercase font-semibold">
              Stop Lead Leakage • Solve Turnover Confusion
            </div>
          </div>

          {/* Zillow Solutions */}
          <div className="col-span-1 md:col-span-2 md:col-start-7 flex flex-col space-y-4">
            <h4 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-sand">
              Zillow Operations
            </h4>
            <ul className="space-y-2.5 text-xs text-rockwell-sand/60">
              <li>
                <Link href="/zillow-solutions" className="hover:text-rockwell-alabaster transition-colors">
                  Lead Response
                </Link>
              </li>
              <li>
                <Link href="/zillow-solutions" className="hover:text-rockwell-alabaster transition-colors">
                  CRM Cleanup
                </Link>
              </li>
              <li>
                <Link href="/zillow-solutions" className="hover:text-rockwell-alabaster transition-colors">
                  Appointment Setting
                </Link>
              </li>
              <li>
                <Link href="/zillow-solutions" className="hover:text-rockwell-alabaster transition-colors">
                  Transaction Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Airbnb Solutions */}
          <div className="col-span-1 md:col-span-2 flex flex-col space-y-4">
            <h4 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-sand">
              Airbnb Operations
            </h4>
            <ul className="space-y-2.5 text-xs text-rockwell-sand/60">
              <li>
                <Link href="/airbnb-solutions" className="hover:text-rockwell-alabaster transition-colors">
                  Guest Messaging
                </Link>
              </li>
              <li>
                <Link href="/airbnb-solutions" className="hover:text-rockwell-alabaster transition-colors">
                  Turnover Coordination
                </Link>
              </li>
              <li>
                <Link href="/airbnb-solutions" className="hover:text-rockwell-alabaster transition-colors">
                  Revenue Management
                </Link>
              </li>
              <li>
                <Link href="/airbnb-solutions" className="hover:text-rockwell-alabaster transition-colors">
                  Issue Escalation
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-2 flex flex-col space-y-4">
            <h4 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-rockwell-sand">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-rockwell-sand/60">
              <li>
                <Link href="/pricing" className="hover:text-rockwell-alabaster transition-colors">
                  Pricing & Retainers
                </Link>
              </li>
              <li>
                <Link href="/audit" className="hover:text-rockwell-alabaster transition-colors font-medium text-rockwell-sand-light">
                  Operations Audit
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-rockwell-alabaster transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-rockwell-alabaster transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 my-12" />

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-[0.65rem] text-rockwell-sand/40">
          <div>
            &copy; {currentYear} Rockwell Partners LLC. All rights reserved.
          </div>
          <div className="text-center md:text-right max-w-xl leading-relaxed">
            Disclaimer: Rockwell Partners is an independent operations support agency and is not affiliated 
            with, endorsed by, or partnered with Zillow Group, Inc., or Airbnb, Inc.
          </div>
        </div>
      </div>
    </footer>
  );
}
