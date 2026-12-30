import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Info,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { Modal } from './Modal';
import { SERVICES, SERVICE_MAP, buildWhatsAppUrl } from '../data/triploniaData';
import {
  DemoSubmission,
  DestinationItem,
  ServiceItem,
  ServiceKey,
} from '../types/triplonia';
import { SmartImage } from './SmartImage';
import { DestinationArtwork } from './DestinationArtwork';

/* -------------------------------------------------------------------------- */
/* Consultation / Service Request Modal                                       */
/* -------------------------------------------------------------------------- */

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  presetService?: ServiceKey;
  presetDestination?: string;
  presetContext?: string;
  onSaveSubmission: (submission: DemoSubmission) => void;
}

export function ConsultationModal({
  open,
  onClose,
  presetService = 'visa-assistance',
  presetDestination,
  presetContext,
  onSaveSubmission,
}: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceKey>(presetService);
  const [destination, setDestination] = useState(
    presetDestination || SERVICE_MAP[presetService].destinations[0]
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<DemoSubmission | null>(null);

  useEffect(() => {
    if (open) {
      setService(presetService);
      setDestination(
        presetDestination || SERVICE_MAP[presetService].destinations[0]
      );
      setMessage(presetContext || '');
      setErrors({});
      setSubmittedSummary(null);
      setSubmitting(false);
    }
  }, [open, presetService, presetDestination, presetContext]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!destination.trim()) {
      next.destination = 'Please specify your destination.';
    }
    if (!consent) {
      next.consent = 'Please confirm consent so we can save your enquiry summary.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const record: DemoSubmission = {
        id: `demo-${Date.now()}`,
        kind: 'consultation',
        createdAt: new Date().toISOString(),
        summary: `${SERVICE_MAP[service].title} · ${destination.trim()}`,
        details: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || 'Not provided',
          service: SERVICE_MAP[service].title,
          destination: destination.trim(),
          preferredDate: preferredDate || 'Flexible',
          message: message.trim() || 'No additional notes',
        },
      };
      onSaveSubmission(record);
      setSubmittedSummary(record);
      setSubmitting(false);
    }, 350);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={submittedSummary ? 'Demo Request Saved' : 'Book a Consultation'}
      subtitle={
        submittedSummary
          ? 'Your enquiry details are stored locally in this browser demo.'
          : 'Tell us about your plans and preferred service to prepare a clear consultation brief.'
      }
      maxWidth="max-w-xl"
    >
      {submittedSummary ? (
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-xl bg-[#F7F5FF] p-4 border border-[#6335F5]/20">
            <CheckCircle2 className="h-5 w-5 text-[#6335F5] mt-0.5 shrink-0" />
            <div className="text-sm leading-relaxed text-[#10152B]">
              <p className="font-semibold">
                Thank you, {submittedSummary.details.fullName}.
              </p>
              <p className="mt-1 text-slate-600">
                This is an interactive demo submission saved locally in your browser.
                No real booking or email has been transmitted to a live backend.
              </p>
            </div>
          </div>

          <dl className="divide-y divide-[#10152B]/8 rounded-xl border border-[#10152B]/10 text-sm">
            {Object.entries({
              Service: submittedSummary.details.service,
              Destination: submittedSummary.details.destination,
              'Preferred Date': submittedSummary.details.preferredDate,
              Email: submittedSummary.details.email,
              Phone: submittedSummary.details.phone,
            }).map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-4 px-4 py-2.5">
                <dt className="text-slate-500">{label}</dt>
                <dd className="font-medium text-[#10152B] text-right">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                `Hello Triplonia, my name is ${submittedSummary.details.fullName}. I just prepared a demo enquiry for ${submittedSummary.details.service} (${submittedSummary.details.destination}). Preferred date: ${submittedSummary.details.preferredDate}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Continue on WhatsApp
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-xl bg-[#F7F5FF] px-3.5 py-2.5 text-xs text-slate-700 border border-[#6335F5]/15">
            <Info className="h-4 w-4 text-[#6335F5] mt-0.5 shrink-0" />
            <span>
              Demo notice: Form submissions are validated and stored locally in your
              browser only—no live booking is sent.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="consult-name" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Full name <span className="text-[#6335F5]">*</span>
              </label>
              <input
                id="consult-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Adaobi Okafor"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#10152B] focus:border-[#6335F5] ${
                  errors.fullName ? 'border-red-500' : 'border-[#10152B]/15'
                }`}
              />
              {errors.fullName ? (
                <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="consult-email" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Email address <span className="text-[#6335F5]">*</span>
              </label>
              <input
                id="consult-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#10152B] focus:border-[#6335F5] ${
                  errors.email ? 'border-red-500' : 'border-[#10152B]/15'
                }`}
              />
              {errors.email ? (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="consult-phone" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Phone number <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                id="consult-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm text-[#10152B] focus:border-[#6335F5]"
              />
            </div>

            <div>
              <label htmlFor="consult-date" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Preferred date <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                id="consult-date"
                type="date"
                min={today}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm text-[#10152B] focus:border-[#6335F5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="consult-service" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Service of interest
              </label>
              <select
                id="consult-service"
                value={service}
                onChange={(e) => {
                  const next = e.target.value as ServiceKey;
                  setService(next);
                  setDestination(SERVICE_MAP[next].destinations[0]);
                }}
                className="w-full rounded-xl border border-[#10152B]/15 bg-white px-3.5 py-2.5 text-sm text-[#10152B] focus:border-[#6335F5]"
              >
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="consult-destination" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Destination <span className="text-[#6335F5]">*</span>
              </label>
              <input
                id="consult-destination"
                type="text"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g., London, United Kingdom"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#10152B] focus:border-[#6335F5] ${
                  errors.destination ? 'border-red-500' : 'border-[#10152B]/15'
                }`}
              />
              {errors.destination ? (
                <p className="mt-1 text-xs text-red-600">{errors.destination}</p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="consult-message" className="block text-xs font-semibold text-[#10152B] mb-1.5">
              Message &amp; goals
            </label>
            <textarea
              id="consult-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share target travel dates, study level, or questions..."
              className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm text-[#10152B] focus:border-[#6335F5] resize-none"
            />
          </div>

          <div>
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded accent-[#6335F5]"
              />
              <span className="text-xs leading-relaxed text-slate-600">
                I agree to be contacted regarding this enquiry and understand this
                interactive demo stores my request locally in the browser.
              </span>
            </label>
            {errors.consent ? (
              <p className="mt-1 text-xs text-red-600">{errors.consent}</p>
            ) : null}
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#10152B]/15 px-5 py-2.5 text-sm font-medium text-[#10152B] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6335F5] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {submitting ? 'Saving Request...' : 'Submit Demo Request'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}

/* -------------------------------------------------------------------------- */
/* Service Detail Modal                                                       */
/* -------------------------------------------------------------------------- */

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onStartEnquiry: (serviceKey: ServiceKey) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onStartEnquiry,
}: ServiceDetailModalProps) {
  return (
    <Modal
      open={Boolean(service)}
      onClose={onClose}
      title={service?.title || ''}
      subtitle="Triplonia Advisory Service"
    >
      {service ? (
        <div className="space-y-6">
          {service.image ? (
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#F7F5FF]">
              <SmartImage
                src={service.image}
                alt={service.title}
                fallbackTitle={service.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}

          <p className="text-sm sm:text-base leading-relaxed text-slate-700">
            {service.detailSummary}
          </p>

          <div>
            <h3 className="text-sm font-bold text-[#10152B]">What is included</h3>
            <ul className="mt-3 space-y-2.5">
              {service.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-[#6335F5] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#F7F5FF] p-4 border border-[#6335F5]/12">
            <h3 className="text-sm font-bold text-[#10152B]">Typical preparation flow</h3>
            <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
              {service.typicalSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="font-semibold text-[#6335F5] tabular-nums shrink-0">
                    {i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-3 pt-2 border-t border-[#10152B]/8">
            <p className="text-xs text-slate-500">
              Final decisions rest with relevant authorities, universities, or employers.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartEnquiry(service.id);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors shrink-0 cursor-pointer"
            >
              Start Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}

/* -------------------------------------------------------------------------- */
/* Destination Detail Modal                                                   */
/* -------------------------------------------------------------------------- */

interface DestinationDetailModalProps {
  destination: DestinationItem | null;
  onClose: () => void;
  onEnquire: (service: ServiceKey, destinationLabel: string) => void;
}

export function DestinationDetailModal({
  destination,
  onClose,
  onEnquire,
}: DestinationDetailModalProps) {
  return (
    <Modal
      open={Boolean(destination)}
      onClose={onClose}
      title={destination ? `${destination.city}, ${destination.country}` : ''}
      subtitle={destination ? `${destination.category} · ${destination.bestFor}` : undefined}
    >
      {destination ? (
        <div className="space-y-5">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#10152B]">
            {destination.image ? (
              <SmartImage
                src={destination.image}
                alt={destination.alt}
                fallbackTitle={`${destination.city}, ${destination.country}`}
                className="h-full w-full object-cover"
              />
            ) : destination.artworkKey ? (
              <DestinationArtwork
                artworkKey={destination.artworkKey}
                ariaLabel={destination.alt}
              />
            ) : null}
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-slate-700">
            {destination.overview}
          </p>

          <div>
            <h3 className="text-sm font-bold text-[#10152B]">Destination highlights</h3>
            <ul className="mt-2.5 space-y-2">
              {destination.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <MapPin className="h-4 w-4 text-[#6335F5] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#10152B]">Available enquiry types</h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {destination.enquiryTypes.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onClose();
                    onEnquire(key, `${destination.city}, ${destination.country}`);
                  }}
                  className="rounded-lg border border-[#6335F5]/25 bg-[#F7F5FF] px-3 py-1.5 text-xs font-semibold text-[#6335F5] hover:bg-[#6335F5] hover:text-white transition-colors cursor-pointer"
                >
                  {SERVICE_MAP[key].title}
                </button>
              ))}
            </div>
          </div>

          {destination.illustrativeEstimate ? (
            <p className="rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-900 border border-amber-200/70">
              {destination.illustrativeEstimate}. Actual pricing varies by travel season,
              departure city, and availability.
            </p>
          ) : null}

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2 border-t border-[#10152B]/8">
            <a
              href={buildWhatsAppUrl(
                `Hello Triplonia, I would like to enquire about ${destination.city}, ${destination.country}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(
                  destination.enquiryTypes[0],
                  `${destination.city}, ${destination.country}`
                );
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors cursor-pointer"
            >
              Enquire About This Destination
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
