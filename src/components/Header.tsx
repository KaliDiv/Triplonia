import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { ServiceKey } from '../types/triplonia';

interface HeaderProps {
  activeSection: string;
  onBookConsultation: (presetService?: ServiceKey, presetDestination?: string) => void;
  onOpenServiceDetail: (serviceKey: ServiceKey) => void;
  onOpenJobBoard: () => void;
}

export function Header({
  activeSection,
  onBookConsultation,
  onOpenServiceDetail,
  onOpenJobBoard,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'resources' | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const scrollTo = (id: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinkClass = (isActive: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer relative py-1 ${
      isActive
        ? 'text-[#6335F5]'
        : 'text-[#10152B]/80 hover:text-[#6335F5]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-[#10152B]/10 shadow-sm'
          : 'bg-white/86 backdrop-blur-md border-[#10152B]/8'
      }`}
    >
      <div
        ref={navRef}
        className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          aria-label="Triplonia Home"
          className="focus-visible:outline-2 rounded-lg"
        >
          <Logo variant="dark" />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className={navLinkClass(activeSection === 'home')}
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('about');
            }}
            className={navLinkClass(activeSection === 'about')}
          >
            About
          </a>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="menu"
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              className={`inline-flex items-center gap-1 ${navLinkClass(
                activeSection === 'services'
              )}`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'services' ? (
              <div
                role="menu"
                className="animate-modal-enter absolute left-0 top-full mt-3 w-64 rounded-2xl bg-white p-2 shadow-xl border border-[#10152B]/10"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenDropdown(null);
                    onOpenServiceDetail('visa-assistance');
                  }}
                  className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#10152B] hover:bg-[#F7F5FF] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  Visa Assistance
                  <span className="block text-xs font-normal text-slate-500 mt-0.5">
                    Tourist, study &amp; visit applications
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenDropdown(null);
                    onOpenServiceDetail('university-admissions');
                  }}
                  className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#10152B] hover:bg-[#F7F5FF] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  University Admissions
                  <span className="block text-xs font-normal text-slate-500 mt-0.5">
                    Course selection &amp; application help
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenDropdown(null);
                    onOpenJobBoard();
                  }}
                  className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#10152B] hover:bg-[#F7F5FF] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  Overseas Jobs
                  <span className="block text-xs font-normal text-slate-500 mt-0.5">
                    Triplonia Manpower pathways
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenDropdown(null);
                    onOpenServiceDetail('tours-vacations');
                  }}
                  className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#10152B] hover:bg-[#F7F5FF] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  Tours &amp; Vacations
                  <span className="block text-xs font-normal text-slate-500 mt-0.5">
                    Custom Europe &amp; Nigeria itineraries
                  </span>
                </button>
              </div>
            ) : null}
          </div>

          <a
            href="#destinations"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('destinations');
            }}
            className={navLinkClass(activeSection === 'destinations')}
          >
            Destinations
          </a>

          <a
            href="#jobs"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('jobs');
            }}
            className={navLinkClass(activeSection === 'jobs')}
          >
            Overseas Jobs
          </a>

          {/* Resources Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'resources'}
              aria-haspopup="menu"
              onClick={() =>
                setOpenDropdown(openDropdown === 'resources' ? null : 'resources')
              }
              className={`inline-flex items-center gap-1 ${navLinkClass(
                activeSection === 'blog' || activeSection === 'faqs'
              )}`}
            >
              Resources
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'resources' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'resources' ? (
              <div
                role="menu"
                className="animate-modal-enter absolute left-0 top-full mt-3 w-52 rounded-2xl bg-white p-2 shadow-xl border border-[#10152B]/10"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => scrollTo('checklist')}
                  className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#10152B] hover:bg-[#F7F5FF] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  Document Checklist
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => scrollTo('blog')}
                  className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#10152B] hover:bg-[#F7F5FF] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  Travel Blog
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => scrollTo('faqs')}
                  className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#10152B] hover:bg-[#F7F5FF] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  FAQs
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => scrollTo('newsletter')}
                  className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#10152B] hover:bg-[#F7F5FF] hover:text-[#6335F5] transition-colors cursor-pointer"
                >
                  Newsletter
                </button>
              </div>
            ) : null}
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('contact');
            }}
            className={navLinkClass(activeSection === 'contact')}
          >
            Contact
          </a>
        </nav>

        {/* Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onBookConsultation()}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#5226E0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#10152B]/12 text-[#10152B] hover:bg-[#F7F5FF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#10152B]/10 bg-white px-4 pb-6 pt-3 shadow-lg"
        >
          <div className="mx-auto max-w-[640px] flex flex-col gap-1">
            <button
              type="button"
              onClick={() => scrollTo('home')}
              className="rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#10152B] hover:bg-[#F7F5FF] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#10152B] hover:bg-[#F7F5FF] cursor-pointer"
            >
              About
            </button>

            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#10152B] hover:bg-[#F7F5FF] cursor-pointer"
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen ? (
                <div className="ml-4 flex flex-col gap-1 border-l border-[#6335F5]/20 pl-3 py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenServiceDetail('visa-assistance');
                    }}
                    className="rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:text-[#6335F5] cursor-pointer"
                  >
                    Visa Assistance
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenServiceDetail('university-admissions');
                    }}
                    className="rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:text-[#6335F5] cursor-pointer"
                  >
                    University Admissions
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenJobBoard();
                    }}
                    className="rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:text-[#6335F5] cursor-pointer"
                  >
                    Overseas Jobs
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenServiceDetail('tours-vacations');
                    }}
                    className="rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:text-[#6335F5] cursor-pointer"
                  >
                    Tours &amp; Vacations
                  </button>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => scrollTo('destinations')}
              className="rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#10152B] hover:bg-[#F7F5FF] cursor-pointer"
            >
              Destinations
            </button>
            <button
              type="button"
              onClick={() => scrollTo('jobs')}
              className="rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#10152B] hover:bg-[#F7F5FF] cursor-pointer"
            >
              Overseas Jobs
            </button>

            <div>
              <button
                type="button"
                aria-expanded={mobileResourcesOpen}
                onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#10152B] hover:bg-[#F7F5FF] cursor-pointer"
              >
                Resources
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileResourcesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileResourcesOpen ? (
                <div className="ml-4 flex flex-col gap-1 border-l border-[#6335F5]/20 pl-3 py-1">
                  <button
                    type="button"
                    onClick={() => scrollTo('checklist')}
                    className="rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:text-[#6335F5] cursor-pointer"
                  >
                    Document Checklist
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('blog')}
                    className="rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:text-[#6335F5] cursor-pointer"
                  >
                    Travel Blog
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('faqs')}
                    className="rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:text-[#6335F5] cursor-pointer"
                  >
                    FAQs
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('newsletter')}
                    className="rounded-lg px-2 py-2 text-left text-sm text-slate-700 hover:text-[#6335F5] cursor-pointer"
                  >
                    Newsletter
                  </button>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#10152B] hover:bg-[#F7F5FF] cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookConsultation();
              }}
              className="mt-3 w-full rounded-xl bg-[#6335F5] px-5 py-3 text-center text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors cursor-pointer"
            >
              Book a Consultation
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
