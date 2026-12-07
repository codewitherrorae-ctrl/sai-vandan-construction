export interface BusinessSettings {
  id: string;
  companyName: string;
  tagline: string;
  experienceYears: number;
  industry: string;
  location: string;
  contactPhone: string;
  whatsappNumber: string;
  whatsappEnabled: boolean;
  email: string;
  officeAddress: string;
  logoUrl: string;
  cin: string;
  gstin: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  published: boolean;
}

export interface HomepageSlide {
  id: string;
  order: number;
  slideNumber: string;
  eyebrow: string;
  headline: string;
  description: string;
  highlightNote?: string;
  priceLabel?: string;
  imageUrl: string;
  isConceptImage: boolean;
  primaryCtaLabel: string;
  primaryCtaPath: string;
  secondaryCtaLabel?: string;
  secondaryCtaPath?: string;
  published: boolean;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  heroImageUrl: string;
  isConceptImage: boolean;
  offerings: string[];
  benefits: string[];
  pricingLabel: string;
  faqs: ServiceFaq[];
  order: number;
  published: boolean;
}

export type MaterialCategory = 'Cement' | 'Steel' | 'Bricks' | 'Other';

export interface MaterialItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: MaterialCategory;
  gradeOrSize: string;
  unit: string;
  priceInr: number | null;
  priceDisplay: string;
  qualityInfo: string;
  specifications: string[];
  applications: string[];
  imageUrls: string[];
  isConceptImage: boolean;
  lastUpdatedLabel: string;
  order: number;
  published: boolean;
}

export interface MaterialPriceEntry {
  id: string;
  materialId?: string;
  materialName: string;
  brand: string;
  category: MaterialCategory;
  gradeOrSize: string;
  unit: string;
  currentPriceInr: number | null;
  priceDisplay: string;
  lastUpdatedLabel: string;
  order: number;
  published: boolean;
}

export type PackageCategory =
  | 'Turnkey Residential'
  | 'Commercial'
  | 'Hostel'
  | 'Interior Designing'
  | 'Modular Kitchen'
  | 'False Ceiling';

export interface ConstructionPackage {
  id: string;
  name: string;
  category: PackageCategory;
  summary: string;
  pricePerSqFtInr: number | null;
  priceDisplay: string;
  cementBrand: string;
  steelBrand: string;
  brickQuality: string;
  foundationSpecs: string;
  flooring: string;
  electricalWork: string;
  plumbingWork: string;
  doorsWindows: string;
  bathroomFittings: string;
  painting: string;
  interiorInclusions: string;
  estimatedTimeline: string;
  inclusions: string[];
  exclusions: string[];
  order: number;
  published: boolean;
}

export type ProjectCategory =
  | 'Residential Projects'
  | 'Commercial Projects'
  | 'Hostel Projects'
  | 'Interior Designing'
  | 'Modular Kitchens'
  | 'False Ceiling';

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  completionStatus: 'Ongoing' | 'Completed';
  location: string;
  constructionArea: string;
  duration: string;
  projectType: string;
  materialsUsed: string[];
  description: string;
  progressPercent: number;
  imageUrls: string[];
  beforeImageUrl?: string;
  afterImageUrl?: string;
  isConceptImage: boolean;
  order: number;
  published: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  caption: string;
  isConceptImage: boolean;
  order: number;
  published: boolean;
}

export interface CustomerEnquiry {
  id: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  projectLocation: string;
  requiredService: string;
  plotArea: string;
  estimatedBudget: string;
  preferredTimeline: string;
  requirements: string;
  consentToContact: boolean;
  source: string;
  status: 'new' | 'contacted' | 'quoted' | 'archived';
  adminNotes?: string;
  createdAt?: unknown;
}

export interface QuotationRequest {
  id: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  projectLocation: string;
  plotAreaSqFt: number;
  builtUpAreaSqFt: number;
  floors: number;
  constructionType: string;
  packageName: string;
  packageRatePerSqFt: number | null;
  includeInterior: boolean;
  includeModularKitchen: boolean;
  includeFalseCeiling: boolean;
  estimatedTotalInr: number | null;
  notes: string;
  status: 'new' | 'reviewed' | 'sent' | 'archived';
  createdAt?: unknown;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  projectTitle: string;
  location: string;
  quote: string;
  published: boolean;
  order: number;
}

export interface OfferItem {
  id: string;
  title: string;
  description: string;
  validUntil: string;
  ctaLabel: string;
  ctaPath: string;
  published: boolean;
  order: number;
}

export interface Administrator {
  id: string;
  email: string;
  displayName: string;
  role: 'super_admin' | 'admin';
  active: boolean;
}

export interface SeoSettings {
  id: string;
  defaultTitle: string;
  defaultDescription: string;
  keywords: string;
  canonicalBaseUrl: string;
  ogImageUrl: string;
  published: boolean;
}

export interface LegalDocument {
  id: string;
  slug: string;
  title: string;
  category: string;
  content: string;
  published: boolean;
  order: number;
}
