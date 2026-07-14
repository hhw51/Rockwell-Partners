"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  Home,
  CheckCircle,
  AlertCircle,
  Mail,
  User,
  Phone,
  Globe,
  Sparkles,
} from "lucide-react";
import Button from "@/components/ui/Button";

type FormData = {
  platform: "zillow" | "airbnb" | "both" | "";
  timeDrain: string[];
  leadLeakage: string[];
  volume: string;
  software: string;
  name: string;
  email: string;
  phone: string;
  website: string;
};

export default function AuditFunnel() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    platform: "",
    timeDrain: [],
    leadLeakage: [],
    volume: "",
    software: "",
    name: "",
    email: "",
    phone: "",
    website: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSelectPlatform = (val: "zillow" | "airbnb" | "both") => {
    setFormData({ ...formData, platform: val });
    setErrors({ ...errors, platform: "" });
  };

  const handleToggleTimeDrain = (val: string) => {
    const list = formData.timeDrain.includes(val)
      ? formData.timeDrain.filter((item) => item !== val)
      : [...formData.timeDrain, val];
    setFormData({ ...formData, timeDrain: list });
    setErrors({ ...errors, timeDrain: "" });
  };

  const handleToggleLeadLeakage = (val: string) => {
    const list = formData.leadLeakage.includes(val)
      ? formData.leadLeakage.filter((item) => item !== val)
      : [...formData.leadLeakage, val];
    setFormData({ ...formData, leadLeakage: list });
    setErrors({ ...errors, leadLeakage: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validateStep = (currentStep: number) => {
    const newErrors: { [key: string]: string } = {};

    if (currentStep === 1 && !formData.platform) {
      newErrors.platform = "Select your profile role to proceed.";
    }
    if (currentStep === 2) {
      if (formData.timeDrain.length === 0) {
        newErrors.timeDrain = "Select at least one high-friction time drain.";
      }
      if (formData.leadLeakage.length === 0) {
        newErrors.leadLeakage = "Select at least one task or lead slippage point.";
      }
    }
    if (currentStep === 3) {
      if (!formData.volume) {
        newErrors.volume = "Specify active inventory/lead volume scale.";
      }
      if (!formData.name.trim()) newErrors.name = "Enter your full name.";
      if (!formData.email.trim()) {
        newErrors.email = "Enter your work email.";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Provide a valid email layout address.";
      }
      if (!formData.phone.trim()) newErrors.phone = "Provide your active phone contact.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        setStep(4);
      } else {
        setSubmitError(data.error || "Auditing request relay failed.");
      }
    } catch (err: any) {
      setSubmitError("System sync error. Review connection inputs.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const timeDrainOptions =
    formData.platform === "airbnb"
      ? [
          "Responding to late-night guest questions",
          "Cleaner scheduling & calendar syncing",
          "Managing check-in instructions & lockouts",
          "Adjusting dynamic pricing calendar",
          "Handling reviews & cleaning disputes",
        ]
      : [
          "Calling Zillow leads within minutes",
          "Cleaning up CRM pipelines & databases",
          "Booking showing appointments manually",
          "Contract-to-close files coordination",
          "Outreach to cold database contacts",
        ];

  const leadLeakageOptions =
    formData.platform === "airbnb"
      ? [
          "Late responses causing bookings cancel",
          "Cleaners forgetting checks or checkout times",
          "Double bookings/calendar sync errors",
          "Overpricing or underpricing dates",
          "Delayed maintenance issue dispatching",
        ]
      : [
          "Ignoring portal leads while showing homes",
          "Forgetting follow-ups due to missing tags",
          "Losing leads after calendar invite mistakes",
          "Missing contract closing deadlines",
          "Database contacts rotting without reactivations",
        ];

  const stepLabels = [
    "Avatar Profile",
    "Friction Diagnostics",
    "Secure Routing",
  ];

  return (
    <div className="bg-rockwell-alabaster min-h-screen py-16 md:py-24 flex items-center justify-center">
      <div className="max-w-7xl w-full px-6 md:px-12">
        
        {/* Asymmetric Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Typographic Context Block */}
          <div className="lg:col-span-4 bg-rockwell-forest text-rockwell-alabaster p-8 md:p-12 flex flex-col justify-between rounded-none border border-rockwell-forest-dark shadow-sm">
            <div className="space-y-8">
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-rockwell-sand">
                Audit Submissions
              </span>
              <h1 className="text-3xl md:text-4.5xl font-display font-medium text-rockwell-sand tracking-tight leading-tight">
                Operations <br />
                Vulnerability Check.
              </h1>
              <p className="text-xs text-rockwell-sand-light/75 leading-relaxed font-sans font-light">
                We analyze response delays, CRM pipeline tags, checkout synchronization issues, and pricing settings. You will receive a direct report detailing exactly where tasks slip through.
              </p>
            </div>

            {/* Stepper display context */}
            {step < 4 && (
              <div className="pt-12 border-t border-white/10 space-y-2">
                <div className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-rockwell-sand">
                  Current Step
                </div>
                <div className="text-xl font-display font-bold leading-none">
                  0{step} / 03
                </div>
                <div className="text-[0.65rem] text-rockwell-sand-light/60 font-sans tracking-wide">
                  {stepLabels[step - 1]}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Dynamically Sizing Form Canvas */}
          <div className="lg:col-span-8 bg-white border border-rockwell-forest/10 p-8 md:p-14 rounded-none flex flex-col justify-between relative shadow-sm">
            <AnimatePresence mode="wait">
              {/* Step 1: Avatar Profile Type Selection */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <h2 className="text-xl font-display font-medium text-rockwell-forest">
                      Select your operational role.
                    </h2>
                    <p className="text-xs text-rockwell-charcoal/70 font-sans font-light">
                      Choose the option corresponding to your business workflow.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <button
                      type="button"
                      onClick={() => handleSelectPlatform("zillow")}
                      className={`p-8 border text-left flex flex-col justify-between aspect-square transition-all duration-300 focus:outline-none rounded-none ${
                        formData.platform === "zillow"
                          ? "border-rockwell-forest bg-[#F9F8F6] text-rockwell-forest font-semibold"
                          : "border-rockwell-forest/10 bg-white hover:border-rockwell-forest/30"
                      }`}
                    >
                      <Building className="w-6 h-6 shrink-0 text-rockwell-forest" />
                      <div>
                        <div className="text-xs uppercase tracking-wider font-bold">Zillow Agent</div>
                        <p className="text-[0.6rem] opacity-75 mt-1.5 font-sans font-light leading-relaxed">
                          Secure connections follow-up and CRM workflows.
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectPlatform("airbnb")}
                      className={`p-8 border text-left flex flex-col justify-between aspect-square transition-all duration-300 focus:outline-none rounded-none ${
                        formData.platform === "airbnb"
                          ? "border-rockwell-forest bg-[#F9F8F6] text-rockwell-forest font-semibold"
                          : "border-rockwell-forest/10 bg-white hover:border-rockwell-forest/30"
                      }`}
                    >
                      <Home className="w-6 h-6 shrink-0 text-rockwell-forest" />
                      <div>
                        <div className="text-xs uppercase tracking-wider font-bold">Airbnb Host</div>
                        <p className="text-[0.6rem] opacity-75 mt-1.5 font-sans font-light leading-relaxed">
                          Coordinate guest messaging, checkouts, and yields.
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectPlatform("both")}
                      className={`p-8 border text-left flex flex-col justify-between aspect-square transition-all duration-300 focus:outline-none rounded-none ${
                        formData.platform === "both"
                          ? "border-rockwell-forest bg-[#F9F8F6] text-rockwell-forest font-semibold"
                          : "border-rockwell-forest/10 bg-white hover:border-rockwell-forest/30"
                      }`}
                    >
                      <div className="flex gap-1 text-rockwell-forest">
                        <Building className="w-5 h-5 shrink-0" />
                        <Home className="w-5 h-5 shrink-0 -ml-1.5" />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-wider font-bold">Manage Both</div>
                        <p className="text-[0.6rem] opacity-75 mt-1.5 font-sans font-light leading-relaxed">
                          Optimize residential sales and short-term rentals support.
                        </p>
                      </div>
                    </button>
                  </div>

                  {errors.platform && (
                    <div className="flex items-center gap-2 text-xs text-red-700 bg-red-500/5 p-3.5 rounded-none border border-red-700/10 font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errors.platform}</span>
                    </div>
                  )}

                  <div className="flex justify-end pt-6 border-t border-rockwell-forest/10">
                    <Button onClick={nextStep} variant="primary" size="md" withArrow>
                      Continue
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: High-Friction Diagnostic Entry */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <button onClick={prevStep} className="inline-flex items-center gap-1 text-xs text-rockwell-charcoal/60 hover:text-rockwell-forest transition-colors uppercase font-bold tracking-wider">
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>
                    <h2 className="text-xl font-display font-medium text-rockwell-forest">
                      Friction Diagnostics.
                    </h2>
                    <p className="text-xs text-rockwell-charcoal/70 font-sans font-light">
                      Mark the operational vulnerabilities impacting your business.
                    </p>
                  </div>

                  {/* Drain Question */}
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-wider text-rockwell-forest">
                      What is the biggest time drain in your business right now?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {timeDrainOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleToggleTimeDrain(opt)}
                          className={`p-4 border text-left text-xs transition-all duration-200 focus:outline-none rounded-none ${
                            formData.timeDrain.includes(opt)
                              ? "border-rockwell-forest bg-[#F9F8F6] font-semibold text-rockwell-forest"
                              : "border-rockwell-forest/10 bg-white hover:border-rockwell-forest/30"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {errors.timeDrain && (
                      <p className="text-[0.7rem] text-red-700 font-semibold">{errors.timeDrain}</p>
                    )}
                  </div>

                  {/* Leakage Question */}
                  <div className="space-y-4 pt-6 border-t border-rockwell-forest/10">
                    <label className="text-xs font-bold uppercase tracking-wider text-rockwell-forest">
                      Where do leads or tasks usually slip through?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {leadLeakageOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleToggleLeadLeakage(opt)}
                          className={`p-4 border text-left text-xs transition-all duration-200 focus:outline-none rounded-none ${
                            formData.leadLeakage.includes(opt)
                              ? "border-rockwell-forest bg-[#F9F8F6] font-semibold text-rockwell-forest"
                              : "border-rockwell-forest/10 bg-white hover:border-rockwell-forest/30"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {errors.leadLeakage && (
                      <p className="text-[0.7rem] text-red-700 font-semibold">{errors.leadLeakage}</p>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-6 border-t border-rockwell-forest/10">
                    <Button onClick={prevStep} variant="ghost" size="md">
                      Back
                    </Button>
                    <Button onClick={nextStep} variant="primary" size="md" withArrow>
                      Continue
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Operations details + Secure Routing Contact */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <button onClick={prevStep} className="inline-flex items-center gap-1.5 text-xs text-rockwell-charcoal/60 hover:text-rockwell-forest transition-colors uppercase font-bold tracking-wider">
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>
                    <h2 className="text-xl font-display font-medium text-rockwell-forest">
                      Secure contact routing.
                    </h2>
                    <p className="text-xs text-rockwell-charcoal/70 font-sans font-light">
                      Supply credentials to receive your custom PDF operations audit report.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Volume */}
                    <div className="sm:col-span-2 space-y-1">
                      <label htmlFor="volume" className="text-[0.65rem] font-bold uppercase tracking-wider text-rockwell-forest">
                        {formData.platform === "airbnb"
                          ? "How many properties do you currently manage?"
                          : "Average monthly lead volume?"}
                      </label>
                      <select
                        id="volume"
                        name="volume"
                        value={formData.volume}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-rockwell-forest/20 bg-white text-xs focus:outline-none focus:border-rockwell-forest transition-colors rounded-none mt-1"
                      >
                        <option value="">Select Scale</option>
                        {formData.platform === "airbnb" ? (
                          <>
                            <option value="1-2">1 – 2 Active Properties</option>
                            <option value="3-5">3 – 5 Active Properties</option>
                            <option value="6-15">6 – 15 Active Properties</option>
                            <option value="16+">16+ Active Properties</option>
                          </>
                        ) : (
                          <>
                            <option value="0-10">0 – 10 Leads / mo</option>
                            <option value="11-30">11 – 30 Leads / mo</option>
                            <option value="31-100">31 – 100 Leads / mo</option>
                            <option value="101+">101+ Leads / mo</option>
                          </>
                        )}
                      </select>
                      {errors.volume && (
                        <p className="text-[0.7rem] text-red-700 font-semibold">{errors.volume}</p>
                      )}
                    </div>

                    {/* Active Software */}
                    <div className="sm:col-span-2 space-y-1">
                      <label htmlFor="software" className="text-[0.65rem] font-bold uppercase tracking-wider text-rockwell-forest">
                        {formData.platform === "airbnb"
                          ? "PMS / Channel Manager in use"
                          : "CRM software in use"}
                      </label>
                      <input
                        type="text"
                        id="software"
                        name="software"
                        value={formData.software}
                        onChange={handleInputChange}
                        placeholder="e.g. Follow Up Boss, Hostaway, Guesty"
                        className="w-full p-3 border border-rockwell-forest/20 bg-white text-xs focus:outline-none focus:border-rockwell-forest transition-colors rounded-none mt-1"
                      />
                    </div>

                    {/* Name */}
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-[0.65rem] font-bold uppercase tracking-wider text-rockwell-forest">
                        Full Name
                      </label>
                      <div className="relative mt-1">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rockwell-forest/40" />
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Sarah Jenkins"
                          className="w-full pl-9 pr-3 py-3 border border-rockwell-forest/20 bg-white text-xs focus:outline-none focus:border-rockwell-forest transition-colors rounded-none"
                        />
                      </div>
                      {errors.name && <p className="text-[0.7rem] text-red-700 font-semibold">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-[0.65rem] font-bold uppercase tracking-wider text-rockwell-forest">
                        Work Email
                      </label>
                      <div className="relative mt-1">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rockwell-forest/40" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="sarah@agency.com"
                          className="w-full pl-9 pr-3 py-3 border border-rockwell-forest/20 bg-white text-xs focus:outline-none focus:border-rockwell-forest transition-colors rounded-none"
                        />
                      </div>
                      {errors.email && <p className="text-[0.7rem] text-red-700 font-semibold">{errors.email}</p>}
                    </div>

                    {/* Phone */}
                    <div className="space-y-1">
                      <label htmlFor="phone" className="text-[0.65rem] font-bold uppercase tracking-wider text-rockwell-forest">
                        Mobile Phone
                      </label>
                      <div className="relative mt-1">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rockwell-forest/40" />
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="(512) 555-0199"
                          className="w-full pl-9 pr-3 py-3 border border-rockwell-forest/20 bg-white text-xs focus:outline-none focus:border-rockwell-forest transition-colors rounded-none"
                        />
                      </div>
                      {errors.phone && <p className="text-[0.7rem] text-red-700 font-semibold">{errors.phone}</p>}
                    </div>

                    {/* Website */}
                    <div className="space-y-1">
                      <label htmlFor="website" className="text-[0.65rem] font-bold uppercase tracking-wider text-rockwell-forest">
                        Website or Profile URL (Optional)
                      </label>
                      <div className="relative mt-1">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rockwell-forest/40" />
                        <input
                          type="url"
                          id="website"
                          name="website"
                          value={formData.website}
                          onChange={handleInputChange}
                          placeholder="https://rockwellprop.com"
                          className="w-full pl-9 pr-3 py-3 border border-rockwell-forest/20 bg-white text-xs focus:outline-none focus:border-rockwell-forest transition-colors rounded-none"
                        />
                      </div>
                    </div>

                    {submitError && (
                      <div className="sm:col-span-2 flex items-center gap-2 text-xs text-red-700 bg-red-500/5 p-3 rounded-none border border-red-700/10 mt-2 font-medium">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="sm:col-span-2 flex justify-between items-center pt-6 border-t border-rockwell-forest/10 mt-4">
                      <Button type="button" onClick={prevStep} variant="ghost" size="md">
                        Back
                      </Button>
                      <Button type="submit" variant="primary" size="md" isLoading={isSubmitting}>
                        Submit Audit Request
                      </Button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Step 4: Success confirmation screen */}
              {step === 4 && success && (
                <motion.div
                  key="step4-success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-10"
                >
                  <div className="w-12 h-12 bg-rockwell-forest/10 rounded-none flex items-center justify-center mx-auto text-rockwell-forest mb-6">
                    <CheckCircle className="w-6 h-6" />
                  </div>

                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-rockwell-forest/5 border border-rockwell-forest/10 mx-auto text-rockwell-forest">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span className="text-[0.6rem] font-bold uppercase tracking-[0.22em]">
                        Sync Successful
                      </span>
                    </div>
                    
                    <h2 className="text-3xl font-display font-medium text-rockwell-forest leading-tight">
                      Vulnerability check submitted.
                    </h2>
                    
                    <p className="text-xs text-rockwell-charcoal/80 max-w-md mx-auto leading-relaxed font-sans font-light">
                      Thank you, {formData.name}. Our operations team has scheduled your entries for review. We will dispatch your customized PDF analysis in under 24 hours.
                    </p>
                  </div>

                  <div className="bg-rockwell-sand-light p-6 border border-rockwell-sand/30 text-left text-xs space-y-3 rounded-none max-w-md mx-auto">
                    <h3 className="font-bold text-rockwell-forest uppercase tracking-wider text-[0.65rem]">
                      Scheduled Actions:
                    </h3>
                    <ul className="space-y-2 text-rockwell-charcoal/80 leading-relaxed font-sans font-light">
                      <li>• Validation of lead response speed gaps</li>
                      <li>• Security audit of checker calendar synchronization</li>
                      <li>• Identification of nightly pricing gaps</li>
                    </ul>
                  </div>

                  <div className="pt-6">
                    <Button href="/" variant="primary" size="md">
                      Return Home
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
