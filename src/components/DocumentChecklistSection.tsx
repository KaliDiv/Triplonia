import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckSquare,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Square,
} from 'lucide-react';
import {
  DOCUMENT_CHECKLISTS,
  buildWhatsAppUrl,
} from '../data/triploniaData';
import { ServiceKey } from '../types/triplonia';

interface DocumentChecklistSectionProps {
  onBookWithContext: (
    service: ServiceKey,
    destination: string,
    context: string
  ) => void;
}

export function DocumentChecklistSection({
  onBookWithContext,
}: DocumentChecklistSectionProps) {
  const [routeId, setRouteId] = useState(DOCUMENT_CHECKLISTS[0].id);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const activeRoute = useMemo(
    () =>
      DOCUMENT_CHECKLISTS.find((route) => route.id === routeId) ||
      DOCUMENT_CHECKLISTS[0],
    [routeId]
  );

  const toggleItem = (item: string) => {
    const key = `${activeRoute.id}::${item}`;
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetCurrent = () => {
    setCheckedMap((prev) => {
      const next = { ...prev };
      activeRoute.items.forEach((item) => {
        delete next[`${activeRoute.id}::${item}`];
      });
      return next;
    });
  };

  const completedCount = activeRoute.items.filter(
    (item) => checkedMap[`${activeRoute.id}::${item}`]
  ).length;
  const totalCount = activeRoute.items.length;
  const readinessPct = Math.round((completedCount / totalCount) * 100);

  const missingItems = activeRoute.items.filter(
    (item) => !checkedMap[`${activeRoute.id}::${item}`]
  );

  const summaryText = `Hello Triplonia, I checked my ${activeRoute.label} document readiness (${completedCount}/${totalCount} ready — ${readinessPct}%). Missing items: ${
    missingItems.length > 0 ? missingItems.join('; ') : 'None — ready for review!'
  }.`;

  return (
    <section id="checklist" className="cv-auto py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Intro column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#6335F5]">
              Free preparation tool
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10152B]">
              Check your document readiness before you apply
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Pick a route, tick what you already have ready, and send your
              checklist straight to our advisors on WhatsApp or attach it to a
              consultation request.
            </p>

            {/* Route selector */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Select travel or study route"
            >
              {DOCUMENT_CHECKLISTS.map((route) => {
                const selected = route.id === routeId;
                return (
                  <button
                    key={route.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setRouteId(route.id)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#6335F5] text-white shadow-sm'
                        : 'bg-[#F7F5FF] text-[#10152B] hover:bg-[#EFEAFF]'
                    }`}
                  >
                    {route.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl bg-[#F7F5FF] p-5 border border-[#6335F5]/12">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#10152B]">
                  Readiness progress
                </span>
                <span className="text-sm font-bold text-[#6335F5] tabular-nums">
                  {completedCount}/{totalCount} ({readinessPct}%)
                </span>
              </div>
              <div
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white"
                role="progressbar"
                aria-valuenow={readinessPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${activeRoute.label} document readiness`}
              >
                <div
                  className="h-full rounded-full bg-[#6335F5] transition-all duration-300"
                  style={{ width: `${readinessPct}%` }}
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {activeRoute.note}
              </p>
            </div>
          </div>

          {/* Interactive Checklist Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#10152B]/10 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#F7F5FF]/60 border-b border-[#10152B]/8">
              <div>
                <h3 className="text-base font-bold text-[#10152B]">
                  {activeRoute.label} Checklist
                </h3>
                <p className="text-xs text-slate-600">
                  Typical starting items for Nigerian applicants
                </p>
              </div>
              {completedCount > 0 ? (
                <button
                  type="button"
                  onClick={resetCurrent}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#6335F5] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              ) : null}
            </div>

            <ul className="divide-y divide-[#10152B]/8">
              {activeRoute.items.map((item) => {
                const checked = Boolean(checkedMap[`${activeRoute.id}::${item}`]);
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item)}
                      aria-pressed={checked}
                      className="flex w-full items-start gap-3.5 px-6 py-4 text-left hover:bg-[#F7F5FF]/45 transition-colors cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare
                          className="h-5 w-5 text-[#6335F5] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="h-5 w-5 text-slate-400 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-sm leading-relaxed ${
                          checked
                            ? 'text-[#10152B] font-medium'
                            : 'text-slate-700'
                        }`}
                      >
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="px-6 py-5 bg-[#F7F5FF]/40 border-t border-[#10152B]/8 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(summaryText)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp
                <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() =>
                  onBookWithContext(
                    activeRoute.service,
                    activeRoute.destination,
                    `Document Readiness Check (${activeRoute.label}): ${completedCount}/${totalCount} ready (${readinessPct}%). Missing: ${
                      missingItems.length > 0 ? missingItems.join(', ') : 'None'
                    }.`
                  )
                }
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#10152B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6335F5] transition-colors cursor-pointer"
              >
                Book Review Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
