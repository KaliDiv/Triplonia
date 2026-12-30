import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_CONTACT, buildWhatsAppUrl } from '../data/triploniaData';
import { ServiceKey } from '../types/triplonia';

interface FooterProps {
  savedCount: number;
  onBookConsultation: (presetService?: ServiceKey) => void;
  onOpenServiceDetail: (serviceKey: ServiceKey) => void;
  onOpenJobBoard: () => void;
  onOpenEmployerEnquiry: () => void;
  onOpenSavedRequests: () => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({
  savedCount,
  onBookConsultation,
  onOpenServiceDetail,
  onOpenJobBoard,
  onOpenEmployerEnquiry,
  onOpenSavedRequests,
  onOpenLegal,
}: FooterProps) {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="contact" className="bg-[#10152B] text-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              A Nigerian travel and tours company supporting clients with visa
              application guidance, international university admissions, overseas
              career pathways, and customized travel itineraries.
            </p>
            <p className="mt-4 text-xs text-white/60">
              Company information: Reported Nigerian registration {BUSINESS_CONTACT.rcNumber}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onBookConsultation()}
                className="inline-flex items-center justify-center rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8B5CF6] transition-colors cursor-pointer"
              >
                Book a Consultation
              </button>
              <a
                href={buildWhatsAppUrl('Hello Triplonia, I would like to make an enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 px-4 py-2.5 text-sm font-semibold text-[#86EFAC] hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenServiceDetail('visa-assistance')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Visa Assistance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenServiceDetail('university-admissions')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  University Admissions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenJobBoard}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Overseas Jobs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenServiceDetail('tours-vacations')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Tours &amp; Vacations
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('about')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Why Triplonia
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('destinations')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Destinations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('universities')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  University Options
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenEmployerEnquiry}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Hire Talent
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Resources</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('checklist')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Document Checklist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('blog')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Travel Insights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('faqs')}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSavedRequests}
                  className="hover:text-[#F5B84B] transition-colors cursor-pointer text-left"
                >
                  Saved Requests{savedCount > 0 ? ` (${savedCount})` : ''}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact / Support */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Support</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#F5B84B] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Lagos &amp; Abuja, Nigeria</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-[#F5B84B] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_CONTACT.email}`}
                  className="hover:text-[#F5B84B] transition-colors break-all"
                >
                  {BUSINESS_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-[#F5B84B] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-16 sm:pb-0">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/65">
            <span>© {year} Triplonia. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
            <span aria-hidden="true">·</span>
            <span className="text-white/55">Interactive website demo</span>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
