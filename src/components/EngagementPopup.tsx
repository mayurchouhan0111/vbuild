import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MessageCircle, Send, CheckCircle2, Sparkles, ChevronDown, User, Mail } from 'lucide-react';
import { VBuildEmblem } from './Logo';
import { submitLead, isValidEmail } from '../services/leadService';

interface EngagementPopupProps {
  onOpenDetailedModal?: () => void;
}

export const EngagementPopup: React.FC<EngagementPopupProps> = ({ onOpenDetailedModal }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showQuickForm, setShowQuickForm] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    // Check if dismissed previously in this session
    const isDismissed = sessionStorage.getItem('vbuild_engagement_dismissed');
    if (isDismissed) return;

    // Show after 22 seconds of visitor engagement
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 22000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('vbuild_engagement_dismissed', 'true');
  };

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }

    if (!contact.trim()) {
      setErrorMsg('Please enter your email or phone number.');
      return;
    }

    setIsSubmitting(true);

    const isEmail = contact.includes('@');

    try {
      const res = await submitLead({
        type: 'Quick Engagement Callback Request',
        name,
        email: isEmail ? contact.trim() : `${name.toLowerCase().replace(/\s+/g, '')}@quick-lead.vbuild`,
        phone: !isEmail ? contact.trim() : undefined,
        service: 'Quick Consultation',
        requirements: note.trim() || 'Visitor requested a quick callback via website engagement popup.',
      });

      if (res.success) {
        setSubmitted(true);
        sessionStorage.setItem('vbuild_engagement_dismissed', 'true');
        setTimeout(() => {
          setIsVisible(false);
        }, 4000);
      } else {
        setErrorMsg(res.error || 'Failed to submit. Please try WhatsApp instead.');
      }
    } catch {
      setErrorMsg('Connection error. Please try WhatsApp directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 max-w-sm sm:w-[380px] pointer-events-auto"
        >
          <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-[#e5e2e0] p-5 shadow-xl shadow-[#282628]/10 text-[#282628] relative overflow-hidden">
            {/* Subtle Top Gradient Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#574fff] via-[#8c85ff] to-[#38bdf8]" />

            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-[#58585e] hover:text-[#282628] hover:bg-black/5 transition-colors cursor-pointer"
              aria-label="Dismiss message"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <div>
                {/* Header row */}
                <div className="flex items-center gap-2.5 mb-2.5">
                  <VBuildEmblem sizeClass="w-7 h-7" />
                  <div>
                    <div className="flex items-center gap-1.5 leading-none">
                      <span className="w-2 h-2 rounded-full bg-[#109356] inline-block animate-pulse" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#109356]">
                        Architect On Duty
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-[#282628] font-['Host_Grotesk',sans-serif] mt-0.5">
                      Have a project in mind? Let&apos;s talk.
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-[#58585e] font-medium leading-relaxed mb-4">
                  Whether you need a production MVP delivered in 14 days or technical advice on your product architecture, our team is ready to connect.
                </p>

                {/* 3 Main Action Triggers */}
                {!showQuickForm ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      {/* WhatsApp Button */}
                      <a
                        href="https://wa.me/916263850508?text=Hello%20VBUILD%20team,%20I'm%20exploring%20a%20project%20and%20would%20like%20to%20talk."
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleDismiss}
                        className="py-2.5 px-3 rounded-xl bg-[#109356] hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-2xs active:scale-95 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>

                      {/* Call Now Button */}
                      <a
                        href="tel:+916263850508"
                        onClick={handleDismiss}
                        className="py-2.5 px-3 rounded-xl bg-[#282628] hover:bg-[#3d3a3d] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-2xs active:scale-95 cursor-pointer"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call Now</span>
                      </a>
                    </div>

                    {/* Share Details Button */}
                    <button
                      onClick={() => setShowQuickForm(true)}
                      className="w-full py-2.5 px-3 rounded-xl border border-[#e5e2e0] hover:border-[#574fff] bg-[#f9f6f4] hover:bg-white text-[#282628] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-98"
                    >
                      <Send className="w-3.5 h-3.5 text-[#574fff]" />
                      <span>Share Details / Request Callback</span>
                    </button>

                    <div className="flex items-center justify-between pt-1 text-[11px] text-[#58585e]">
                      <span>Average response: &lt; 15 mins</span>
                      <button
                        onClick={handleDismiss}
                        className="hover:underline text-[#58585e]/80 cursor-pointer"
                      >
                        Maybe later
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Inline Micro Form for "Share Details" */
                  <form onSubmit={handleQuickSubmit} className="space-y-2.5">
                    {errorMsg && (
                      <div className="text-[11px] text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-200">
                        {errorMsg}
                      </div>
                    )}

                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#e5e2e0] text-xs text-[#282628] placeholder-[#58585e]/60 focus:outline-none focus:border-[#574fff]"
                      />
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder="Email or WhatsApp Number"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#e5e2e0] text-xs text-[#282628] placeholder-[#58585e]/60 focus:outline-none focus:border-[#574fff]"
                      />
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder="Brief note (e.g. Flutter mobile app, SaaS MVP)"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#e5e2e0] text-xs text-[#282628] placeholder-[#58585e]/60 focus:outline-none focus:border-[#574fff]"
                      />
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 py-2 rounded-lg bg-[#282628] hover:bg-[#3d3a3d] text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Sending to Telegram...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3 h-3" />
                            <span>Submit Request</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowQuickForm(false)}
                        className="px-3 py-2 rounded-lg border border-[#e5e2e0] text-xs text-[#58585e] hover:text-[#282628] transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              /* Success State */
              <div className="py-4 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-[#109356] border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                  Request Dispatched to Telegram!
                </h4>
                <p className="text-xs text-[#58585e]">
                  Our lead architect will contact you shortly via <strong>{contact}</strong>.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
