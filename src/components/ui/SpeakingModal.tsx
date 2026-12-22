import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Loader2 } from 'lucide-react';

interface SpeakingModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

export function SpeakingModal({
  isOpen,
  initialTopic = 'Keynotes',
  onClose,
}: SpeakingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState(initialTopic);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInquiryType(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 80);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 12) {
      setError('Please share a brief note about your inquiry (at least 12 characters).');
      return;
    }

    setStatus('submitting');
    // TODO: connect to real inquiry endpoint or CRM provider
    window.setTimeout(() => {
      setStatus('success');
    }, 750);
  };

  const resetAndClose = () => {
    onClose();
    window.setTimeout(() => {
      setStatus('idle');
      setError('');
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    }, 250);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="speaking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-ink/75 backdrop-blur-sm"
          />

          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl rounded-[24px] bg-ivory text-ink border border-stone shadow-2xl overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-stone sm:px-8 sm:pt-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-evergreen/75">
                  Speaking &amp; Media Desk
                </p>
                <h2
                  id="speaking-modal-title"
                  className="mt-1 text-2xl font-semibold tracking-tight text-ink"
                >
                  Start a conversation
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="w-10 h-10 rounded-full border border-stone bg-white flex items-center justify-center text-ink/75 hover:text-ink hover:border-evergreen/40 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
              {status === 'success' ? (
                <div className="py-10 text-center">
                  <div className="mx-auto w-14 h-14 rounded-full bg-evergreen text-amber flex items-center justify-center mb-5">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-ink tracking-tight">
                    Inquiry received
                  </h3>
                  <p className="mt-2 text-sm text-ink/70 max-w-sm mx-auto leading-relaxed">
                    Thank you, {name.trim()}. This form is a demo submission—wire the live inbox
                    endpoint before launch to route inquiries to Codie’s team.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-7 px-6 py-3 rounded-full bg-evergreen text-ivory text-sm font-medium hover:bg-deep-moss transition-colors"
                  >
                    Back to site
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inq-name" className="block text-xs font-medium text-ink/80 mb-1.5">
                        Name *
                      </label>
                      <input
                        ref={firstInputRef}
                        id="inq-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone text-sm text-ink placeholder:text-ink/40 focus:border-evergreen outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-email" className="block text-xs font-medium text-ink/80 mb-1.5">
                        Email *
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone text-sm text-ink placeholder:text-ink/40 focus:border-evergreen outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inq-company" className="block text-xs font-medium text-ink/80 mb-1.5">
                        Company / Publication
                      </label>
                      <input
                        id="inq-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Organization name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone text-sm text-ink placeholder:text-ink/40 focus:border-evergreen outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-type" className="block text-xs font-medium text-ink/80 mb-1.5">
                        Inquiry Type
                      </label>
                      <select
                        id="inq-type"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone text-sm text-ink focus:border-evergreen outline-none transition-colors"
                      >
                        <option value="Keynotes">Keynotes</option>
                        <option value="Podcasts & Media">Podcasts &amp; Media</option>
                        <option value="Brand Partnerships">Brand Partnerships</option>
                        <option value="General Press">General Press</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-message" className="block text-xs font-medium text-ink/80 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share event dates, audience, timeline, or context..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone text-sm text-ink placeholder:text-ink/40 focus:border-evergreen outline-none transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-alert-clay font-medium" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="font-mono text-[10px] text-ink/55">
                      Demo submit · TODO connect provider
                    </span>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-amber text-ink text-sm font-semibold hover:brightness-95 transition-all disabled:opacity-70"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Send inquiry'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
