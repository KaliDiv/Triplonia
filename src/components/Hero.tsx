import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Globe2,
  GraduationCap,
  MapPin,
  Plane,
} from 'lucide-react';
import { HERO_SLIDES, SERVICES, SERVICE_MAP } from '../data/triploniaData';
import { ServiceKey } from '../types/triplonia';
import { SmartImage } from './SmartImage';

interface HeroProps {
  onExploreServices: () => void;
  onStartRequest: (service: ServiceKey, destination: string) => void;
}

export function Hero({ onExploreServices, onStartRequest }: HeroProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceKey>('visa-assistance');
  const [selectedDestination, setSelectedDestination] = useState<string>(
    SERVICE_MAP['visa-assistance'].destinations[0]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleServiceChange = (nextService: ServiceKey) => {
    setSelectedService(nextService);
    setSelectedDestination(SERVICE_MAP[nextService].destinations[0]);
  };

  const activeSlide = HERO_SLIDES[slideIndex];
  const destinationOptions = SERVICE_MAP[selectedService].destinations;

  return (
    <section
      id="home"
      aria-label="Hero showcase"
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-width cinematic image stage */}
      <div className="relative w-full min-h-[560px] lg:min-h-[640px] flex items-center bg-[#10152B] overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const shouldRender = idx === 0 || idx === slideIndex || idx === (slideIndex + 1) % HERO_SLIDES.length;
          return (
            <div
              key={slide.id}
              aria-hidden={idx !== slideIndex}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === slideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {shouldRender ? (
                <SmartImage
                  src={slide.image}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  objectPosition={slide.objectPosition}
                  fallbackTitle={`${slide.cityLabel}, ${slide.country}`}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>
          );
        })}

        {/* Measured navy gradient scrim for crisp WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#10152B]/92 via-[#10152B]/72 to-[#10152B]/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#10152B]/78 via-transparent to-[#10152B]/24"
        />

        {/* Foreground content */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pb-32 lg:pt-20 lg:pb-36">
          <div className="max-w-2xl animate-fade-up">
            <h1 className="text-[clamp(2.25rem,4.4vw,3.85rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Your journey to a{' '}
              <span className="text-[#C4B5FD]">world of opportunities</span>{' '}
              starts here.
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-white/85">
              From visa applications and university admissions to overseas careers
              and unforgettable trips, Triplonia helps you move forward with
              confidence.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6335F5] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#6335F5]/25 hover:bg-[#5226E0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onStartRequest(selectedService, selectedDestination)}
                className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/18 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a Consultation
              </button>
            </div>

            {/* Subtle Trust Line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <Plane className="h-4 w-4 text-[#F5B84B]" aria-hidden="true" />
                Travel
              </span>
              <span aria-hidden="true" className="text-white/40">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-[#F5B84B]" aria-hidden="true" />
                Education
              </span>
              <span aria-hidden="true" className="text-white/40">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-[#F5B84B]" aria-hidden="true" />
                Careers
              </span>
            </div>
          </div>

          {/* Slide indicator & carousel controls */}
          <div className="mt-10 lg:mt-0 lg:absolute lg:right-8 lg:bottom-32 flex items-center justify-between lg:justify-end gap-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-white/90">
              <MapPin className="h-3.5 w-3.5 text-[#F5B84B]" aria-hidden="true" />
              <span>
                {activeSlide.cityLabel}, {activeSlide.country}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous destination photo"
                onClick={() =>
                  setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#10152B]/45 text-white hover:bg-[#10152B]/75 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    aria-label={`Show ${slide.cityLabel}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === slideIndex ? 'w-6 bg-[#F5B84B]' : 'w-2 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next destination photo"
                onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#10152B]/45 text-white hover:bg-[#10152B]/75 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Travel Planning Panel */}
      <div className="relative z-20 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-14 lg:-mt-16">
        <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-xl shadow-[#10152B]/10 border border-[#10152B]/8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onStartRequest(selectedService, selectedDestination);
            }}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          >
            <div className="md:col-span-4">
              <label
                htmlFor="planner-service"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Service you need
              </label>
              <div className="relative">
                <select
                  id="planner-service"
                  value={selectedService}
                  onChange={(e) => handleServiceChange(e.target.value as ServiceKey)}
                  className="w-full appearance-none rounded-xl border border-[#10152B]/15 bg-[#F7F5FF]/55 px-4 py-3 pr-10 text-sm font-medium text-[#10152B] hover:border-[#6335F5]/40 focus:border-[#6335F5] focus:bg-white transition-colors cursor-pointer"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.plannerLabel}
                    </option>
                  ))}
                </select>
                <ChevronRight
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 rotate-90 text-slate-500"
                />
              </div>
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="planner-destination"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Preferred destination
              </label>
              <div className="relative">
                <Globe2
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6335F5]"
                />
                <select
                  id="planner-destination"
                  value={selectedDestination}
                  onChange={(e) => setSelectedDestination(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#10152B]/15 bg-[#F7F5FF]/55 pl-10 pr-10 py-3 text-sm font-medium text-[#10152B] hover:border-[#6335F5]/40 focus:border-[#6335F5] focus:bg-white transition-colors cursor-pointer"
                >
                  {destinationOptions.map((dest) => (
                    <option key={dest} value={dest}>
                      {dest}
                    </option>
                  ))}
                </select>
                <ChevronRight
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 rotate-90 text-slate-500"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#10152B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6335F5] transition-colors whitespace-nowrap cursor-pointer"
              >
                Start Your Request
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
