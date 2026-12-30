import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { BUSINESS_CONTACT, buildWhatsAppUrl } from '../data/triploniaData';

const QUICK_TOPICS = [
  {
    id: 'visa',
    label: 'Visa Assistance',
    message:
      'Hello Triplonia, I would like guidance on a visa application (destination & preferred travel date: ).',
  },
  {
    id: 'admission',
    label: 'University Admission',
    message:
      'Hello Triplonia, I would like help exploring international university admissions and upcoming intakes.',
  },
  {
    id: 'jobs',
    label: 'Overseas Jobs',
    message:
      'Hello Triplonia Manpower, I would like information about overseas job readiness and current pathways.',
  },
  {
    id: 'tours',
    label: 'Tour Package Quote',
    message:
      'Hello Triplonia, please share options for a customized tour package (city, dates, and number of travelers: ).',
  },
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState(QUICK_TOPICS[0].id);
  const [customMessage, setCustomMessage] = useState(QUICK_TOPICS[0].message);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const selectTopic = (topicId: string) => {
    const found = QUICK_TOPICS.find((t) => t.id === topicId);
    if (!found) return;
    setSelectedTopicId(found.id);
    setCustomMessage(found.message);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(customMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const waUrl = buildWhatsAppUrl(customMessage.trim() || QUICK_TOPICS[0].message);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="WhatsApp quick chat launcher"
          className="animate-modal-enter w-[calc(100vw-2rem)] max-w-[360px] overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#10152B]/12"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 bg-[#10152B] px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shrink-0">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">
                  Chat on WhatsApp
                </p>
                <p className="mt-0.5 text-xs text-white/75">
                  {BUSINESS_CONTACT.hours}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp launcher"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3.5">
            <p className="text-xs text-slate-600 leading-relaxed">
              Choose a topic to pre-fill your WhatsApp message to our Lagos &amp;
              Abuja advisory desk.
            </p>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick enquiry topics">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => selectTopic(topic.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    selectedTopicId === topic.id
                      ? 'bg-[#6335F5] text-white'
                      : 'bg-[#F7F5FF] text-[#10152B] hover:bg-[#EFEAFF]'
                  }`}
                >
                  {topic.label}
                </button>
              ))}
            </div>

            <div>
              <label htmlFor="wa-message-input" className="sr-only">
                WhatsApp message
              </label>
              <textarea
                id="wa-message-input"
                rows={3}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full rounded-xl border border-[#10152B]/15 bg-[#F7F5FF]/45 px-3 py-2.5 text-xs leading-relaxed text-[#10152B] focus:border-[#25D366] focus:bg-white resize-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Open WhatsApp
                <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy message"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#10152B]/15 text-[#10152B] hover:bg-[#F7F5FF] transition-colors shrink-0 cursor-pointer"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {BUSINESS_CONTACT.isDemoContact ? (
              <p className="text-[11px] leading-snug text-slate-500">
                Demo line configured ({BUSINESS_CONTACT.phoneDisplay}). Replace
                with your official WhatsApp Business number before launch.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp quick chat' : 'Chat with Triplonia on WhatsApp'}
        className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-[#25D366] px-4 sm:px-5 text-white shadow-lg shadow-[#10152B]/20 hover:bg-[#1EBE5B] active:scale-[0.98] transition-all cursor-pointer"
      >
        {open ? (
          <X className="h-6 w-6 shrink-0" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
        )}
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
          {open ? 'Close' : 'WhatsApp Us'}
        </span>
      </button>
    </div>
  );
}
