import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Info,
  MapPin,
  Search,
} from 'lucide-react';
import { Modal } from './Modal';
import { ILLUSTRATIVE_JOBS, JOB_CATEGORIES } from '../data/triploniaData';
import { DemoSubmission, JobCategory, JobListing } from '../types/triplonia';

/* -------------------------------------------------------------------------- */
/* Searchable Demo Job Board & Application Form                               */
/* -------------------------------------------------------------------------- */

interface JobBoardModalProps {
  open: boolean;
  onClose: () => void;
  initialCategory?: JobCategory | 'All';
  onSaveSubmission: (submission: DemoSubmission) => void;
}

export function JobBoardModal({
  open,
  onClose,
  initialCategory = 'All',
  onSaveSubmission,
}: JobBoardModalProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<JobCategory | 'All'>(
    initialCategory
  );
  const [activeJob, setActiveJob] = useState<JobListing | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [experienceYears, setExperienceYears] = useState('2–4 years');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedJob, setSubmittedJob] = useState<JobListing | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedCategory(initialCategory);
      setActiveJob(null);
      setSubmittedJob(null);
      setError('');
    }
  }, [open, initialCategory]);

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ILLUSTRATIVE_JOBS.filter((job) => {
      const catMatch = selectedCategory === 'All' || job.category === selectedCategory;
      const textMatch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.country.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, selectedCategory]);

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;
    if (applicantName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSaveSubmission({
      id: `job-${Date.now()}`,
      kind: 'job-application',
      createdAt: new Date().toISOString(),
      summary: `${activeJob.title} (${activeJob.location})`,
      details: {
        role: activeJob.title,
        location: `${activeJob.location}, ${activeJob.country}`,
        applicantName: applicantName.trim(),
        email: applicantEmail.trim(),
        phone: applicantPhone.trim() || 'Not provided',
        experience: experienceYears,
        notes: notes.trim() || 'None',
      },
    });
    setSubmittedJob(activeJob);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={activeJob ? activeJob.title : 'Triplonia Manpower — Demo Job Board'}
      subtitle={
        activeJob
          ? `${activeJob.location}, ${activeJob.country} · ${activeJob.category}`
          : 'Illustrative vacancies for demonstration purposes only'
      }
      maxWidth="max-w-3xl"
    >
      {submittedJob ? (
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-xl bg-[#F7F5FF] p-4 border border-[#6335F5]/20">
            <CheckCircle2 className="h-5 w-5 text-[#6335F5] mt-0.5 shrink-0" />
            <div className="text-sm text-[#10152B]">
              <p className="font-semibold">
                Demo application saved for {submittedJob.title}
              </p>
              <p className="mt-1 text-slate-600">
                This submission is stored locally in your browser. It is not a real job
                application and does not guarantee employment or visa approval.
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmittedJob(null);
                setActiveJob(null);
              }}
              className="rounded-xl border border-[#10152B]/15 px-4 py-2.5 text-sm font-medium text-[#10152B] hover:bg-slate-50 cursor-pointer"
            >
              Back to Roles
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : activeJob ? (
        <div className="space-y-5">
          <button
            type="button"
            onClick={() => {
              setActiveJob(null);
              setError('');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6335F5] hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all illustrative roles
          </button>

          <p className="text-sm leading-relaxed text-slate-700">{activeJob.summary}</p>
          <div>
            <h3 className="text-xs font-bold text-[#10152B]">Typical requirements</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc pl-5">
              {activeJob.requirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleApplySubmit} noValidate className="space-y-4 pt-4 border-t border-[#10152B]/10">
            <h3 className="text-base font-bold text-[#10152B]">
              Submit demo expression of interest
            </h3>
            {error ? (
              <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700 border border-red-200">
                {error}
              </p>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="job-name" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                  Full name <span className="text-[#6335F5]">*</span>
                </label>
                <input
                  id="job-name"
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
                />
              </div>
              <div>
                <label htmlFor="job-email" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                  Email address <span className="text-[#6335F5]">*</span>
                </label>
                <input
                  id="job-email"
                  type="email"
                  required
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="job-phone" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                  Phone (optional)
                </label>
                <input
                  id="job-phone"
                  type="tel"
                  value={applicantPhone}
                  onChange={(e) => setApplicantPhone(e.target.value)}
                  placeholder="+234..."
                  className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
                />
              </div>
              <div>
                <label htmlFor="job-exp" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                  Relevant experience
                </label>
                <select
                  id="job-exp"
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="w-full rounded-xl border border-[#10152B]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
                >
                  <option>Under 2 years</option>
                  <option>2–4 years</option>
                  <option>5–8 years</option>
                  <option>8+ years</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="job-notes" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Brief skills summary
              </label>
              <textarea
                id="job-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Certifications, trade tools, or languages spoken..."
                className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm focus:border-[#6335F5] resize-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#6335F5] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] transition-colors cursor-pointer"
              >
                Save Demo Application
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 border border-amber-200/80">
            <Info className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              All roles listed below are illustrative demo entries. Triplonia does not
              guarantee job placement or work-visa approval.
            </span>
          </div>

          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by role, city, or country..."
              aria-label="Search illustrative jobs"
              className="w-full rounded-xl border border-[#10152B]/15 bg-[#F7F5FF]/40 pl-10 pr-4 py-2.5 text-sm text-[#10152B] focus:border-[#6335F5] focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter jobs by category">
            {(['All', ...JOB_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#6335F5] text-white'
                    : 'bg-[#F7F5FF] text-[#10152B] hover:bg-[#EFEAFF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredJobs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#10152B]/20 py-10 text-center">
              <p className="text-sm text-slate-600">
                No illustrative roles matched your search criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-3 text-sm font-semibold text-[#6335F5] hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#10152B]/10 rounded-xl border border-[#10152B]/10 overflow-hidden">
              {filteredJobs.map((job) => (
                <li
                  key={job.id}
                  className="p-4 sm:p-5 bg-white hover:bg-[#F7F5FF]/45 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-medium text-[#6335F5]">{job.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.contractType}</span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#10152B]">
                      {job.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {job.location}, {job.country} · {job.employerLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveJob(job)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#10152B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6335F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View &amp; Apply
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Modal>
  );
}

/* -------------------------------------------------------------------------- */
/* Employer Enquiry Modal ("Hire Talent")                                     */
/* -------------------------------------------------------------------------- */

interface EmployerEnquiryModalProps {
  open: boolean;
  onClose: () => void;
  onSaveSubmission: (submission: DemoSubmission) => void;
}

export function EmployerEnquiryModal({
  open,
  onClose,
  onSaveSubmission,
}: EmployerEnquiryModalProps) {
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState<JobCategory>('Hospitality');
  const [headcount, setHeadcount] = useState('1–5 roles');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) {
      setSaved(false);
      setError('');
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (company.trim().length < 2 || contactName.trim().length < 2) {
      setError('Please enter your company name and contact person.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    onSaveSubmission({
      id: `emp-${Date.now()}`,
      kind: 'employer-enquiry',
      createdAt: new Date().toISOString(),
      summary: `${company.trim()} · ${sector} (${headcount})`,
      details: {
        company: company.trim(),
        contactName: contactName.trim(),
        email: email.trim(),
        sector,
        headcount,
        notes: details.trim() || 'None',
      },
    });
    setSaved(true);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Hire Talent with Triplonia Manpower"
      subtitle="Share your workforce needs for an employer discovery discussion."
      maxWidth="max-w-xl"
    >
      {saved ? (
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-xl bg-[#F7F5FF] p-4 border border-[#6335F5]/20">
            <CheckCircle2 className="h-5 w-5 text-[#6335F5] mt-0.5 shrink-0" />
            <div className="text-sm text-[#10152B]">
              <p className="font-semibold">Employer enquiry saved locally</p>
              <p className="mt-1 text-slate-600">
                Thank you, {contactName}. This demo saves your enquiry inside the browser
                only; no message has been transmitted to a live backend.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {error ? (
            <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700 border border-red-200">
              {error}
            </p>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="emp-company" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Company name <span className="text-[#6335F5]">*</span>
              </label>
              <input
                id="emp-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Organization name"
                className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
              />
            </div>
            <div>
              <label htmlFor="emp-contact" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Contact person <span className="text-[#6335F5]">*</span>
              </label>
              <input
                id="emp-contact"
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="emp-email" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Work email <span className="text-[#6335F5]">*</span>
              </label>
              <input
                id="emp-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hiring@company.com"
                className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
              />
            </div>
            <div>
              <label htmlFor="emp-sector" className="block text-xs font-semibold text-[#10152B] mb-1.5">
                Occupational sector
              </label>
              <select
                id="emp-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value as JobCategory)}
                className="w-full rounded-xl border border-[#10152B]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
              >
                {JOB_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="emp-count" className="block text-xs font-semibold text-[#10152B] mb-1.5">
              Estimated hiring volume
            </label>
            <select
              id="emp-count"
              value={headcount}
              onChange={(e) => setHeadcount(e.target.value)}
              className="w-full rounded-xl border border-[#10152B]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#6335F5]"
            >
              <option>1–5 roles</option>
              <option>6–15 roles</option>
              <option>16–30 roles</option>
              <option>30+ roles</option>
            </select>
          </div>

          <div>
            <label htmlFor="emp-details" className="block text-xs font-semibold text-[#10152B] mb-1.5">
              Role locations &amp; timeline
            </label>
            <textarea
              id="emp-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Country, required certifications, target start window..."
              className="w-full rounded-xl border border-[#10152B]/15 px-3.5 py-2.5 text-sm focus:border-[#6335F5] resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#10152B]/15 px-4 py-2.5 text-sm font-medium text-[#10152B] hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#6335F5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5226E0] cursor-pointer"
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Save Employer Enquiry
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
