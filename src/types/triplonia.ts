export type ServiceKey =
  | 'visa-assistance'
  | 'university-admissions'
  | 'overseas-jobs'
  | 'tours-vacations';

export interface ServiceItem {
  id: ServiceKey;
  title: string;
  plannerLabel: string;
  shortDescription: string;
  detailSummary: string;
  highlights: string[];
  typicalSteps: string[];
  destinations: string[];
  iconName: 'file-check' | 'graduation-cap' | 'briefcase' | 'compass';
  image?: string;
}

export interface HeroSlide {
  id: string;
  cityLabel: string;
  country: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export type ArtworkKey =
  | 'paris'
  | 'toronto'
  | 'dubai'
  | 'amsterdam'
  | 'oslo'
  | 'stockholm'
  | 'rome'
  | 'lagos'
  | 'abuja';

export interface DestinationItem {
  id: string;
  city: string;
  country: string;
  category: string;
  featured: boolean;
  image?: string;
  artworkKey?: ArtworkKey;
  alt: string;
  overview: string;
  highlights: string[];
  enquiryTypes: ServiceKey[];
  illustrativeEstimate?: string;
  bestFor: string;
}

export interface UniversityItem {
  id: string;
  name: string;
  country: string;
  city: string;
  initials: string;
  focusAreas: string;
  accentColor: string;
}

export type JobCategory =
  | 'Hospitality'
  | 'Logistics'
  | 'Construction'
  | 'Healthcare Support'
  | 'Skilled Trades'
  | 'Agriculture';

export interface JobListing {
  id: string;
  title: string;
  employerLabel: string;
  location: string;
  country: string;
  category: JobCategory;
  contractType: string;
  summary: string;
  requirements: string[];
  postedLabel: string;
}

export type ArticleCategory = 'Travel' | 'Visas' | 'Education' | 'Careers';

export interface ArticleItem {
  id: string;
  title: string;
  category: ArticleCategory;
  date: string;
  readTime: string;
  excerpt: string;
  image?: string;
  artworkKey?: ArtworkKey;
  alt: string;
  author: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DemoSubmission {
  id: string;
  kind: 'consultation' | 'job-application' | 'employer-enquiry' | 'newsletter';
  createdAt: string;
  summary: string;
  details: Record<string, string>;
}
