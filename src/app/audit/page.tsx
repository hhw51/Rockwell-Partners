"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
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
      newErrors.platform = "Please select your profile role to continue.";
    }
    if (currentStep === 2) {
      if (formData.timeDrain.length === 0) {
        newErrors.timeDrain = "Please select at least one core time drain.";
      }
      if (formData.leadLeakage.length === 0) {
        newErrors.leadLeakage = "Please select where tasks or leads slip through.";
      }
    }
    if (currentStep === 3) {
      if (!formData.volume) {
        newErrors.volume = "Please select or input your inventory/lead scale.";
      }
    }
    if (currentStep === 4) {
      if (!formData.name.trim()) newErrors.name = "Name is required.";
      if (!formData.email.trim()) {
        newErrors.email = "Email is required.";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(4)) {
      setStep(5);
    }
  };

  // Step configs
  const timeDrainOptions =
    formData.platform === "airbnb"
      ? [
          "Responding to late-night guest questions",
          "Cleaner scheduling & calendar syncing",
          "Managing check-in instructions & lockouts",
          "Adjusting dynamic pricing calendar",
          "Handling listing reviews & cleaning disputes",
        ]
      : [
          "Calling Zillow leads within minutes",
          "Cleaning up dirty CRM pipelines & data",
          "Booking showing appointments manually",
          "Contract-to-close paperwork & coordination",
          "Outreach to cold database contacts",
        ];

  const leadLeakageOptions =
    formData.platform === "airbnb"
      ? [
          "Late responses causing bookings cancellation",
          "Cleaners forgetting checks or checkout times",
          "Double bookings/calendar sync errors",
          "Overpricing or underpricing dates",
          "Delayed maintenance issue dispatching",
        ]
      : [
          "Ignoring portal leads while showing homes",
          "Forgetting follow-ups due to missing CRM tags",
          "Losing leads after calendar invite mistakes",
          "Missing contract closing deadline dates",
          "Database contacts rotting without reactivations",
        ];

  return (
    <div className="bg-rockwell-cream min-h-screen py-16 md:py-24 flex items-center justify-center">
      <div className="max-w-3xl w-full px-6">
        
        {/* Progress Bar */}
        {step < 5 && (
          <div className="mb-12">
            <div className="flex justify-between items-center text-[0.65rem] font-bold uppercase tracking-widest text-rockwell-green mb-3">
              <span>Operations Audit Funnel</span>
              <span>Step {step} of 4</span>
            </div>
            <div className="h-1 bg-rockwell-beige/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "25%" }}
                animate={{ width: `${step * 25}%` }}
                className="h-full bg-rockwell-green"
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* Step 1: Platform Selection */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <h1 className="text-3xl md:text-4xl font-display font-medium text-rockwell-charcoal">
                  Let's identify where your operations need support.
                </h1>
                <p className="text-xs md:text-sm text-rockwell-charcoal/70 font-sans font-light">
                  To tailor your operations audit, select the profile that matches your business model.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => handleSelectPlatform("zillow")}
                  className={`p-6 border rounded-sm flex flex-col items-center text-center space-y-4 transition-all duration-300 focus:outline-none ${
                    formData.platform === "zillow"
                      ? "border-rockwell-green bg-white shadow-md text-rockwell-green"
                      : "border-rockwell-beige/35 bg-white/60 text-rockwell-charcoal/80 hover:border-rockwell-green/45"
                  }`}
                >
                  <div className="p-3 bg-rockwell-green/5 rounded-sm">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Zillow Real Estate Agent</div>
                    <p className="text-[0.65rem] text-rockwell-charcoal/50 mt-1">
                      Lead follow-up, CRM optimization, and coordination.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPlatform("airbnb")}
                  className={`p-6 border rounded-sm flex flex-col items-center text-center space-y-4 transition-all duration-300 focus:outline-none ${
                    formData.platform === "airbnb"
                      ? "border-rockwell-green bg-white shadow-md text-rockwell-green"
                      : "border-rockwell-beige/35 bg-white/60 text-rockwell-charcoal/80 hover:border-rockwell-green/45"
                  }`}
                >
                  <div className="p-3 bg-rockwell-green/5 rounded-sm">
                    <Home className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Airbnb Host / Manager</div>
                    <p className="text-[0.65rem] text-rockwell-charcoal/50 mt-1">
                      Guest responses, cleaner syncs, and pricing management.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPlatform("both")}
                  className={`p-6 border rounded-sm flex flex-col items-center text-center space-y-4 transition-all duration-300 focus:outline-none ${
                    formData.platform === "both"
                      ? "border-rockwell-green bg-white shadow-md text-rockwell-green"
                      : "border-rockwell-beige/35 bg-white/60 text-rockwell-charcoal/80 hover:border-rockwell-green/45"
                  }`}
                >
                  <div className="p-3 bg-rockwell-green/5 rounded-sm">
                    <Building className="w-6 h-6 inline-block" />
                    <Home className="w-6 h-6 inline-block -ml-2" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Manage Both Niches</div>
                    <p className="text-[0.65rem] text-rockwell-charcoal/50 mt-1">
                      Seeking comprehensive real estate and hospitality systems.
                    </p>
                  </div>
                </button>
              </div>

              {errors.platform && (
                <div className="flex items-center gap-2 text-xs text-red-600 font-semibold bg-red-500/5 p-3 rounded-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.platform}</span>
                </div>
              )}

              <div className="flex justify-end pt-4">
                <Button onClick={nextStep} variant="primary" size="md" withArrow>
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Pain Points Identification */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <button onClick={prevStep} className="inline-flex items-center gap-1 text-xs text-rockwell-charcoal/50 hover:text-rockwell-green transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Profile
                </button>
                <h1 className="text-3xl md:text-4xl font-display font-medium text-rockwell-charcoal">
                  Where is your business losing traction?
                </h1>
                <p className="text-xs md:text-sm text-rockwell-charcoal/70 font-sans font-light">
                  Highlight the primary problems holding back your scale (Select all that apply).
                </p>
              </div>

              {/* Time Drain Question */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-rockwell-charcoal">
                  What is the biggest time drain in your business right now?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {timeDrainOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleToggleTimeDrain(opt)}
                      className={`p-4 border rounded-sm text-left text-xs transition-all duration-200 focus:outline-none ${
                        formData.timeDrain.includes(opt)
                          ? "border-rockwell-green bg-white shadow-sm font-medium"
                          : "border-rockwell-beige/25 bg-white/60 hover:border-rockwell-green/30"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {errors.timeDrain && (
                  <p className="text-[0.7rem] text-red-600 font-semibold">{errors.timeDrain}</p>
                )}
              </div>

              {/* Lead Leakage Question */}
              <div className="space-y-4 pt-4 border-t border-rockwell-beige/25">
                <h3 className="text-sm font-semibold text-rockwell-charcoal">
                  Where do leads or tasks usually slip through?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {leadLeakageOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleToggleLeadLeakage(opt)}
                      className={`p-4 border rounded-sm text-left text-xs transition-all duration-200 focus:outline-none ${
                        formData.leadLeakage.includes(opt)
                          ? "border-rockwell-green bg-white shadow-sm font-medium"
                          : "border-rockwell-beige/25 bg-white/60 hover:border-rockwell-green/30"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {errors.leadLeakage && (
                  <p className="text-[0.7rem] text-red-600 font-semibold">{errors.leadLeakage}</p>
                )}
              </div>

              <div className="flex justify-between items-center pt-4">
                <Button onClick={prevStep} variant="ghost" size="md">
                  Back
                </Button>
                <Button onClick={nextStep} variant="primary" size="md" withArrow>
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Operations Profile Details */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <button onClick={prevStep} className="inline-flex items-center gap-1 text-xs text-rockwell-charcoal/50 hover:text-rockwell-green transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Problems
                </button>
                <h1 className="text-3xl md:text-4xl font-display font-medium text-rockwell-charcoal">
                  Tell us about your scale.
                </h1>
                <p className="text-xs md:text-sm text-rockwell-charcoal/70 font-sans font-light">
                  This lets us run calculation models on lead worth and leakage costs.
                </p>
              </div>

              <div className="space-y-6 max-w-md">
                {/* Volume Question */}
                <div className="space-y-2">
                  <label htmlFor="volume" className="text-xs font-bold uppercase tracking-wider text-rockwell-charcoal">
                    {formData.platform === "airbnb"
                      ? "How many properties do you currently manage?"
                      : "Average number of leads received monthly?"}
                  </label>
                  <select
                    id="volume"
                    name="volume"
                    value={formData.volume}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-rockwell-beige/35 bg-white rounded-sm text-sm focus:outline-none focus:border-rockwell-green transition-colors"
                  >
                    <option value="">Select Option</option>
                    {formData.platform === "airbnb" ? (
                      <>
                        <option value="1-2">1 – 2 Properties</option>
                        <option value="3-5">3 – 5 Properties</option>
                        <option value="6-15">6 – 15 Properties</option>
                        <option value="16+">16+ Properties</option>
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
                    <p className="text-[0.7rem] text-red-600 font-semibold">{errors.volume}</p>
                  )}
                </div>

                {/* Software Tool Question */}
                <div className="space-y-2">
                  <label htmlFor="software" className="text-xs font-bold uppercase tracking-wider text-rockwell-charcoal">
                    {formData.platform === "airbnb"
                      ? "Which PMS / Channel Manager do you use? (Optional)"
                      : "Which CRM software do you use? (Optional)"}
                  </label>
                  <input
                    type="text"
                    id="software"
                    name="software"
                    value={formData.software}
                    onChange={handleInputChange}
                    placeholder={formData.platform === "airbnb" ? "e.g. Hostaway, Guesty, VRBO" : "e.g. Follow Up Boss, KVCore"}
                    className="w-full p-3 border border-rockwell-beige/35 bg-white rounded-sm text-sm focus:outline-none focus:border-rockwell-green transition-colors"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <Button onClick={prevStep} variant="ghost" size="md">
                  Back
                </Button>
                <Button onClick={nextStep} variant="primary" size="md" withArrow>
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Contact details */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <button onClick={prevStep} className="inline-flex items-center gap-1 text-xs text-rockwell-charcoal/50 hover:text-rockwell-green transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Details
                </button>
                <h1 className="text-3xl md:text-4xl font-display font-medium text-rockwell-charcoal">
                  Where should we send your audit?
                </h1>
                <p className="text-xs md:text-sm text-rockwell-charcoal/70 font-sans font-light">
                  Provide your direct contacts. We will review your answers and schedule your review meeting.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
                <div className="space-y-1.5 relative">
                  <label htmlFor="name" className="text-xs font-semibold text-rockwell-charcoal">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rockwell-charcoal/40" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full pl-10 pr-4 py-3 border border-rockwell-beige/35 bg-white rounded-sm text-sm focus:outline-none focus:border-rockwell-green transition-colors"
                    />
                  </div>
                  {errors.name && <p className="text-[0.7rem] text-red-600 font-semibold">{errors.name}</p>}
                </div>

                <div className="space-y-1.5 relative">
                  <label htmlFor="email" className="text-xs font-semibold text-rockwell-charcoal">
                    Work Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rockwell-charcoal/40" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. sarah@domain.com"
                      className="w-full pl-10 pr-4 py-3 border border-rockwell-beige/35 bg-white rounded-sm text-sm focus:outline-none focus:border-rockwell-green transition-colors"
                    />
                  </div>
                  {errors.email && <p className="text-[0.7rem] text-red-600 font-semibold">{errors.email}</p>}
                </div>

                <div className="space-y-1.5 relative">
                  <label htmlFor="phone" className="text-xs font-semibold text-rockwell-charcoal">
                    Mobile Phone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rockwell-charcoal/40" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. (512) 555-0199"
                      className="w-full pl-10 pr-4 py-3 border border-rockwell-beige/35 bg-white rounded-sm text-sm focus:outline-none focus:border-rockwell-green transition-colors"
                    />
                  </div>
                  {errors.phone && <p className="text-[0.7rem] text-red-600 font-semibold">{errors.phone}</p>}
                </div>

                <div className="space-y-1.5 relative">
                  <label htmlFor="website" className="text-xs font-semibold text-rockwell-charcoal">
                    Website or Profile URL (Optional)
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rockwell-charcoal/40" />
                    <input
                      type="url"
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      placeholder="e.g. www.myproperty.com"
                      className="w-full pl-10 pr-4 py-3 border border-rockwell-beige/35 bg-white rounded-sm text-sm focus:outline-none focus:border-rockwell-green transition-colors"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-6">
                  <Button type="button" onClick={prevStep} variant="ghost" size="md">
                    Back
                  </Button>
                  <Button type="submit" variant="primary" size="md">
                    Submit Audit Request
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Step 5: Success screen */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="bg-white border border-rockwell-beige/25 p-8 md:p-12 text-center rounded-sm space-y-6 shadow-xl relative overflow-hidden"
            >
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-rockwell-green" />

              <div className="w-16 h-16 bg-rockwell-green/10 rounded-full flex items-center justify-center mx-auto text-rockwell-green">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rockwell-green/5 border border-rockwell-green/10 mx-auto">
                  <Sparkles className="w-3.5 h-3.5 text-rockwell-green" />
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-rockwell-green">
                    Request Received Successfully
                  </span>
                </div>
                <h1 className="text-3xl font-display font-medium text-rockwell-charcoal">
                  Your Operations Audit is underway.
                </h1>
                <p className="text-xs md:text-sm text-rockwell-charcoal/70 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-rockwell-charcoal">{formData.name}</span>. 
                  Our team is auditing your entries. We will generate your custom report details mapping lead response, pipeline safety, and calendar risks.
                </p>
              </div>

              <div className="bg-rockwell-cream-dark/25 p-5 border border-rockwell-beige/20 text-left text-xs space-y-3 rounded-sm max-w-md mx-auto">
                <h3 className="font-bold text-rockwell-green uppercase tracking-wider text-[0.65rem]">
                  What happens next?
                </h3>
                <ul className="space-y-2 text-rockwell-charcoal/80">
                  <li>• We will review your current systems and tools list</li>
                  <li>• A custom report detailing leakage risk will be generated</li>
                  <li>• We will text or email you in under 24 hours to book a 15-minute call</li>
                </ul>
              </div>

              <div className="pt-4">
                <Button href="/" variant="primary" size="md">
                  Return to Home
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
