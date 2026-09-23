import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Building, 
  User, 
  Mail, 
  Phone, 
  ArrowRight, 
  MessageSquare, 
  Sparkles, 
  Check, 
  AlertCircle,
  ExternalLink,
  Bot
} from 'lucide-react';
import { framerSpring } from './ScrollReveal';
import { submitLead, isValidEmail, isValidPhone, getTelegramStatus, TelegramStatus } from '../services/leadService';

const servicesList = [
  'Web Platform & SaaS',
  'Flutter & Mobile App',
  'AI Agents & RAG Pipeline',
  'Full MVP Squad (Web + Mobile)',
  'Codebase Audit & Refactor',
];

const budgetOptions = [
  '<$3k (Prototype)',
  '$3k - $10k (MVP Sprint)',
  '$10k - $25k (Full Platform)',
  '$25k+ (Enterprise Suite)',
];

const timelineOptions = [
  '14-Day Sprint (Immediate)',
  '1 - 2 Months',
  '3+ Months',
  'Continuous Retainer',
];

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: servicesList[0],
    budget: budgetOptions[1],
    timeline: timelineOptions[0],
    requirements: '',
    ndaRequested: true,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [telegramStatus, setTelegramStatus] = useState<TelegramStatus | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    getTelegramStatus().then(status => {
      if (status) setTelegramStatus(status);
    });
  }, []);

  const validate = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please enter your full name.';
    }

    if (!formData.email.trim() || !isValidEmail(formData.email)) {
      errs.email = 'Please provide a valid business email address.';
    }

    if (formData.phone && !isValidPhone(formData.phone)) {
      errs.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (!formData.requirements.trim() || formData.requirements.trim().length < 10) {
      errs.requirements = 'Please describe your project or requirements (at least 10 characters).';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitLead({
        type: 'Custom Quote & Architecture Request',
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        company: formData.company || undefined,
        service: formData.service,
        budget: formData.budget,
        timeline: formData.timeline,
        requirements: formData.requirements,
        ndaRequested: formData.ndaRequested,
      });

      if (res.success && res.leadId) {
        setSubmittedLeadId(res.leadId);
      } else {
        setServerError(res.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch {
      setServerError('An unexpected error occurred. Please contact us on WhatsApp directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedLeadId(null);
    setServerError(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: servicesList[0],
      budget: budgetOptions[1],
      timeline: timelineOptions[0],
      requirements: '',
      ndaRequested: true,
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-16 sm:py-24 md:py-28 bg-[#f9f6f4] border-t border-[#e5e2e0] relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={framerSpring}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#574fff]/10 text-[#574fff] text-xs font-semibold mb-4 border border-[#574fff]/20"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Telegram Bot Real-Time Notification System</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-30px' }}
            transition={framerSpring}
            className="text-[28px] xs:text-[34px] sm:text-[40px] font-bold text-[#282628] font-['Host_Grotesk',sans-serif] tracking-tight"
          >
            Request a Custom Quote &amp; Sprint Blueprint
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '-30px' }}
            transition={{ ...framerSpring, delay: 0.08 }}
            className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[18px] text-[#58585e] leading-relaxed font-medium"
          >
            Share your project requirements, timeline, and tech stack goals. Submissions trigger an instant Telegram alert to our solutions team for a rapid 2-hour technical turnaround.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start max-w-6xl mx-auto">
          {/* Left Column: Value Prop & Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            {/* Telegram Real-Time Connectivity Status Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={framerSpring}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-[#e5e2e0] shadow-xs relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#58585e]">
                  Dispatch Integration
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#109356] border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#109356] animate-pulse" />
                  Telegram Live
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                Instant Telegram Admin Sync
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#58585e] font-medium leading-relaxed">
                When you submit this form, our server immediately compiles and routes your full technical requirements to the VBuild admin via our dedicated bot <strong>@Vbuildbot</strong>.
              </p>
              <div className="mt-4 pt-4 border-t border-[#e5e2e0] flex items-center justify-between text-xs text-[#58585e]">
                <span>Bot: <strong>@Vbuildbot</strong></span>
                <a
                  href="https://t.me/Vbuildbot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#574fff] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>Open in Telegram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>

            {/* Direct Channel Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ ...framerSpring, delay: 0.1 }}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-[#e5e2e0] shadow-xs space-y-4"
            >
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#282628]">
                Direct Architect Channels
              </h4>

              <a
                href="https://wa.me/916263850508?text=Hello%20VBUILD%20team,%20I%20would%20like%20to%20discuss%20a%20new%20software%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl border border-[#e5e2e0] hover:border-[#109356] hover:bg-emerald-50/30 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#109356] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#282628] group-hover:text-[#109356] transition-colors">
                      WhatsApp Priority Line
                    </div>
                    <div className="text-[11px] text-[#58585e] font-mono">+91 6263850508</div>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-[#109356] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Instant
                </span>
              </a>

              <a
                href="mailto:hello@vbuild.shop"
                className="flex items-center justify-between p-3.5 rounded-xl border border-[#e5e2e0] hover:border-[#574fff] hover:bg-[#574fff]/5 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#574fff]/10 text-[#574fff] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#282628] group-hover:text-[#574fff] transition-colors">
                      Email Architectural Desk
                    </div>
                    <div className="text-[11px] text-[#58585e] font-mono">hello@vbuild.shop</div>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-[#574fff] bg-[#574fff]/10 px-2 py-0.5 rounded-full border border-[#574fff]/20">
                  &lt;2h SLA
                </span>
              </a>
            </motion.div>

            {/* Guarantees Callout */}
            <div className="p-4 rounded-xl bg-white/70 border border-[#e5e2e0] space-y-2 text-xs font-medium text-[#58585e]">
              <div className="flex items-center gap-2 text-[#282628]">
                <ShieldCheck className="w-4 h-4 text-[#109356] shrink-0" />
                <span>100% Intellectual Property &amp; Git Codebase Ownership</span>
              </div>
              <div className="flex items-center gap-2 text-[#282628]">
                <Clock className="w-4 h-4 text-[#574fff] shrink-0" />
                <span>14-Day High-Velocity Production MVP Sprints</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full Lead & Quote Submission Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={framerSpring}
              className="bg-white rounded-2xl border border-[#e5e2e0] p-6 sm:p-8 md:p-10 shadow-lg shadow-[#282628]/4 relative"
            >
              <AnimatePresence mode="wait">
                {!submittedLeadId ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {serverError && (
                      <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    {/* Step 1: Personal / Contact Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#282628] mb-1">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#58585e] absolute left-3.5 top-3" />
                          <input
                            type="text"
                            placeholder="Alex Rivera"
                            value={formData.name}
                            onChange={(e) => {
                              setFormData({ ...formData, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: '' });
                            }}
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#282628] placeholder-[#58585e]/50 focus:outline-none transition-all ${
                              errors.name
                                ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                                : 'border-[#e5e2e0] bg-white focus:border-[#574fff] focus:ring-1 focus:ring-[#574fff]'
                            }`}
                          />
                        </div>
                        {errors.name && <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#282628] mb-1">
                          Work Email <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#58585e] absolute left-3.5 top-3" />
                          <input
                            type="email"
                            placeholder="alex@startup.com"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: '' });
                            }}
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#282628] placeholder-[#58585e]/50 focus:outline-none transition-all ${
                              errors.email
                                ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                                : 'border-[#e5e2e0] bg-white focus:border-[#574fff] focus:ring-1 focus:ring-[#574fff]'
                            }`}
                          />
                        </div>
                        {errors.email && <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#282628] mb-1">
                          Phone / WhatsApp Number
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#58585e] absolute left-3.5 top-3" />
                          <input
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            value={formData.phone}
                            onChange={(e) => {
                              setFormData({ ...formData, phone: e.target.value });
                              if (errors.phone) setErrors({ ...errors, phone: '' });
                            }}
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#282628] placeholder-[#58585e]/50 focus:outline-none transition-all ${
                              errors.phone
                                ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                                : 'border-[#e5e2e0] bg-white focus:border-[#574fff] focus:ring-1 focus:ring-[#574fff]'
                            }`}
                          />
                        </div>
                        {errors.phone && <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.phone}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#282628] mb-1">
                          Company / Project Website <span className="text-[#58585e] font-normal">(Optional)</span>
                        </label>
                        <div className="relative">
                          <Building className="w-4 h-4 text-[#58585e] absolute left-3.5 top-3" />
                          <input
                            type="text"
                            placeholder="Acme Labs or https://..."
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#e5e2e0] bg-white text-sm text-[#282628] placeholder-[#58585e]/50 focus:outline-none focus:border-[#574fff] focus:ring-1 focus:ring-[#574fff] transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Step 2: Service Needed */}
                    <div>
                      <label className="block text-xs font-semibold text-[#282628] mb-1.5">
                        Primary Service Needed <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {servicesList.map((srv) => (
                          <button
                            type="button"
                            key={srv}
                            onClick={() => setFormData({ ...formData, service: srv })}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                              formData.service === srv
                                ? 'bg-[#282628] text-white border-[#282628] shadow-xs'
                                : 'bg-[#f9f6f4] text-[#58585e] border-[#e5e2e0] hover:text-[#282628] hover:border-slate-300'
                            }`}
                          >
                            {srv}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Step 3: Budget & Timeline Selectors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#282628] mb-1">
                          Estimated Budget
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-[#e5e2e0] bg-white text-sm text-[#282628] focus:outline-none focus:border-[#574fff] focus:ring-1 focus:ring-[#574fff] transition-all"
                        >
                          {budgetOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#282628] mb-1">
                          Target Timeline
                        </label>
                        <select
                          value={formData.timeline}
                          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-[#e5e2e0] bg-white text-sm text-[#282628] focus:outline-none focus:border-[#574fff] focus:ring-1 focus:ring-[#574fff] transition-all"
                        >
                          {timelineOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Step 4: Project Requirements Textarea */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-semibold text-[#282628]">
                          Project Requirements &amp; Scope <span className="text-rose-500">*</span>
                        </label>
                        <span className="text-[11px] text-[#58585e]">
                          {formData.requirements.length} characters
                        </span>
                      </div>
                      <textarea
                        rows={4}
                        placeholder="Please describe your product objective, target platforms, key features, integrations (e.g. Stripe, OpenAI, PostgreSQL), or existing codebase status..."
                        value={formData.requirements}
                        onChange={(e) => {
                          setFormData({ ...formData, requirements: e.target.value });
                          if (errors.requirements) setErrors({ ...errors, requirements: '' });
                        }}
                        className={`w-full p-3.5 rounded-xl border text-sm text-[#282628] placeholder-[#58585e]/50 focus:outline-none transition-all resize-none ${
                          errors.requirements
                            ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                            : 'border-[#e5e2e0] bg-white focus:border-[#574fff] focus:ring-1 focus:ring-[#574fff]'
                        }`}
                      />
                      {errors.requirements && (
                        <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.requirements}</p>
                      )}
                    </div>

                    {/* NDA Checkbox */}
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="checkbox"
                        id="nda"
                        checked={formData.ndaRequested}
                        onChange={(e) => setFormData({ ...formData, ndaRequested: e.target.checked })}
                        className="w-4 h-4 rounded text-[#574fff] border-[#e5e2e0] focus:ring-[#574fff] cursor-pointer"
                      />
                      <label htmlFor="nda" className="text-xs text-[#58585e] select-none cursor-pointer">
                        Request mutual <strong>Bilateral Non-Disclosure Agreement (NDA)</strong> before code architecture review.
                      </label>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 rounded-full bg-[#282628] hover:bg-[#3d3a3d] text-[#fcfbfa] font-semibold text-sm transition-all cursor-pointer active:scale-98 shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Transmitting to VBUILD &amp; Telegram Bot...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Request &amp; Trigger Telegram Alert</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  /* Success State View */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-8 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#109356] border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono font-bold text-[#574fff] uppercase tracking-wider bg-[#574fff]/10 px-3 py-1 rounded-full border border-[#574fff]/20">
                        Lead Reference: {submittedLeadId}
                      </span>
                      <h3 className="text-2xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif] pt-2">
                        Requirements Received &amp; Synced!
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#58585e] max-w-md mx-auto leading-relaxed">
                        Your project details have been recorded and immediately dispatched to our engineering team on <strong>Telegram (@Vbuildbot)</strong>. We will review your scope and provide a fixed sprint estimate within 2 hours.
                      </p>
                    </div>

                    {/* WhatsApp Fast Track Box */}
                    <div className="p-4 rounded-xl bg-[#f9f6f4] border border-[#e5e2e0] max-w-md mx-auto text-left space-y-2">
                      <span className="text-xs font-bold text-[#282628] block">
                        Need an immediate response?
                      </span>
                      <p className="text-[11px] text-[#58585e]">
                        Reference your Lead ID <strong>{submittedLeadId}</strong> on WhatsApp for real-time architect consultation:
                      </p>
                      <a
                        href={`https://wa.me/916263850508?text=Hello%20VBUILD%20team,%20I%20just%20submitted%20inquiry%20${submittedLeadId}%20and%20would%20like%20to%20discuss%20it.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#109356] text-white text-xs font-semibold hover:bg-emerald-700 transition-colors shadow-xs"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Chat on WhatsApp with Lead {submittedLeadId}</span>
                      </a>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={handleReset}
                        className="px-6 py-2 rounded-full border border-[#e5e2e0] hover:border-[#282628] text-[#282628] text-xs font-semibold transition-colors cursor-pointer active:scale-95"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
