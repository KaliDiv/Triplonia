import { Check, Copy, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Modal } from './Modal';
import { DemoSubmission } from '../types/triplonia';

interface SavedRequestsModalProps {
  open: boolean;
  onClose: () => void;
  submissions: DemoSubmission[];
  onClearAll: () => void;
}

const KIND_LABELS: Record<DemoSubmission['kind'], string> = {
  consultation: 'Consultation Request',
  'job-application': 'Demo Job Application',
  'employer-enquiry': 'Employer Enquiry',
  newsletter: 'Newsletter Signup',
};

export function SavedRequestsModal({
  open,
  onClose,
  submissions,
  onClearAll,
}: SavedRequestsModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (item: DemoSubmission) => {
    const lines = [
      `${KIND_LABELS[item.kind]} — ${item.summary}`,
      ...Object.entries(item.details).map(([k, v]) => `${k}: ${v}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Saved Demo Requests"
      subtitle="Stored locally in this browser to demonstrate structured lead capture"
      maxWidth="max-w-2xl"
    >
      {submissions.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-600">
          No saved requests yet. Submit a consultation form, job application, or
          newsletter signup to see it recorded here.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#10152B]/10">
            <p className="text-xs text-slate-500 tabular-nums">
              {submissions.length} {submissions.length === 1 ? 'record' : 'records'} stored locally
            </p>
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all
            </button>
          </div>

          <ul className="divide-y divide-[#10152B]/10 rounded-xl border border-[#10152B]/10 overflow-hidden">
            {submissions.map((item) => (
              <li key={item.id} className="p-4 bg-white space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#6335F5]">
                      {KIND_LABELS[item.kind]} ·{' '}
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                    <h3 className="mt-0.5 text-sm font-bold text-[#10152B]">
                      {item.summary}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#10152B]/15 px-2.5 py-1.5 text-xs font-medium text-[#10152B] hover:bg-[#F7F5FF] cursor-pointer shrink-0"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-600 pt-1">
                  {Object.entries(item.details).map(([k, v]) => (
                    <div key={k} className="truncate">
                      <span className="font-medium text-slate-800 capitalize">{k}: </span>
                      <span>{v}</span>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Modal>
  );
}
