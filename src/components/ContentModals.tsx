import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Modal } from './Modal';
import { ArticleItem } from '../types/triplonia';
import { SmartImage } from './SmartImage';

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
  onBookConsultation: () => void;
}

export function ArticleModal({
  article,
  onClose,
  onBookConsultation,
}: ArticleModalProps) {
  return (
    <Modal
      open={Boolean(article)}
      onClose={onClose}
      title={article?.title || ''}
      subtitle={
        article
          ? `${article.category} · ${article.date} · ${article.readTime}`
          : undefined
      }
      maxWidth="max-w-3xl"
    >
      {article ? (
        <article className="space-y-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6335F5] hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Travel Insights
          </button>

          {article.image ? (
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#F7F5FF]">
              <SmartImage
                src={article.image}
                alt={article.alt}
                fallbackTitle={article.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}

          <p className="text-base font-medium leading-relaxed text-[#10152B]">
            {article.excerpt}
          </p>

          <div className="space-y-5 text-sm sm:text-[15px] leading-relaxed text-slate-700">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="text-lg font-bold text-[#10152B] mb-2">
                  {section.heading}
                </h3>
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="rounded-xl bg-[#F7F5FF] p-5 border border-[#6335F5]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#10152B]">
                Written by {article.author}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Need personalized guidance for your upcoming plans?
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookConsultation();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors shrink-0 cursor-pointer"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      ) : null}
    </Modal>
  );
}

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  const isPrivacy = doc === 'privacy';

  return (
    <Modal
      open={Boolean(doc)}
      onClose={onClose}
      title={isPrivacy ? 'Privacy Policy (Demo Notice)' : 'Terms of Use (Demo Notice)'}
      subtitle="Triplonia interactive website demonstration"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        {isPrivacy ? (
          <>
            <p>
              This interactive website demonstration for Triplonia operates entirely
              within your web browser. Any information entered into consultation forms,
              job board demo applications, employer enquiries, or the newsletter box is
              stored locally using browser <code>localStorage</code> and is not sent to
              an external server or third-party email service.
            </p>
            <p>
              When connected to a production backend in the future, Triplonia collects
              only information necessary to respond to client travel, education, or
              recruitment enquiries and handles personal records responsibly.
            </p>
            <p>
              You may clear any locally saved demo entries at any time by clearing your
              browser site data.
            </p>
          </>
        ) : (
          <>
            <p>
              This website is a presentation demo prepared for Triplonia, a Nigerian
              travel and tours company (reported registration RC 8275903).
            </p>
            <p>
              All sample tour estimates, illustrative job listings, and listed example
              universities are provided strictly for exploration and demonstration. They
              do not constitute binding offers, formal institutional partnerships, or
              guarantees of visa approval, university admission, or employment.
            </p>
            <p>
              Visa, immigration, admission, and employment decisions remain the sole
              responsibility of the relevant embassies, government authorities,
              universities, and employers.
            </p>
          </>
        )}

        <div className="flex justify-end pt-3 border-t border-[#10152B]/8">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#10152B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6335F5] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
