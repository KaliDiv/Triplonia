import {
  ArticleItem,
  DestinationItem,
  FaqItem,
  HeroSlide,
  JobCategory,
  JobListing,
  ServiceItem,
  ServiceKey,
  UniversityItem,
} from '../types/triplonia';

export const IMAGES = {
  heroCopenhagen: '/src/assets/images/hero_copenhagen_golden_1798055083517.jpg',
  visaDesk: '/src/assets/images/visa_nigerian_advisor_desk_1798056647633.jpg',
  toursWaterfront: '/src/assets/images/tours_diverse_travelers_europe_1798056647715.jpg',
  universityCampus: '/src/assets/images/campus_nigerian_diverse_students_1798056649323.jpg',
  manpowerTechnician: '/src/assets/images/manpower_diverse_engineers_team_1798056649014.jpg',
  londonBridge: '/src/assets/images/destination_london_bridge_1798055083136.jpg',
};

/**
 * Single configuration point for Triplonia's Nigerian contact channels.
 * Replace placeholder WhatsApp/phone digits with the official business line before launch.
 */
export const BUSINESS_CONTACT = {
  brandName: 'Triplonia',
  rcNumber: 'RC 8275903',
  email: 'hello@triplonia.com',
  whatsappNumber: '2348000000000', // Replace with official WhatsApp Business number (no + or spaces)
  phoneDisplay: '+234 800 000 0000', // Replace with official phone display line
  hours: 'Mon – Sat · 9:00 AM – 6:00 PM WAT',
  offices: [
    { city: 'Lagos Desk', note: 'Victoria Island & Virtual Consultations (WAT)' },
    { city: 'Abuja Desk', note: 'Central Business District & Virtual Support (WAT)' },
  ],
  isDemoContact: true,
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encoded}`;
}

export interface ChecklistRoute {
  id: string;
  label: string;
  service: ServiceKey;
  destination: string;
  items: string[];
  note: string;
}

export const DOCUMENT_CHECKLISTS: ChecklistRoute[] = [
  {
    id: 'uk-visit',
    label: 'UK Visit / Tourist',
    service: 'visa-assistance',
    destination: 'London, United Kingdom',
    items: [
      'Valid international passport (minimum 6 months validity)',
      'Recent 6-month personal bank statement',
      'Employment introduction letter or business registration documents (CAC)',
      'Planned travel dates and accommodation outline',
      'Previous travel history or visa copies (if available)',
      'Family or invitation letter (if visiting relatives)',
    ],
    note: 'Requirements vary by personal profile and are finalized by UK Visas & Immigration.',
  },
  {
    id: 'schengen-tour',
    label: 'Schengen Europe Tour',
    service: 'visa-assistance',
    destination: 'Paris / Copenhagen / Amsterdam',
    items: [
      'Valid international passport with at least 2 blank pages',
      '3–6 month bank statement showing steady balance',
      'Employment letter, leave approval, or CAC business proof',
      'Draft round-trip flight itinerary and hotel reservations',
      'Travel medical insurance (minimum €30,000 coverage)',
      'Recent passport-sized photographs (Schengen format)',
    ],
    note: 'Specific checklists differ by embassy (e.g., France, Denmark, Netherlands).',
  },
  {
    id: 'uk-canada-study',
    label: 'UK / Canada Study',
    service: 'university-admissions',
    destination: 'United Kingdom or Canada',
    items: [
      'Valid international passport bio-data page',
      'Academic transcripts and degree / WAEC / NECO certificates',
      'Updated CV and Statement of Purpose (SOP)',
      'Academic or professional reference letters (2)',
      'English proficiency test or school waiver evidence (if applicable)',
      'Proof of funds / sponsorship readiness for tuition and living costs',
    ],
    note: 'Admission and study-permit decisions rest exclusively with universities and authorities.',
  },
  {
    id: 'overseas-work',
    label: 'Overseas Job Readiness',
    service: 'overseas-jobs',
    destination: 'Europe / UK / Canada',
    items: [
      'Valid international passport',
      'International-format CV highlighting trade & technical skills',
      'Vocational diplomas, certifications, or safety training cards',
      'Employer reference letters confirming work history',
      'Police clearance / medical readiness (when requested by employer)',
      'Clean digital scans (PDF) of all supporting credentials',
    ],
    note: 'Preparation does not guarantee employment or work-visa approval.',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'copenhagen',
    cityLabel: 'Copenhagen',
    country: 'Denmark',
    image: IMAGES.heroCopenhagen,
    alt: 'Golden hour view over Copenhagen waterfront, historic copper spires, and calm harbor reflections',
    objectPosition: 'center 52%',
  },
  {
    id: 'london',
    cityLabel: 'London',
    country: 'United Kingdom',
    image: IMAGES.londonBridge,
    alt: 'Tower Bridge and the River Thames skyline illuminated in warm twilight amber',
    objectPosition: 'center 46%',
  },
  {
    id: 'nordic-tours',
    cityLabel: 'European City Breaks',
    country: 'Nordic & Western Europe',
    image: IMAGES.toursWaterfront,
    alt: 'Smiling Nigerian and European friends strolling together along a sunlit European canal promenade',
    objectPosition: 'center 35%',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'visa-assistance',
    title: 'Visa Assistance',
    plannerLabel: 'Visa Assistance',
    shortDescription:
      'Structured guidance for tourist, study, family visit, and business visa applications with careful document review.',
    detailSummary:
      'Preparing a visa file takes precision, up-to-date checklists, and clear presentation. Our advisors walk you through application forms, supporting evidence, appointment preparation, and interview readiness.',
    highlights: [
      'Tourist, visit, family, study, and business visa guidance',
      'Document completeness checklists and pre-submission reviews',
      'Travel itinerary, accommodation proof, and cover-letter structure',
      'Appointment scheduling guidance and mock interview preparation',
    ],
    typicalSteps: [
      'Initial profile and travel-purpose review',
      'Custom document checklist aligned to your destination',
      'Draft review of application forms and supporting statements',
      'Submission readiness check prior to biometric appointment',
    ],
    destinations: [
      'United Kingdom',
      'Schengen Area (France, Denmark, Netherlands)',
      'Canada',
      'United States',
      'United Arab Emirates (Dubai)',
      'Finland & Nordics',
    ],
    iconName: 'file-check',
    image: IMAGES.visaDesk,
  },
  {
    id: 'university-admissions',
    title: 'University Admissions',
    plannerLabel: 'University Admission',
    shortDescription:
      'Practical support for course shortlisting, academic applications, personal statements, and study-route planning.',
    detailSummary:
      'Whether you are applying for undergraduate or postgraduate study, Triplonia helps you compare realistic university options, organize transcripts and references, and submit well-prepared applications ahead of intake deadlines.',
    highlights: [
      'Shortlisting programs by academic background, budget, and intake',
      'Statement of purpose and CV structure feedback',
      'Application filing support and document verification checks',
      'Post-offer guidance on deposit steps and study visa preparation',
    ],
    typicalSteps: [
      'Academic profile and target intake consultation',
      'Shortlist of suitable institutions and course entry criteria',
      'Application package assembly and personal statement review',
      'Offer follow-up and transition to study-visa guidance',
    ],
    destinations: [
      'United Kingdom',
      'Canada',
      'United States',
      'Finland',
      'Denmark',
      'Netherlands',
    ],
    iconName: 'graduation-cap',
    image: IMAGES.universityCampus,
  },
  {
    id: 'overseas-jobs',
    title: 'Overseas Jobs',
    plannerLabel: 'Overseas Jobs',
    shortDescription:
      'Informed career placement guidance and CV positioning connecting skilled African talent with global employers.',
    detailSummary:
      'Through Triplonia Manpower, we help candidates understand international job requirements, prepare clear employer-ready CVs, and navigate realistic recruitment pathways across high-demand sectors.',
    highlights: [
      'Sector-focused guidance across Hospitality, Logistics, Trades, and Healthcare Support',
      'International CV formatting and interview preparation',
      'Screening documentation and credential readiness reviews',
      'Transparent employer briefings and relocation checklists',
    ],
    typicalSteps: [
      'Skills, certification, and work-experience assessment',
      'CV optimization aligned to international employer formats',
      'Shortlisting against available illustrative or live vacancies',
      'Interview coaching and pre-departure orientation',
    ],
    destinations: [
      'United Kingdom',
      'Denmark',
      'Netherlands',
      'Canada',
      'United Arab Emirates (Dubai)',
      'Norway & Sweden',
    ],
    iconName: 'briefcase',
    image: IMAGES.manpowerTechnician,
  },
  {
    id: 'tours-vacations',
    title: 'Tours & Vacations',
    plannerLabel: 'Tour Booking',
    shortDescription:
      'Tailored city breaks, family holidays, corporate retreats, and multi-country European and domestic itineraries.',
    detailSummary:
      'From weekend escapes in Lagos and Abuja to curated European city hops across London, Paris, Rome, Copenhagen, Oslo, Stockholm, and Amsterdam, we craft balanced itineraries designed around your pace and budget.',
    highlights: [
      'Custom solo, couple, family, and group holiday itineraries',
      'Hotel curation, airport transfers, and guided local experiences',
      'Multi-city European rail and regional flight coordination',
      'Domestic Nigerian retreats in Lagos and Abuja',
    ],
    typicalSteps: [
      'Discovery chat covering dates, travelers, and preferred pace',
      'Proposed itinerary with lodging and activity options',
      'Refinement and clear itemized quotation before booking',
      'Final travel dossier with confirmations and local tips',
    ],
    destinations: [
      'London, United Kingdom',
      'Paris, France',
      'Copenhagen, Denmark',
      'Amsterdam, Netherlands',
      'Rome, Italy',
      'Oslo, Norway',
      'Stockholm, Sweden',
      'Lagos, Nigeria',
      'Abuja, Nigeria',
    ],
    iconName: 'compass',
    image: IMAGES.toursWaterfront,
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'london',
    city: 'London',
    country: 'United Kingdom',
    category: 'Study & City Break',
    featured: true,
    image: IMAGES.londonBridge,
    alt: 'Tower Bridge and the River Thames skyline in London at sunset',
    overview:
      'A premier global hub combining historic landmarks, diverse neighborhoods, and leading international universities. Ideal for family holidays, business visits, postgraduate study, and career pathways.',
    highlights: [
      'Iconic riverfront walks, museums, and West End culture',
      'Broad undergraduate and postgraduate study intakes',
      'Direct flight connections from Lagos and Abuja',
      'Well-connected UK regional hubs including Bradford and Carlisle',
    ],
    enquiryTypes: ['visa-assistance', 'university-admissions', 'tours-vacations', 'overseas-jobs'],
    illustrativeEstimate: 'Illustrative demo tour estimate from ₦2,850,000 per person (excludes visa fees)',
    bestFor: 'First-time European travelers, students, and business visitors',
  },
  {
    id: 'paris',
    city: 'Paris',
    country: 'France',
    category: 'City Break',
    featured: true,
    artworkKey: 'paris',
    alt: 'Editorial evening illustration of the Eiffel Tower and River Seine skyline in Paris',
    overview:
      'Timeless architecture, world-class art collections, culinary heritage, and effortless rail links to neighboring Schengen capitals make Paris a centerpiece for curated European holidays.',
    highlights: [
      'Guided museum visits, Seine cruises, and neighborhood strolls',
      'Gateway city for multi-country Schengen itineraries',
      'Curated boutique stays across central arrondissements',
      'Family-friendly day trips and cultural excursions',
    ],
    enquiryTypes: ['visa-assistance', 'tours-vacations'],
    illustrativeEstimate: 'Illustrative demo tour estimate from ₦2,650,000 per person (excludes visa fees)',
    bestFor: 'Couples, cultural travelers, and multi-city Europe itineraries',
  },
  {
    id: 'copenhagen',
    city: 'Copenhagen',
    country: 'Denmark',
    category: 'Nordic Discovery',
    featured: true,
    image: IMAGES.heroCopenhagen,
    alt: 'Copenhagen Nyhavn harbor and historic copper spires glowing at golden hour',
    overview:
      'Celebrated for waterfront living, cycling culture, contemporary Nordic design, and warm hospitality, Copenhagen offers a refreshing balance of urban charm, calm pace, and regional connectivity to Oslo and Stockholm.',
    highlights: [
      'Scenic Nyhavn canal walks, palaces, and harbor cruises',
      'Easy train connections across Scandinavia and northern Europe',
      'Growing international career and academic environment',
      'Clean, walkable districts ideal for summer and autumn trips',
    ],
    enquiryTypes: ['visa-assistance', 'tours-vacations', 'overseas-jobs'],
    illustrativeEstimate: 'Illustrative demo tour estimate from ₦2,980,000 per person (excludes visa fees)',
    bestFor: 'Design lovers, Nordic travelers, and skilled professionals',
  },
  {
    id: 'toronto',
    city: 'Toronto',
    country: 'Canada',
    category: 'Study Destination',
    featured: true,
    artworkKey: 'toronto',
    alt: 'Editorial twilight illustration of Toronto skyline with the CN Tower over Lake Ontario',
    overview:
      'North America’s multicultural metropolis blends lakefront parks, respected universities, and dynamic industries. A top destination for international students, visiting families, and long-term career planners.',
    highlights: [
      'Renowned colleges and universities with flexible intakes',
      'Welcoming diaspora communities across the Greater Toronto Area',
      'Seasonal excursions including Niagara Falls day trips',
      'Strong demand in logistics, trades, and healthcare support',
    ],
    enquiryTypes: ['visa-assistance', 'university-admissions', 'overseas-jobs', 'tours-vacations'],
    illustrativeEstimate: 'Illustrative demo consultation & study planning package available on request',
    bestFor: 'International students, visiting families, and career movers',
  },
  {
    id: 'dubai',
    city: 'Dubai',
    country: 'UAE',
    category: 'Luxury Escape',
    featured: true,
    artworkKey: 'dubai',
    alt: 'Editorial golden dusk illustration of the Dubai skyline and marina spire',
    overview:
      'Effortless hospitality, modern architectural wonders, desert excursions, and family attractions make Dubai a favorite getaway for Nigerian leisure travelers, honeymooners, and corporate retreats.',
    highlights: [
      'Curated city tours, marina cruises, and desert safaris',
      'Flexible short-stay and week-long holiday packages',
      'Convenient flight schedules from Lagos and Abuja',
      'Options for luxury resorts, serviced apartments, and group trips',
    ],
    enquiryTypes: ['visa-assistance', 'tours-vacations', 'overseas-jobs'],
    illustrativeEstimate: 'Illustrative demo tour estimate from ₦1,680,000 per person (excludes visa fees)',
    bestFor: 'Family holidays, luxury retreats, and quick international breaks',
  },
  {
    id: 'amsterdam',
    city: 'Amsterdam',
    country: 'Netherlands',
    category: 'Culture & Study',
    featured: true,
    artworkKey: 'amsterdam',
    alt: 'Editorial dusk illustration of Amsterdam canal bridge and gabled townhouses',
    overview:
      'Tree-lined canals, golden-age gabled houses, vibrant cycling lanes, and English-taught degree programs make Amsterdam equally appealing for memorable city breaks and international education.',
    highlights: [
      'Historic canal rings, art museums, and day trips to nearby villages',
      'Smooth Schengen rail access to Paris, Brussels, and Germany',
      'Internationally recognized English-language study programs',
      'Relaxed neighborhood cafes and boutique canal hotels',
    ],
    enquiryTypes: ['visa-assistance', 'tours-vacations', 'university-admissions'],
    illustrativeEstimate: 'Illustrative demo tour estimate from ₦2,740,000 per person (excludes visa fees)',
    bestFor: 'City explorers, students, and multi-stop European trips',
  },
  {
    id: 'rome',
    city: 'Rome',
    country: 'Italy',
    category: 'Heritage Tour',
    featured: false,
    artworkKey: 'rome',
    alt: 'Editorial warm dusk illustration of classical arches and domed skyline in Rome',
    overview:
      'Walk through millennia of architecture, sunlit piazzas, and celebrated cuisine. Our custom Rome itineraries balance iconic historic sights with relaxed neighborhood discovery.',
    highlights: [
      'Ancient landmarks paired with curated local food walks',
      'Smooth high-speed rail connections to Florence and Venice',
      'Thoughtfully paced itineraries avoiding rushed queues',
    ],
    enquiryTypes: ['visa-assistance', 'tours-vacations'],
    illustrativeEstimate: 'Illustrative demo tour estimate from ₦2,590,000 per person (excludes visa fees)',
    bestFor: 'History enthusiasts, couples, and family heritage trips',
  },
  {
    id: 'oslo',
    city: 'Oslo',
    country: 'Norway',
    category: 'Nordic Escape',
    featured: false,
    artworkKey: 'oslo',
    alt: 'Editorial dusk illustration of Oslo fjord waterfront and modern Nordic opera house',
    overview:
      'Framed by calm fjords and forested hills, Oslo pairs contemporary Nordic architecture with clean outdoor living—ideal as a stand-alone retreat or paired with Copenhagen and Stockholm.',
    highlights: [
      'Fjord cruises, waterfront architecture, and Nordic museums',
      'Seamless rail and short-hop routes across Scandinavia',
      'Peaceful city atmosphere for slow, scenic travel',
    ],
    enquiryTypes: ['visa-assistance', 'tours-vacations', 'overseas-jobs'],
    bestFor: 'Scenic travelers and Nordic multi-city itineraries',
  },
  {
    id: 'stockholm',
    city: 'Stockholm',
    country: 'Sweden',
    category: 'Nordic Escape',
    featured: false,
    artworkKey: 'stockholm',
    alt: 'Editorial twilight illustration of Stockholm archipelago spires and waterfront reflections',
    overview:
      'Spread across fourteen islands connected by graceful bridges, Stockholm blends medieval charm in Gamla Stan with forward-looking innovation and calm waterfront horizons.',
    highlights: [
      'Island boat excursions and historic cobblestone districts',
      'Easy combination with Copenhagen and Oslo itineraries',
      'Refined boutique stays and family-friendly parks',
    ],
    enquiryTypes: ['visa-assistance', 'tours-vacations'],
    bestFor: 'Archipelago lovers and creative city travelers',
  },
  {
    id: 'lagos',
    city: 'Lagos',
    country: 'Nigeria',
    category: 'Domestic Retreat',
    featured: false,
    artworkKey: 'lagos',
    alt: 'Editorial golden hour illustration of Lagos cable-stayed bridge and coastal lagoon skyline',
    overview:
      'Discover Nigeria’s energetic coastal capital through curated staycations, waterfront dining, contemporary art galleries, and seamless corporate retreat planning.',
    highlights: [
      'Victoria Island & Ikoyi boutique hotel curations',
      'Guided art, culture, and coastal leisure experiences',
      'End-to-end corporate retreat logistics and airport transfers',
    ],
    enquiryTypes: ['tours-vacations'],
    bestFor: 'Weekend staycations, diaspora visits, and corporate groups',
  },
  {
    id: 'abuja',
    city: 'Abuja',
    country: 'Nigeria',
    category: 'Domestic Retreat',
    featured: false,
    artworkKey: 'abuja',
    alt: 'Editorial warm sunset illustration of Abuja monolithic rock formations and skyline',
    overview:
      'Calm tree-lined boulevards, dramatic rock outcrops, and premier hospitality venues make Abuja a polished destination for executive offsites, family getaways, and transit stays.',
    highlights: [
      'Executive conference and retreat coordination',
      'Scenic hillside excursions and weekend resort escapes',
      'Reliable chauffeur transfers and pre-trip concierge support',
    ],
    enquiryTypes: ['tours-vacations'],
    bestFor: 'Executive retreats, diplomatic visitors, and quiet getaways',
  },
];

export const UNIVERSITIES: UniversityItem[] = [
  {
    id: 'bradford',
    name: 'University of Bradford',
    country: 'United Kingdom',
    city: 'Bradford',
    initials: 'UB',
    focusAreas: 'Management · Health Sciences · Engineering',
    accentColor: '#3B2889',
  },
  {
    id: 'teesside',
    name: 'Teesside University',
    country: 'United Kingdom',
    city: 'Middlesbrough',
    initials: 'TU',
    focusAreas: 'Computing · Business · Applied Sciences',
    accentColor: '#5B21B6',
  },
  {
    id: 'calgary',
    name: 'University of Calgary',
    country: 'Canada',
    city: 'Calgary',
    initials: 'UC',
    focusAreas: 'Energy · Data Science · Commerce',
    accentColor: '#1E293B',
  },
  {
    id: 'semo',
    name: 'Southeast Missouri State University',
    country: 'United States',
    city: 'Cape Girardeau',
    initials: 'SM',
    focusAreas: 'Cybersecurity · Education · Business',
    accentColor: '#7C2D12',
  },
  {
    id: 'turku',
    name: 'University of Turku',
    country: 'Finland',
    city: 'Turku',
    initials: 'UT',
    focusAreas: 'Biosciences · Economics · Nordic Studies',
    accentColor: '#1E3A5F',
  },
  {
    id: 'cumbria',
    name: 'University of Cumbria',
    country: 'United Kingdom',
    city: 'Carlisle',
    initials: 'CU',
    focusAreas: 'Healthcare · Education · Arts',
    accentColor: '#4338CA',
  },
];

export const JOB_CATEGORIES: JobCategory[] = [
  'Hospitality',
  'Logistics',
  'Construction',
  'Healthcare Support',
  'Skilled Trades',
  'Agriculture',
];

export const ILLUSTRATIVE_JOBS: JobListing[] = [
  {
    id: 'job-hosp-1',
    title: 'Guest Services Coordinator',
    employerLabel: 'Illustrative Hospitality Group',
    location: 'London',
    country: 'United Kingdom',
    category: 'Hospitality',
    contractType: 'Full-Time · Demo Listing',
    summary:
      'Support front-desk operations, international guest arrivals, and service quality at a contemporary boutique hotel group.',
    requirements: [
      '2+ years in customer service or hotel front-office operations',
      'Strong spoken and written English communication',
      'Ability to work rotating shifts with hospitality standards',
    ],
    postedLabel: 'Illustrative Role',
  },
  {
    id: 'job-log-1',
    title: 'Warehouse Operations Associate',
    employerLabel: 'Illustrative Supply Chain Employer',
    location: 'Rotterdam',
    country: 'Netherlands',
    category: 'Logistics',
    contractType: 'Full-Time · Demo Listing',
    summary:
      'Coordinate inventory verification, pallet staging, and dispatch documentation in a temperature-controlled European hub.',
    requirements: [
      'Familiarity with barcode inventory or ERP dispatch workflows',
      'Attention to workplace health and safety standards',
      'Relevant forklift or logistics certification is an advantage',
    ],
    postedLabel: 'Illustrative Role',
  },
  {
    id: 'job-const-1',
    title: 'Site Electrical Technician',
    employerLabel: 'Illustrative Engineering Contractor',
    location: 'Copenhagen',
    country: 'Denmark',
    category: 'Construction',
    contractType: 'Contract · Demo Listing',
    summary:
      'Assist senior engineers with commercial building wiring checks, panel assembly, and technical safety testing.',
    requirements: [
      'Vocational diploma or trade certification in electrical engineering',
      'Minimum 3 years hands-on commercial installation experience',
      'Clear understanding of technical schematics and PPE protocols',
    ],
    postedLabel: 'Illustrative Role',
  },
  {
    id: 'job-health-1',
    title: 'Adult Care Support Worker',
    employerLabel: 'Illustrative Care Network',
    location: 'Manchester',
    country: 'United Kingdom',
    category: 'Healthcare Support',
    contractType: 'Full-Time · Demo Listing',
    summary:
      'Provide compassionate daily living assistance, mobility support, and companionship to residential care clients.',
    requirements: [
      'Prior caregiving or healthcare assistant experience preferred',
      'Empathetic communication and clear record-keeping habits',
      'Readiness for background verification and English assessment',
    ],
    postedLabel: 'Illustrative Role',
  },
  {
    id: 'job-trades-1',
    title: 'Industrial HVAC & Refrigeration Technician',
    employerLabel: 'Illustrative Facilities Partner',
    location: 'Calgary',
    country: 'Canada',
    category: 'Skilled Trades',
    contractType: 'Full-Time · Demo Listing',
    summary:
      'Maintain commercial ventilation, cooling systems, and preventative diagnostics across modern office and retail sites.',
    requirements: [
      'Documented trade experience with commercial HVAC units',
      'Diagnostic troubleshooting and preventative maintenance skills',
      'Willingness to complete local licensing alignment steps',
    ],
    postedLabel: 'Illustrative Role',
  },
  {
    id: 'job-agri-1',
    title: 'Greenhouse Operations Specialist',
    employerLabel: 'Illustrative Agri-Tech Farm',
    location: 'Aarhus',
    country: 'Denmark',
    category: 'Agriculture',
    contractType: 'Seasonal / Full-Time · Demo Listing',
    summary:
      'Monitor automated irrigation, crop health schedules, and sustainable harvesting workflows in modern indoor facilities.',
    requirements: [
      'Hands-on background in horticulture, agronomy, or modern farming',
      'Comfort operating digital climate monitoring dashboards',
      'Team-oriented approach and reliability in structured schedules',
    ],
    postedLabel: 'Illustrative Role',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'first-international-trip',
    title: 'Preparing for Your First International Trip',
    category: 'Travel',
    date: 'February 2025',
    readTime: '5 min read',
    excerpt:
      'A calm, practical checklist covering passport validity, flight timing, packing essentials, and arrival readiness before you depart Nigeria.',
    image: IMAGES.visaDesk,
    alt: 'Nigerian female travel advisor reviewing a passport and visa application with a Nigerian businessman and a white European colleague',
    author: 'Triplonia Advisory Team',
    sections: [
      {
        heading: 'Start with document validity and copies',
        paragraphs: [
          'Before booking flights or accommodations, confirm your international passport has at least six months of validity beyond your intended return date and enough blank pages for entry stamps. Keep digital copies of your bio-data page, visa sticker, flight confirmations, and hotel reservations stored securely offline.',
          'Organize printed backups in a dedicated travel folder inside your carry-on bag. Border officers often appreciate clear, easily accessible answers regarding your return date, accommodation address, and trip purpose.',
        ],
      },
      {
        heading: 'Plan transit buffers and currency ahead',
        paragraphs: [
          'First-time international travelers frequently underestimate airport processing times and connecting terminal transfers. Aim to arrive at least three hours early for international departures and leave generous layover windows when connecting through busy European or Middle Eastern hubs.',
          'Arrange a small reserve of local currency alongside an internationally enabled payment card, and notify your bank before traveling so card authorizations are not unexpectedly paused on arrival.',
        ],
      },
      {
        heading: 'Pack thoughtfully for climate and regulations',
        paragraphs: [
          'Check seasonal forecasts for your destination city rather than relying on assumptions. Northern European evenings can feel crisp even in late spring, while indoor transit spaces are climate-controlled year-round. Confirm carry-on liquid limits and prohibited item rules prior to reaching security.',
        ],
      },
    ],
  },
  {
    id: 'study-visa-essentials',
    title: 'What International Students Should Know About Study Visas',
    category: 'Education',
    date: 'January 2025',
    readTime: '6 min read',
    excerpt:
      'Key preparation habits for Nigerian students moving from a university offer letter to a well-documented study visa application.',
    image: IMAGES.universityCampus,
    alt: 'Smiling Nigerian and white international university students walking across a modern sunlit campus',
    author: 'Triplonia Education Desk',
    sections: [
      {
        heading: 'Your offer letter is the starting point, not the finish line',
        paragraphs: [
          'Receiving a conditional or unconditional offer from an overseas university is an exciting milestone. From that moment, focus immediately on fulfilling remaining academic or English-language conditions, confirming deposit timelines, and requesting the official sponsorship document required for your study route.',
          'Visa requirements differ significantly between the United Kingdom, Canada, Finland, Denmark, and the United States—always verify the latest official guidance from the relevant embassy or immigration authority.',
        ],
      },
      {
        heading: 'Keep financial records consistent and traceable',
        paragraphs: [
          'Proof-of-funds rules often require funds to be held continuously for a specific maturity period in an eligible account format. Avoid last-minute lump-sum deposits without documented sources, and ensure account names, statements, and bank letters match the exact format requested.',
        ],
      },
      {
        heading: 'Prepare clearly for credibility conversations',
        paragraphs: [
          'Be ready to explain in your own words why you selected a specific degree, how the modules align with your previous education or career goals, and how you plan to fund tuition and living expenses. Clear, authentic preparation makes a meaningful difference.',
        ],
      },
    ],
  },
  {
    id: 'european-trip-guide',
    title: 'A Practical Guide to Planning a European Trip',
    category: 'Travel',
    date: 'December 2024',
    readTime: '5 min read',
    excerpt:
      'How to balance cities like London, Paris, Copenhagen, and Amsterdam without overpacking your itinerary or exhausting your travel budget.',
    image: IMAGES.toursWaterfront,
    alt: 'Mixed group of Nigerian and white European friends laughing along a sunlit European canal promenade',
    author: 'Triplonia Tours Desk',
    sections: [
      {
        heading: 'Choose two complementary cities instead of five hurried stops',
        paragraphs: [
          'When visiting Europe for the first time on a 7- to 10-day holiday, fewer bases mean richer experiences. Pairing Copenhagen with Stockholm or Oslo by train—or combining Paris and Amsterdam on high-speed rail—keeps transit effortless and leaves time to enjoy neighborhoods properly.',
        ],
      },
      {
        heading: 'Match your lodging location to transit lines',
        paragraphs: [
          'A slightly higher hotel rate near a central metro or rail station often saves hours of daily commuting and taxi fares. Prioritize walkable districts with calm evening surroundings and straightforward airport connections.',
        ],
      },
      {
        heading: 'Align visa timelines with peak travel seasons',
        paragraphs: [
          'Schengen and UK visa appointment calendars fill quickly ahead of summer holidays, Easter, and December breaks. Begin assembling documents, travel insurance, and preliminary itineraries several months in advance so plans stay relaxed and flexible.',
        ],
      },
    ],
  },
  {
    id: 'overseas-cv-readiness',
    title: 'Formatting Your CV for Overseas Employment Applications',
    category: 'Careers',
    date: 'November 2024',
    readTime: '4 min read',
    excerpt:
      'Simple structural updates that help skilled professionals present certifications, safety training, and measurable work history clearly to international recruiters.',
    image: IMAGES.manpowerTechnician,
    alt: 'Nigerian electrical technician and white female engineering colleague collaborating over a precision control panel',
    author: 'Triplonia Manpower Team',
    sections: [
      {
        heading: 'Lead with concise role relevance and verifiable skills',
        paragraphs: [
          'International hiring managers spend only moments scanning an initial CV. Replace long biographical summaries with a crisp three-line profile highlighting your core trade, years of practical experience, safety certifications, and availability.',
        ],
      },
      {
        heading: 'Translate local job titles into globally understood terms',
        paragraphs: [
          'Describe the concrete equipment, tools, standards, and workflows you handle daily. For example, specifying commercial HVAC diagnostics, ERP dispatch coordination, or residential guest-care duties helps recruiters compare your background fairly.',
        ],
      },
      {
        heading: 'Keep supporting credentials neatly indexed',
        paragraphs: [
          'Maintain clean scanned PDFs of trade certificates, academic diplomas, reference letters, and valid passport pages so you can respond swiftly when an employer or authorized recruiter requests verification.',
        ],
      },
    ],
  },
  {
    id: 'visa-document-checklist',
    title: 'Common Visa Documentation Mistakes and How to Avoid Them',
    category: 'Visas',
    date: 'October 2024',
    readTime: '5 min read',
    excerpt:
      'Why small inconsistencies in dates, financial letters, or travel purpose descriptions delay applications—and how a structured review helps.',
    image: IMAGES.londonBridge,
    alt: 'Tower Bridge and London skyline along the River Thames at twilight',
    author: 'Triplonia Visa Desk',
    sections: [
      {
        heading: 'Double-check consistency across every form and letter',
        paragraphs: [
          'Dates of employment, intended travel windows, hotel bookings, and sponsorship letters should tell one coherent story. Even innocent typos in passport numbers or mismatched travel dates can raise unnecessary clarification requests.',
        ],
      },
      {
        heading: 'Remember that decisions always rest with authorities',
        paragraphs: [
          'No travel consultancy can guarantee visa approval, because every decision is made solely by the relevant embassy, consulate, or immigration authority. What good preparation delivers is clarity, completeness, and confidence that your case is accurately represented.',
        ],
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-visa-help',
    question: 'How can Triplonia help with my visa application?',
    answer:
      'We provide structured preparation support including destination-specific document checklists, application form review, travel itinerary organization, cover-letter framing, and appointment readiness guidance for tourist, visit, business, and study routes.',
  },
  {
    id: 'faq-documents',
    question: 'What documents do I need to get started?',
    answer:
      'For an initial consultation, a valid international passport copy (or planned travel dates), your intended destination, and a brief overview of your travel, study, or career goal are enough. Once we assess your route, we share a tailored checklist covering financial, employment, academic, or invitation documents where relevant.',
  },
  {
    id: 'faq-universities',
    question: 'Can you help me apply to universities abroad?',
    answer:
      'Yes. We assist students with shortlisting realistic institutions and programs, organizing transcripts and references, reviewing personal statements, preparing application submissions, and planning the subsequent study visa documentation stage. Admissions decisions always remain with each university.',
  },
  {
    id: 'faq-overseas-jobs',
    question: 'How do overseas job applications work?',
    answer:
      'Through Triplonia Manpower, candidates begin with a skills and experience review, international CV alignment, and credential checks across demand sectors such as Hospitality, Logistics, Construction, Healthcare Support, Skilled Trades, and Agriculture. Final hiring and work-authorization decisions rest exclusively with employers and government authorities.',
  },
  {
    id: 'faq-custom-tour',
    question: 'Can I request a customized tour?',
    answer:
      'Absolutely. We design flexible solo, couple, family, and corporate itineraries across Lagos, Abuja, London, Paris, Rome, Copenhagen, Oslo, Stockholm, Amsterdam, and Dubai—tailored to your dates, accommodation preferences, and travel pace.',
  },
  {
    id: 'faq-consultation-cost',
    question: 'How much does a consultation cost?',
    answer:
      'Consultation fees depend on the complexity of your enquiry—such as single-country visit guidance, multi-university admission planning, or customized group travel. When you submit a consultation request, our team outlines applicable service fees transparently before you commit to any paid package.',
  },
  {
    id: 'faq-guarantee',
    question: 'Does Triplonia guarantee visa approval?',
    answer:
      'No. No travel consultancy can guarantee visa approval, university admission, or employment offers. Final decisions are made exclusively by the relevant embassies, immigration authorities, academic institutions, and employers. Our role is to help you prepare accurately, clearly, and thoroughly.',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact the team?',
    answer:
      'You can submit a request using any “Book a Consultation” button on this website or use the contact details listed in the footer. Please note that in this interactive website demo, submitted forms are saved locally in your browser rather than sent to a live server.',
  },
];

export const SERVICE_MAP: Record<ServiceKey, ServiceItem> = SERVICES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ServiceKey, ServiceItem>
);
