import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bot, CheckCircle2, AlertCircle, Send, ExternalLink, RefreshCw, KeyRound, MessageSquare } from 'lucide-react';
import { getTelegramStatus, testTelegramConnection, setTelegramChatId, TelegramStatus } from '../services/leadService';

interface TelegramStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TelegramStatusModal: React.FC<TelegramStatusModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<TelegramStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message?: string; error?: string } | null>(null);
  const [manualChatId, setManualChatId] = useState('');
  const [savingChatId, setSavingChatId] = useState(false);

  const fetchStatus = async () => {
    setLoading(true);
    const data = await getTelegramStatus();
    setStatus(data);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      fetchStatus();
      setTestResult(null);
    }
  }, [isOpen]);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const res = await testTelegramConnection();
    setTestResult(res);
    setTesting(false);
    fetchStatus();
  };

  const handleSaveChatId = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualChatId.trim()) return;
    setSavingChatId(true);
    const res = await setTelegramChatId(manualChatId.trim());
    setTestResult(res);
    setSavingChatId(false);
    fetchStatus();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#282628]/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-[#e5e2e0] p-6 sm:p-8 shadow-2xl z-10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-[#58585e] hover:text-[#282628] hover:bg-black/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#574fff]/10 text-[#574fff] flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-bold text-[#282628] font-['Host_Grotesk',sans-serif]">
                Telegram Bot Integration
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#58585e] font-medium mb-5">
              Live link to <strong>@{status?.botUsername || 'Vbuildbot'}</strong> for instant lead notifications.
            </p>

            {/* Connection Status Box */}
            <div className="p-4 rounded-xl border border-[#e5e2e0] bg-[#f9f6f4] space-y-3 mb-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#58585e]">Bot Status:</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-[#109356]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#109356] animate-pulse" />
                  Bot Online (@{status?.botUsername || 'Vbuildbot'})
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#58585e]">Admin Chat Linked:</span>
                {status?.chatId ? (
                  <span className="text-xs font-mono font-semibold text-[#109356] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    ID: {status.chatId} {status.chatTitle ? `(${status.chatTitle})` : ''}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    Awaiting /start in Telegram
                  </span>
                )}
              </div>
            </div>

            {/* Step to link */}
            {!status?.chatId && (
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-[#282628] space-y-2 mb-5">
                <div className="font-bold flex items-center gap-1.5 text-[#574fff]">
                  <MessageSquare className="w-4 h-4" />
                  <span>How to connect your Telegram chat in 1 click:</span>
                </div>
                <ol className="list-decimal pl-4 space-y-1 text-[#58585e]">
                  <li>
                    Open{' '}
                    <a
                      href="https://t.me/Vbuildbot"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#574fff] font-bold underline inline-flex items-center gap-0.5"
                    >
                      t.me/Vbuildbot <ExternalLink className="w-2.5 h-2.5" />
                    </a>{' '}
                    in your Telegram app.
                  </li>
                  <li>Click <strong>Start</strong> or send any message to the bot.</li>
                  <li>
                    Return here and click <strong>"Check &amp; Send Test Alert"</strong> below!
                  </li>
                </ol>
              </div>
            )}

            {/* Test alert result */}
            {testResult && (
              <div
                className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 mb-4 ${
                  testResult.success
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}
              >
                {testResult.success ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#109356]" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                )}
                <span>{testResult.message || testResult.error}</span>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handleTest}
                  disabled={testing}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#282628] text-white text-xs font-semibold hover:bg-[#3d3a3d] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 active:scale-98"
                >
                  {testing ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Checking Telegram...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Check &amp; Send Test Alert</span>
                    </>
                  )}
                </button>

                <button
                  onClick={fetchStatus}
                  disabled={loading}
                  className="p-2.5 rounded-xl border border-[#e5e2e0] hover:bg-slate-50 transition-colors cursor-pointer"
                  title="Refresh Status"
                >
                  <RefreshCw className={`w-4 h-4 text-[#58585e] ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {/* Manual Chat ID override */}
              <details className="text-xs text-[#58585e] pt-2">
                <summary className="cursor-pointer hover:text-[#282628] font-medium select-none">
                  Manual Chat ID / Group Configuration (Optional)
                </summary>
                <form onSubmit={handleSaveChatId} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. 123456789 or -100xxxxxxxx"
                    value={manualChatId}
                    onChange={(e) => setManualChatId(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg border border-[#e5e2e0] bg-white text-xs focus:outline-none focus:border-[#574fff]"
                  />
                  <button
                    type="submit"
                    disabled={savingChatId}
                    className="px-3 py-2 rounded-lg bg-[#574fff] text-white font-semibold text-xs cursor-pointer hover:bg-indigo-600 disabled:opacity-50"
                  >
                    Save
                  </button>
                </form>
              </details>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
