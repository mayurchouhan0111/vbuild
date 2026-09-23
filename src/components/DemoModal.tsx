import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, CheckCircle2, User, Mail, Phone, Bot, AlertCircle } from 'lucide-react';
import { Logo } from './Logo';
import { submitLead, isValidEmail, isValidPhone } from '../services/leadService';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Web Platform & SaaS',
    preferredTime: '10:00 AM',
    budget: '$3k - $10k',
    requirements: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please enter your full name.';
    }
    if (!formData.email.trim() || !isValidEmail(formData.email)) {
      errs.email = 'Please enter a valid work email address.';
    }
    if (formData.phone && !isValidPhone(formData.phone)) {
      errs.phone = 'Please enter a valid phone number.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await submitLead({
        type: 'Architect Scoping Call Request',
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        service: formData.projectType,
        budget: formData.budget,
        preferredTime: formData.preferredTime,
        requirements: formData.requirements || `Architect scoping call requested for ${formData.projectType} at ${formData.preferredTime}.`,
      });

      if (res.success && res.leadId) {
        setLeadId(res.leadId);
        setSubmitted(true);
      } else {
        setErrorMsg(res.error || 'Unable to schedule. Please try again.');
      }
    } catch {
      setErrorMsg('Network error. Please try again or reach out directly on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg(null);
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#282628]/40 backdrop-blur-xs"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-[#e5e2e0] p-5 sm:p-8 shadow-2xl z-10"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-[#58585e] hover:text-[#282628] hover:bg-black/5 transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Logo size="sm" />
                  <span className="text-[11px] font-bold text-[#574fff] uppercase tracking-wider bg-[#574fff]/10 px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#574fff]/20">
                    <Bot className="w-3 h-3" />
                    Telegram Synced
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                  Schedule Architect Call
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#58585e] font-medium">
                  Discuss your project scope, architecture, tech stack, and sprint roadmap. Submissions alert the VBUILD admin on Telegram instantly.
                </p>

                {errorMsg && (
                  <div className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 sm:space-y-4">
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
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#282628] placeholder-[#58585e]/60 focus:outline-none transition-all ${
                          errors.name ? 'border-rose-400 bg-rose-50/20' : 'border-[#e5e2e0] bg-white focus:border-[#574fff]'
                        }`}
                      />
                    </div>
                    {errors.name && <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#282628] mb-1">
                        Work Email <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#58585e] absolute left-3.5 top-3" />
                        <input
                          type="email"
                          placeholder="alex@startup.io"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: '' });
                          }}
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#282628] placeholder-[#58585e]/60 focus:outline-none transition-all ${
                            errors.email ? 'border-rose-400 bg-rose-50/20' : 'border-[#e5e2e0] bg-white focus:border-[#574fff]'
                          }`}
                        />
                      </div>
                      {errors.email && <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#282628] mb-1">
                        Phone / WhatsApp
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
                          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-[#282628] placeholder-[#58585e]/60 focus:outline-none transition-all ${
                            errors.phone ? 'border-rose-400 bg-rose-50/20' : 'border-[#e5e2e0] bg-white focus:border-[#574fff]'
                          }`}
                        />
                      </div>
                      {errors.phone && <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#282628] mb-1">
                        Project Category
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-[#e5e2e0] bg-white text-sm text-[#282628] focus:outline-none focus:border-[#574fff] transition-all"
                      >
                        <option value="Web Platform & SaaS">Web Platform &amp; SaaS</option>
                        <option value="Flutter Mobile App">Flutter Mobile App</option>
                        <option value="AI Agent & RAG Pipeline">AI Agent &amp; RAG Pipeline</option>
                        <option value="Codebase Audit & Refactor">Codebase Audit &amp; Refactor</option>
                        <option value="Dedicated Engineering Squad">Dedicated Squad</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#282628] mb-1">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-[#e5e2e0] bg-white text-sm text-[#282628] focus:outline-none focus:border-[#574fff] transition-all"
                      >
                        <option value="<$3k">&lt; $3,000</option>
                        <option value="$3k - $10k">$3,000 - $10,000</option>
                        <option value="$10k - $25k">$10,000 - $25,000</option>
                        <option value="$25k+">$25,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#282628] mb-1">
                      Preferred Call Time (EST / UTC)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['10:00 AM', '02:00 PM', '04:30 PM'].map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          onClick={() => setFormData({ ...formData, preferredTime: slot })}
                          className={`py-2 px-1 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                            formData.preferredTime === slot
                              ? 'border-[#282628] bg-[#f9f6f4] text-[#282628] font-bold shadow-2xs'
                              : 'border-[#e5e2e0] bg-white text-[#58585e] hover:border-slate-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-full bg-[#282628] hover:bg-[#3d3a3d] text-[#fcfbfa] font-semibold text-sm transition-all cursor-pointer active:scale-98 shadow-xs flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Dispatching to Telegram Bot...</span>
                        </>
                      ) : (
                        <span>Confirm Scoping Call Request</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#109356] border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold text-[#574fff] bg-[#574fff]/10 px-2.5 py-0.5 rounded-full">
                    Reference: {leadId}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif] pt-2">
                    Scoping Call Confirmed &amp; Synced!
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#58585e] max-w-xs mx-auto">
                    Your request for <strong className="text-[#282628]">{formData.preferredTime}</strong> was dispatched to the VBUILD admin on <strong>Telegram (@Vbuildbot)</strong>. We look forward to connecting with you.
                  </p>
                </div>
                <div className="pt-3">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-full bg-[#282628] text-[#fcfbfa] text-xs font-semibold cursor-pointer active:scale-95"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
