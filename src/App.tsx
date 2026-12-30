import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  ChevronDown,
  Clock,
  Compass,
  CreditCard,
  FileCheck2,
  Globe2,
  GraduationCap,
  Headphones,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  PlaneTakeoff,
  Route,
  Search,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  ARTICLES,
  BUSINESS_CONTACT,
  DESTINATIONS,
  FAQS,
  IMAGES,
  JOB_CATEGORIES,
  SERVICES,
  SERVICE_MAP,
  UNIVERSITIES,
  buildWhatsAppUrl,
} from './data/triploniaData';
import {
  ArticleCategory,
  ArticleItem,
  DemoSubmission,
  DestinationItem,
  JobCategory,
  ServiceItem,
  ServiceKey,
} from './types/triplonia';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SmartImage } from './components/SmartImage';
import { DestinationArtwork } from './components/DestinationArtwork';
import { DocumentChecklistSection } from './components/DocumentChecklistSection';
import { NewsletterBanner } from './components/NewsletterBanner';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { Footer } from './components/Footer';

const ConsultationModal = lazy(() =>
  import('./components/ServiceModals').then((m) => ({ default: m.ConsultationModal }))
);
const ServiceDetailModal = lazy(() =>
  import('./components/ServiceModals').then((m) => ({ default: m.ServiceDetailModal }))
);
const DestinationDetailModal = lazy(() =>
  import('./components/ServiceModals').then((m) => ({ default: m.DestinationDetailModal }))
);
const JobBoardModal = lazy(() =>
  import('./components/JobsAndEmployerModals').then((m) => ({ default: m.JobBoardModal }))
);
const EmployerEnquiryModal = lazy(() =>
  import('./components/JobsAndEmployerModals').then((m) => ({ default: m.EmployerEnquiryModal }))
);
const ArticleModal = lazy(() =>
  import('./components/ContentModals').then((m) => ({ default: m.ArticleModal }))
);
const LegalModal = lazy(() =>
  import('./components/ContentModals').then((m) => ({ default: m.LegalModal }))
);
const SavedRequestsModal = lazy(() =>
  import('./components/SavedRequestsModal').then((m) => ({ default: m.SavedRequestsModal }))
);

const STORAGE_KEY = 'triplonia_demo_submissions_v1';

function ServiceIcon({ name, className }: { name: ServiceItem['iconName']; className?: string }) {
  switch (name) {
    case 'file-check':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'compass':
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [submissions, setSubmissions] = useState<DemoSubmission[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as DemoSubmission[]) : [];
    } catch {
      return [];
    }
  });

  // Modal states
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultPresetService, setConsultPresetService] =
    useState<ServiceKey>('visa-assistance');
  const [consultPresetDestination, setConsultPresetDestination] = useState<
    string | undefined
  >(undefined);
  const [consultPresetContext, setConsultPresetContext] = useState<
    string | undefined
  >(undefined);

  const [activeServiceDetail, setActiveServiceDetail] =
    useState<ServiceItem | null>(null);
  const [activeDestination, setActiveDestination] =
    useState<DestinationItem | null>(null);
  const [jobBoardOpen, setJobBoardOpen] = useState(false);
  const [jobBoardCategory, setJobBoardCategory] = useState<JobCategory | 'All'>(
    'All'
  );
  const [employerModalOpen, setEmployerModalOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [savedRequestsOpen, setSavedRequestsOpen] = useState(false);

  // Interactive page toggles & filters
  const [showAllDestinations, setShowAllDestinations] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [blogFilter, setBlogFilter] = useState<ArticleCategory | 'All'>('All');
  const [showAllArticles, setShowAllArticles] = useState(false);

  const handleSaveSubmission = useCallback((record: DemoSubmission) => {
    setSubmissions((prev) => {
      const next = [record, ...prev].slice(0, 25);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors in restricted browsing modes
      }
      return next;
    });
  }, []);

  const handleClearSubmissions = useCallback(() => {
    setSubmissions([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  }, []);

  const openConsultation = useCallback(
    (service?: ServiceKey, destination?: string, context?: string) => {
      setConsultPresetService(service || 'visa-assistance');
      setConsultPresetDestination(destination);
      setConsultPresetContext(context);
      setConsultOpen(true);
    },
    []
  );

  const openJobBoard = useCallback((category: JobCategory | 'All' = 'All') => {
    setJobBoardCategory(category);
    setJobBoardOpen(true);
  }, []);

  // Scroll spy for header active nav + gentle scroll-reveal observer
  useEffect(() => {
    const sectionIds = [
      'home',
      'services',
      'destinations',
      'jobs',
      'about',
      'faqs',
      'blog',
      'contact',
    ];

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const visibleDestinations = useMemo(
    () =>
      showAllDestinations
        ? DESTINATIONS
        : DESTINATIONS.filter((item) => item.featured),
    [showAllDestinations]
  );

  const filteredArticles = useMemo(() => {
    const base =
      blogFilter === 'All'
        ? ARTICLES
        : ARTICLES.filter((article) => article.category === blogFilter);
    return showAllArticles || blogFilter !== 'All' ? base : base.slice(0, 3);
  }, [blogFilter, showAllArticles]);

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white text-[#10152B] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#6335F5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        onBookConsultation={(svc, dest) => openConsultation(svc, dest)}
        onOpenServiceDetail={(key) => setActiveServiceDetail(SERVICE_MAP[key])}
        onOpenJobBoard={() => openJobBoard('All')}
      />

      <main id="main-content">
        {/* ---------------------------------------------------------------- */}
        {/* 1. Hero Section + Overlapping Travel Planning Bar                */}
        {/* ---------------------------------------------------------------- */}
        <Hero
          onExploreServices={scrollToServices}
          onStartRequest={(svc, dest) => openConsultation(svc, dest)}
        />

        {/* ---------------------------------------------------------------- */}
        {/* 2. Quick Services Row                                            */}
        {/* ---------------------------------------------------------------- */}
        <section
          aria-label="Quick services"
          className="pt-14 pb-16 sm:pt-16 sm:pb-20 bg-white"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() =>
                    service.id === 'overseas-jobs'
                      ? openJobBoard('All')
                      : setActiveServiceDetail(service)
                  }
                  className="group flex flex-col text-left rounded-2xl bg-white p-6 border border-[#10152B]/10 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-[#6335F5]/30 transition-all duration-200 cursor-pointer h-full"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7F5FF] text-[#6335F5] group-hover:bg-[#6335F5] group-hover:text-white transition-colors duration-200">
                    <ServiceIcon name={service.iconName} className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-lg font-bold tracking-tight text-[#10152B]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6335F5]">
                    {service.id === 'overseas-jobs' ? 'Browse roles' : 'Learn more'}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 3. Explore Our Services (Alternating Editorial Feature Rows)     */}
        {/* ---------------------------------------------------------------- */}
        <section id="services" className="py-20 sm:py-24 bg-[#F7F5FF]">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl scroll-reveal">
              <p className="text-sm font-semibold text-[#6335F5]">
                Explore our services
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10152B]">
                Everything you need to go further
              </h2>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600">
                Personalized support for travel, education, and international
                career plans.
              </p>
            </div>

            <div className="mt-14 space-y-16 lg:space-y-24">
              {/* Row 1: Visa Processing & Job Placement */}
              <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 overflow-hidden rounded-[22px] bg-white shadow-md">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SmartImage
                      src={IMAGES.visaDesk}
                      alt="Nigerian female travel advisor reviewing a passport and visa forms with a Nigerian client and a white European colleague"
                      fallbackTitle="Visa Processing & Job Placement"
                      className="h-full w-full object-cover"
                      objectPosition="center 22%"
                    />
                  </div>
                </div>
                <div className="lg:col-span-6 lg:pl-4">
                  <p className="text-sm font-semibold text-[#6335F5]">
                    Visas &amp; Career Mobility
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10152B]">
                    Visa Processing &amp; Job Placement
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    Clear, step-by-step preparation for tourist, study, family
                    visit, and business visa applications alongside informed
                    overseas job placement guidance. We help you assemble complete
                    documentation and approach interviews with confidence.
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <FileCheck2 className="h-4 w-4 text-[#6335F5] shrink-0" aria-hidden="true" />
                      Document checklists tailored to your destination
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Briefcase className="h-4 w-4 text-[#6335F5] shrink-0" aria-hidden="true" />
                      CV alignment and overseas recruitment guidance
                    </li>
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveServiceDetail(SERVICE_MAP['visa-assistance'])
                      }
                      className="rounded-xl bg-[#6335F5] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors cursor-pointer"
                    >
                      Explore Visa Services
                    </button>
                    <button
                      type="button"
                      onClick={() => openConsultation('visa-assistance')}
                      className="rounded-xl border border-[#10152B]/15 bg-white px-5 py-3 text-sm font-semibold text-[#10152B] hover:border-[#6335F5] hover:text-[#6335F5] transition-colors cursor-pointer"
                    >
                      Get Started
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 2: Tours & Vacations (Reversed on desktop) */}
              <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 lg:order-2 overflow-hidden rounded-[22px] bg-white shadow-md">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SmartImage
                      src={IMAGES.toursWaterfront}
                      alt="Joyful group of Nigerian and white European friends strolling along a sunlit European waterfront promenade"
                      fallbackTitle="Tours & Vacations"
                      className="h-full w-full object-cover"
                      objectPosition="center 25%"
                    />
                  </div>
                </div>
                <div className="lg:col-span-6 lg:order-1 lg:pr-4">
                  <p className="text-sm font-semibold text-[#6335F5]">
                    Curated Travel Experiences
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10152B]">
                    Tours &amp; Vacations
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    Enjoy thoughtfully paced holidays designed around your schedule
                    and interests—whether relaxing closer to home in Lagos and
                    Abuja or exploring iconic cities across London, Paris, Rome,
                    Copenhagen, Oslo, Stockholm, and Amsterdam.
                  </p>
                  <p className="mt-3 text-sm text-slate-500">
                    Solo trips · Couple getaways · Family holidays · Corporate retreats
                  </p>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('destinations');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#10152B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6335F5] transition-colors cursor-pointer"
                    >
                      Explore Tours
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 3: University Admission Processing */}
              <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 overflow-hidden rounded-[22px] bg-white shadow-md">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SmartImage
                      src={IMAGES.universityCampus}
                      alt="Smiling Nigerian and white international university students walking across a modern sunlit campus with backpacks and notebooks"
                      fallbackTitle="University Admission Processing"
                      className="h-full w-full object-cover"
                      objectPosition="center 25%"
                    />
                  </div>
                </div>
                <div className="lg:col-span-6 lg:pl-4">
                  <p className="text-sm font-semibold text-[#6335F5]">
                    International Education
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10152B]">
                    University Admission Processing
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    Navigate undergraduate and postgraduate applications with
                    structured guidance. We assist with shortlisting suitable
                    institutions, reviewing personal statements, organizing
                    academic transcripts, and preparing for the study-visa stage.
                  </p>
                  <p className="mt-3 text-sm text-slate-500">
                    United Kingdom · Canada · United States · Finland · Europe
                  </p>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => openConsultation('university-admissions')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#6335F5] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors cursor-pointer"
                    >
                      Start Your Application
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 4. Featured Destinations                                         */}
        {/* ---------------------------------------------------------------- */}
        <section id="destinations" className="py-20 sm:py-24 bg-white">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 scroll-reveal">
              <div className="max-w-xl">
                <p className="text-sm font-semibold text-[#6335F5]">
                  Featured destinations
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10152B]">
                  Explore popular destinations
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Discover cities our clients explore for holidays, study
                  programs, family visits, and career journeys.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllDestinations((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10152B]/15 px-5 py-2.5 text-sm font-semibold text-[#10152B] hover:border-[#6335F5] hover:text-[#6335F5] transition-colors shrink-0 cursor-pointer"
              >
                {showAllDestinations
                  ? 'Show Featured Six'
                  : 'View All Destinations'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleDestinations.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setActiveDestination(dest)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#10152B] text-left shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  {dest.image ? (
                    <SmartImage
                      src={dest.image}
                      alt={dest.alt}
                      fallbackTitle={`${dest.city}, ${dest.country}`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : dest.artworkKey ? (
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                      <DestinationArtwork
                        artworkKey={dest.artworkKey}
                        ariaLabel={dest.alt}
                      />
                    </div>
                  ) : null}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#10152B]/90 via-[#10152B]/28 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#F5B84B]">
                        {dest.category}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-white leading-tight">
                        {dest.city}
                      </h3>
                      <p className="text-sm text-white/80">{dest.country}</p>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm group-hover:bg-[#6335F5] transition-colors shrink-0">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 5. How It Works                                                  */}
        {/* ---------------------------------------------------------------- */}
        <section id="how-it-works" className="py-20 sm:py-24 bg-[#F7F5FF]">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center scroll-reveal">
              <p className="text-sm font-semibold text-[#6335F5]">How it works</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10152B]">
                A clear path from first enquiry to departure
              </h2>
            </div>

            <div className="mt-14 relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {/* Connecting line on desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#6335F5]/20 via-[#6335F5]/45 to-[#6335F5]/20"
              />

              {[
                {
                  step: '01',
                  title: 'Choose Your Service',
                  description:
                    'Select visa assistance, university admissions, overseas jobs, or curated tours.',
                  icon: ListChecks,
                },
                {
                  step: '02',
                  title: 'Tell Us Your Plans',
                  description:
                    'Share your destination, timeline, and goals through our quick consultation brief.',
                  icon: MessageSquare,
                },
                {
                  step: '03',
                  title: 'Receive Guidance',
                  description:
                    'Get tailored checklists, program or route suggestions, and document feedback.',
                  icon: Route,
                },
                {
                  step: '04',
                  title: 'Prepare for Your Journey',
                  description:
                    'Move forward confidently with submission, interview, or itinerary readiness.',
                  icon: PlaneTakeoff,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative flex flex-col items-start lg:items-center lg:text-center rounded-2xl bg-white p-6 border border-[#10152B]/8 shadow-sm"
                  >
                    <div className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6335F5] text-white shadow-md shadow-[#6335F5]/20">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-xs font-semibold text-[#6335F5] tabular-nums">
                      Step {item.step}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#10152B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => openConsultation()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#10152B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#6335F5] transition-colors cursor-pointer"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 5b. Interactive Document Readiness Checklist                     */}
        {/* ---------------------------------------------------------------- */}
        <DocumentChecklistSection
          onBookWithContext={(service, destination, context) =>
            openConsultation(service, destination, context)
          }
        />

        {/* ---------------------------------------------------------------- */}
        {/* 6. University Showcase                                           */}
        {/* ---------------------------------------------------------------- */}
        <section id="universities" className="cv-auto py-20 sm:py-24 bg-[#F7F5FF]">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 scroll-reveal">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#6335F5]">
                  Study abroad exploration
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10152B]">
                  Explore university options
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Example institutions prospective students often explore with
                  our admission advisors across the UK, Canada, the United
                  States, and Finland. Listing an institution does not imply a
                  formal partnership.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openConsultation(
                    'university-admissions',
                    'United Kingdom',
                    'I would like admission guidance to explore suitable universities and intake deadlines.'
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6335F5] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors shrink-0 cursor-pointer"
              >
                Explore Admission Support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {UNIVERSITIES.map((uni) => (
                <button
                  key={uni.id}
                  type="button"
                  onClick={() =>
                    openConsultation(
                      'university-admissions',
                      `${uni.city}, ${uni.country}`,
                      `Enquiring about study options and entry criteria for ${uni.name}.`
                    )
                  }
                  className="group flex items-start gap-4 rounded-2xl bg-[#F7F5FF]/55 p-5 border border-[#10152B]/8 text-left hover:bg-white hover:border-[#6335F5]/30 hover:shadow-md transition-all cursor-pointer"
                >
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white tracking-tight"
                    style={{ backgroundColor: uni.accentColor }}
                  >
                    {uni.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#10152B] group-hover:text-[#6335F5] transition-colors leading-snug">
                      {uni.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {uni.city}, {uni.country}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">{uni.focusAreas}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 7. Triplonia Manpower                                            */}
        {/* ---------------------------------------------------------------- */}
        <section id="jobs" className="cv-auto py-20 sm:py-24 bg-white">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 scroll-reveal">
                <p className="text-sm font-semibold text-[#6335F5]">
                  International recruitment &amp; placement
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10152B]">
                  Triplonia Manpower
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Connecting African talent with international employment
                  opportunities through informed recruitment and placement
                  support. Explore occupational sectors below to browse our
                  illustrative demo job board.
                </p>

                <div
                  className="mt-6 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Occupational categories"
                >
                  {JOB_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => openJobBoard(category)}
                      className="rounded-lg border border-[#6335F5]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#10152B] hover:border-[#6335F5] hover:bg-[#6335F5] hover:text-white transition-colors cursor-pointer"
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => openJobBoard('All')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6335F5] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors cursor-pointer"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    Find a Job
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmployerModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10152B]/20 bg-white px-6 py-3 text-sm font-semibold text-[#10152B] hover:border-[#6335F5] hover:text-[#6335F5] transition-colors cursor-pointer"
                  >
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    Hire Talent
                  </button>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  Sample vacancies are illustrative demo entries. Employment and
                  work-authorization decisions rest with employers and relevant
                  authorities.
                </p>
              </div>

              <div className="lg:col-span-6 scroll-reveal">
                <div className="overflow-hidden rounded-[22px] bg-white shadow-lg">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SmartImage
                      src={IMAGES.manpowerTechnician}
                      alt="Nigerian male electrical technician and white female colleague in navy workwear collaborating over equipment in a bright modern workshop"
                      fallbackTitle="Triplonia Manpower"
                      className="h-full w-full object-cover"
                      objectPosition="center 20%"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 8. Why Choose Triplonia (Dark Navy Section)                      */}
        {/* ---------------------------------------------------------------- */}
        <section id="about" className="py-20 sm:py-24 bg-[#10152B] text-white">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl scroll-reveal">
              <p className="text-sm font-semibold text-[#F5B84B]">
                Why choose Triplonia
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Guidance built on clarity and preparation
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                Every journey has unique documents, timelines, and goals. Our
                approach focuses on honest preparation instead of unrealistic
                promises.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  title: 'Personalized Guidance',
                  description:
                    'Advice shaped around your destination, academic history, budget, or travel dates rather than one-size-fits-all templates.',
                  icon: UserCheck,
                },
                {
                  title: 'Clear Application Support',
                  description:
                    'Structured checklists and document reviews that help you spot missing details before submission.',
                  icon: ShieldCheck,
                },
                {
                  title: 'Travel and Career Expertise',
                  description:
                    'Connected support across leisure itineraries, international study pathways, and overseas recruitment readiness.',
                  icon: Globe2,
                },
                {
                  title: 'Dedicated Client Support',
                  description:
                    'Responsive, plain-language communication from your first consultation enquiry to departure preparation.',
                  icon: Headphones,
                },
              ].map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 hover:border-[#8B5CF6]/55 transition-colors"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#6335F5]/25 text-[#C4B5FD]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/72">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-white/80">
                <strong className="text-white">Company information:</strong>{' '}
                Triplonia references reported Nigerian corporate registration
                number <span className="tabular-nums font-semibold text-[#F5B84B]">RC 8275903</span>.
                Final visa, admission, and employment decisions rest exclusively
                with the relevant authorities and institutions.
              </p>
              {submissions.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSavedRequestsOpen(true)}
                  className="text-xs font-semibold text-[#C4B5FD] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View {submissions.length} saved demo{' '}
                  {submissions.length === 1 ? 'entry' : 'entries'}
                </button>
              ) : null}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 9. Frequently Asked Questions                                    */}
        {/* ---------------------------------------------------------------- */}
        <section id="faqs" className="py-20 sm:py-24 bg-[#F7F5FF]">
          <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
            <div className="text-center scroll-reveal">
              <p className="text-sm font-semibold text-[#6335F5]">FAQs</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10152B]">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Straightforward answers about consultations, documents, study
                applications, and tours.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#10152B]/10 rounded-2xl bg-white border border-[#10152B]/10 shadow-sm overflow-hidden">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      id={`faq-btn-${faq.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F7F5FF]/50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#10152B]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#6335F5] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-center text-sm text-slate-600">
              Still have questions?{' '}
              <button
                type="button"
                onClick={() => openConsultation()}
                className="font-semibold text-[#6335F5] hover:underline cursor-pointer"
              >
                Contact Us
              </button>
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 10. Travel Insights & Blog                                       */}
        {/* ---------------------------------------------------------------- */}
        <section id="blog" className="py-20 sm:py-24 bg-white">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 scroll-reveal">
              <div>
                <p className="text-sm font-semibold text-[#6335F5]">
                  From our desk
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10152B]">
                  Travel insights
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Practical guides covering international trips, study visas,
                  and career readiness.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-1.5 rounded-xl bg-[#F7F5FF] p-1"
                role="tablist"
                aria-label="Filter articles by category"
              >
                {(['All', 'Travel', 'Visas', 'Education', 'Careers'] as const).map(
                  (category) => (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={blogFilter === category}
                      onClick={() => setBlogFilter(category)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        blogFilter === category
                          ? 'bg-white text-[#6335F5] shadow-sm'
                          : 'text-slate-600 hover:text-[#10152B]'
                      }`}
                    >
                      {category}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#10152B]/10 shadow-sm hover:shadow-lg transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="aspect-[4/3] w-full overflow-hidden bg-[#F7F5FF] cursor-pointer block"
                  >
                    {article.image ? (
                      <SmartImage
                        src={article.image}
                        alt={article.alt}
                        fallbackTitle={article.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : null}
                  </button>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#6335F5]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#10152B] group-hover:text-[#6335F5] transition-colors">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="text-left cursor-pointer"
                      >
                        {article.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">
                      {article.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6335F5] cursor-pointer self-start"
                    >
                      Read Article
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {blogFilter === 'All' ? (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllArticles((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#10152B]/15 px-5 py-2.5 text-sm font-semibold text-[#10152B] hover:border-[#6335F5] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  {showAllArticles ? 'Show Fewer Articles' : 'View All Articles'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 11. Newsletter                                                   */}
        {/* ---------------------------------------------------------------- */}
        <NewsletterBanner onSaveSubscription={handleSaveSubmission} />

        {/* ---------------------------------------------------------------- */}
        {/* 11b. Nigeria Direct Support & Payment Flexibility Strip          */}
        {/* ---------------------------------------------------------------- */}
        <section
          aria-label="Direct Nigeria support and consultation channels"
          className="cv-auto py-14 sm:py-16 bg-[#F7F5FF] border-t border-[#10152B]/6"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-white p-6 border border-[#10152B]/8">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F5FF] text-[#6335F5]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#10152B]">
                  Lagos &amp; Abuja Advisory Desks
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {BUSINESS_CONTACT.offices[0].note}. {BUSINESS_CONTACT.offices[1].note}.
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-[#6335F5]" aria-hidden="true" />
                  {BUSINESS_CONTACT.hours}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 border border-[#10152B]/8">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/12 text-[#16A34A]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#10152B]">
                  Fast WhatsApp &amp; Direct Support
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Quick answers for Nigerian travelers, students, and employers
                  on WhatsApp, email, or phone.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold">
                  <a
                    href={buildWhatsAppUrl('Hello Triplonia, I need help with my travel or study plans.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#16A34A] hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                  <a
                    href={`mailto:${BUSINESS_CONTACT.email}`}
                    className="inline-flex items-center gap-1 text-[#6335F5] hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email desk
                  </a>
                  <span className="inline-flex items-center gap-1 text-slate-600 tabular-nums">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {BUSINESS_CONTACT.phoneDisplay}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 border border-[#10152B]/8">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F5FF] text-[#6335F5]">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#10152B]">
                  Clear Billing &amp; Naira Options
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Consultation quotes are confirmed upfront with flexible local
                  bank transfer or card instructions after scope review.
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  NGN · USD · GBP transparency on applicable third-party fees.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* 12. Footer                                                         */}
      {/* ------------------------------------------------------------------ */}
      <Footer
        savedCount={submissions.length}
        onBookConsultation={(svc) => openConsultation(svc)}
        onOpenServiceDetail={(key) => setActiveServiceDetail(SERVICE_MAP[key])}
        onOpenJobBoard={() => openJobBoard('All')}
        onOpenEmployerEnquiry={() => setEmployerModalOpen(true)}
        onOpenSavedRequests={() => setSavedRequestsOpen(true)}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      {/* Floating WhatsApp Quick-Connect Button */}
      <WhatsAppWidget />

      {/* ------------------------------------------------------------------ */}
      {/* Lazy-Loaded Interactive Modals (Smaller Initial Bundle)            */}
      {/* ------------------------------------------------------------------ */}
      <Suspense fallback={null}>
        {consultOpen ? (
          <ConsultationModal
            open={consultOpen}
            onClose={() => setConsultOpen(false)}
            presetService={consultPresetService}
            presetDestination={consultPresetDestination}
            presetContext={consultPresetContext}
            onSaveSubmission={handleSaveSubmission}
          />
        ) : null}

        {activeServiceDetail ? (
          <ServiceDetailModal
            service={activeServiceDetail}
            onClose={() => setActiveServiceDetail(null)}
            onStartEnquiry={(key) => openConsultation(key)}
          />
        ) : null}

        {activeDestination ? (
          <DestinationDetailModal
            destination={activeDestination}
            onClose={() => setActiveDestination(null)}
            onEnquire={(svc, destLabel) => openConsultation(svc, destLabel)}
          />
        ) : null}

        {jobBoardOpen ? (
          <JobBoardModal
            open={jobBoardOpen}
            onClose={() => setJobBoardOpen(false)}
            initialCategory={jobBoardCategory}
            onSaveSubmission={handleSaveSubmission}
          />
        ) : null}

        {employerModalOpen ? (
          <EmployerEnquiryModal
            open={employerModalOpen}
            onClose={() => setEmployerModalOpen(false)}
            onSaveSubmission={handleSaveSubmission}
          />
        ) : null}

        {activeArticle ? (
          <ArticleModal
            article={activeArticle}
            onClose={() => setActiveArticle(null)}
            onBookConsultation={() => openConsultation()}
          />
        ) : null}

        {legalDoc ? (
          <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
        ) : null}

        {savedRequestsOpen ? (
          <SavedRequestsModal
            open={savedRequestsOpen}
            onClose={() => setSavedRequestsOpen(false)}
            submissions={submissions}
            onClearAll={handleClearSubmissions}
          />
        ) : null}
      </Suspense>
    </div>
  );
}
