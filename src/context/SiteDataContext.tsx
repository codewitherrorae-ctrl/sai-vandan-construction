import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  DEFAULT_BUSINESS_SETTINGS,
  DEFAULT_GALLERY,
  DEFAULT_HOMEPAGE_SLIDES,
  DEFAULT_LEGAL_DOCUMENTS,
  DEFAULT_MATERIAL_PRICES,
  DEFAULT_MATERIALS,
  DEFAULT_OFFERS,
  DEFAULT_PACKAGES,
  DEFAULT_PROJECTS,
  DEFAULT_SEO_SETTINGS,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
} from '../data/defaultContent';
import type {
  Administrator,
  BusinessSettings,
  ConstructionPackage,
  CustomerEnquiry,
  GalleryItem,
  HomepageSlide,
  LegalDocument,
  MaterialItem,
  MaterialPriceEntry,
  OfferItem,
  ProjectItem,
  QuotationRequest,
  SeoSettings,
  ServiceItem,
  TestimonialItem,
} from '../types/domain';
import { isValidSafeId } from '../utils/formatters';

const BOOTSTRAPPED_ADMIN_EMAIL = 'ghaneshmauryag@gmail.com';

interface SiteDataContextValue {
  loading: boolean;
  firestoreConnected: boolean;
  isSeededInFirestore: boolean;
  business: BusinessSettings;
  seo: SeoSettings;
  slides: HomepageSlide[];
  services: ServiceItem[];
  materials: MaterialItem[];
  materialPrices: MaterialPriceEntry[];
  packages: ConstructionPackage[];
  projects: ProjectItem[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  offers: OfferItem[];
  legalDocuments: LegalDocument[];
  // Admin & Auth
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminAuthError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshPublicData: () => Promise<void>;
  seedDatabaseDefaults: () => Promise<void>;
  // Public form submissions
  submitEnquiry: (
    payload: Omit<CustomerEnquiry, 'id' | 'status' | 'createdAt'>
  ) => Promise<string>;
  submitQuotation: (
    payload: Omit<QuotationRequest, 'id' | 'status' | 'createdAt'>
  ) => Promise<string>;
  // Admin data loader
  enquiries: CustomerEnquiry[];
  quotations: QuotationRequest[];
  administrators: Administrator[];
  adminAllSlides: HomepageSlide[];
  adminAllServices: ServiceItem[];
  adminAllMaterials: MaterialItem[];
  adminAllMaterialPrices: MaterialPriceEntry[];
  adminAllPackages: ConstructionPackage[];
  adminAllProjects: ProjectItem[];
  adminAllGallery: GalleryItem[];
  adminAllTestimonials: TestimonialItem[];
  adminAllOffers: OfferItem[];
  adminAllLegalDocs: LegalDocument[];
  loadAdminData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

async function fetchPublishedCollection<T extends { id: string; order?: number }>(
  collectionName: string
): Promise<T[]> {
  const q = query(
    collection(db, collectionName),
    where('published', '==', true),
    limit(50)
  );
  const snap = await getDocs(q);
  const rows = snap.docs.map((d) => ({
    ...(d.data() as Omit<T, 'id'>),
    id: d.id,
  })) as T[];
  return rows.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

async function fetchAllCollectionAdmin<T extends { id: string; order?: number }>(
  collectionName: string
): Promise<T[]> {
  try {
    const q = query(collection(db, collectionName), limit(100));
    const snap = await getDocs(q);
    const rows = snap.docs.map((d) => ({
      ...(d.data() as Omit<T, 'id'>),
      id: d.id,
    })) as T[];
    return rows.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionName);
  }
}

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [loading, setLoading] = useState(true);
  const [firestoreConnected, setFirestoreConnected] = useState(false);
  const [isSeededInFirestore, setIsSeededInFirestore] = useState(false);

  const [business, setBusiness] = useState<BusinessSettings>(DEFAULT_BUSINESS_SETTINGS);
  const [seo, setSeo] = useState<SeoSettings>(DEFAULT_SEO_SETTINGS);
  const [slides, setSlides] = useState<HomepageSlide[]>(DEFAULT_HOMEPAGE_SLIDES);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [materials, setMaterials] = useState<MaterialItem[]>(DEFAULT_MATERIALS);
  const [materialPrices, setMaterialPrices] = useState<MaterialPriceEntry[]>(
    DEFAULT_MATERIAL_PRICES
  );
  const [packages, setPackages] = useState<ConstructionPackage[]>(DEFAULT_PACKAGES);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(
    DEFAULT_TESTIMONIALS
  );
  const [offers, setOffers] = useState<OfferItem[]>(DEFAULT_OFFERS);
  const [legalDocuments, setLegalDocuments] = useState<LegalDocument[]>(
    DEFAULT_LEGAL_DOCUMENTS.filter((d) => d.published)
  );

  // Auth & Admin state
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);

  // Admin collections
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [quotations, setQuotations] = useState<QuotationRequest[]>([]);
  const [administrators, setAdministrators] = useState<Administrator[]>([]);
  const [adminAllSlides, setAdminAllSlides] = useState<HomepageSlide[]>(DEFAULT_HOMEPAGE_SLIDES);
  const [adminAllServices, setAdminAllServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [adminAllMaterials, setAdminAllMaterials] = useState<MaterialItem[]>(DEFAULT_MATERIALS);
  const [adminAllMaterialPrices, setAdminAllMaterialPrices] = useState<MaterialPriceEntry[]>(DEFAULT_MATERIAL_PRICES);
  const [adminAllPackages, setAdminAllPackages] = useState<ConstructionPackage[]>(DEFAULT_PACKAGES);
  const [adminAllProjects, setAdminAllProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [adminAllGallery, setAdminAllGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [adminAllTestimonials, setAdminAllTestimonials] = useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);
  const [adminAllOffers, setAdminAllOffers] = useState<OfferItem[]>(DEFAULT_OFFERS);
  const [adminAllLegalDocs, setAdminAllLegalDocs] = useState<LegalDocument[]>(DEFAULT_LEGAL_DOCUMENTS);

  const refreshPublicData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        bizRows,
        seoRows,
        slideRows,
        svcRows,
        matRows,
        priceRows,
        pkgRows,
        projRows,
        galRows,
        testRows,
        offerRows,
        legalRows,
      ] = await Promise.all([
        fetchPublishedCollection<BusinessSettings>('businessSettings'),
        fetchPublishedCollection<SeoSettings>('seoSettings'),
        fetchPublishedCollection<HomepageSlide>('homepageSlides'),
        fetchPublishedCollection<ServiceItem>('services'),
        fetchPublishedCollection<MaterialItem>('materials'),
        fetchPublishedCollection<MaterialPriceEntry>('materialPrices'),
        fetchPublishedCollection<ConstructionPackage>('constructionPackages'),
        fetchPublishedCollection<ProjectItem>('projects'),
        fetchPublishedCollection<GalleryItem>('gallery'),
        fetchPublishedCollection<TestimonialItem>('testimonials'),
        fetchPublishedCollection<OfferItem>('offers'),
        fetchPublishedCollection<LegalDocument>('legalDocuments'),
      ]);

      setFirestoreConnected(true);
      const seeded = bizRows.length > 0 || slideRows.length > 0;
      setIsSeededInFirestore(seeded);

      if (bizRows.length > 0) {
        const loadedBiz = bizRows[0];
        const usesLegacyLogo =
          !loadedBiz.logoUrl ||
          loadedBiz.logoUrl.includes('Premium_Construction_Company_Logo');
        setBusiness({
          ...loadedBiz,
          logoUrl: usesLegacyLogo
            ? DEFAULT_BUSINESS_SETTINGS.logoUrl
            : loadedBiz.logoUrl,
        });
      }
      if (seoRows.length > 0) setSeo(seoRows[0]);
      if (slideRows.length > 0) {
        setSlides(
          slideRows.map((s) =>
            s.primaryCtaPath === '/calculator'
              ? { ...s, primaryCtaPath: '/packages', primaryCtaLabel: 'Explore Construction Packages' }
              : s
          )
        );
      }
      if (svcRows.length > 0) setServices(svcRows);
      if (matRows.length > 0) setMaterials(matRows);
      if (priceRows.length > 0) setMaterialPrices(priceRows);
      if (pkgRows.length > 0) setPackages(pkgRows);
      if (projRows.length > 0) setProjects(projRows);
      if (galRows.length > 0) setGallery(galRows);
      if (testRows.length > 0) setTestimonials(testRows);
      if (offerRows.length > 0) setOffers(offerRows);
      if (legalRows.length > 0) setLegalDocuments(legalRows);
    } catch (err) {
      console.warn('Using default site content until Firestore is seeded or reachable:', err);
      setFirestoreConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAdminAuthError(null);
      if (!currentUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (!currentUser.email || !currentUser.emailVerified) {
        setIsAdmin(false);
        setAdminAuthError('A verified Google email address is required for admin access.');
        setAuthReady(true);
        return;
      }

      if (currentUser.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminDocRef = doc(db, 'administrators', currentUser.email);
        const snap = await getDoc(adminDocRef);
        if (snap.exists() && snap.data()?.active === true) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
          setAdminAuthError(
            `Account ${currentUser.email} is not authorized in the administrators registry.`
          );
        }
      } catch {
        setIsAdmin(false);
        setAdminAuthError(
          `Account ${currentUser.email} does not have administrator permissions.`
        );
      } finally {
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAdminAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAdminAuthError(
        error instanceof Error ? error.message : 'Google sign-in was cancelled or failed.'
      );
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
    setIsAdmin(false);
  }, []);

  const loadAdminData = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    const [
      enqRows,
      quoteRows,
      adminRows,
      allSlides,
      allServices,
      allMaterials,
      allPrices,
      allPackages,
      allProjects,
      allGallery,
      allTestimonials,
      allOffers,
      allLegal,
    ] = await Promise.all([
      fetchAllCollectionAdmin<CustomerEnquiry>('enquiries'),
      fetchAllCollectionAdmin<QuotationRequest>('quotations'),
      fetchAllCollectionAdmin<Administrator>('administrators'),
      fetchAllCollectionAdmin<HomepageSlide>('homepageSlides'),
      fetchAllCollectionAdmin<ServiceItem>('services'),
      fetchAllCollectionAdmin<MaterialItem>('materials'),
      fetchAllCollectionAdmin<MaterialPriceEntry>('materialPrices'),
      fetchAllCollectionAdmin<ConstructionPackage>('constructionPackages'),
      fetchAllCollectionAdmin<ProjectItem>('projects'),
      fetchAllCollectionAdmin<GalleryItem>('gallery'),
      fetchAllCollectionAdmin<TestimonialItem>('testimonials'),
      fetchAllCollectionAdmin<OfferItem>('offers'),
      fetchAllCollectionAdmin<LegalDocument>('legalDocuments'),
    ]);

    setEnquiries(enqRows);
    setQuotations(quoteRows);
    setAdministrators(adminRows);
    if (allSlides.length > 0) setAdminAllSlides(allSlides);
    if (allServices.length > 0) setAdminAllServices(allServices);
    if (allMaterials.length > 0) setAdminAllMaterials(allMaterials);
    if (allPrices.length > 0) setAdminAllMaterialPrices(allPrices);
    if (allPackages.length > 0) setAdminAllPackages(allPackages);
    if (allProjects.length > 0) setAdminAllProjects(allProjects);
    if (allGallery.length > 0) setAdminAllGallery(allGallery);
    setAdminAllTestimonials(allTestimonials);
    if (allOffers.length > 0) setAdminAllOffers(allOffers);
    if (allLegal.length > 0) setAdminAllLegalDocs(allLegal);
  }, [authReady, isAdmin]);

  const seedDatabaseDefaults = useCallback(async () => {
    if (!isAdmin) {
      throw new Error('Only verified administrators can initialize Firestore defaults.');
    }

    const batch = writeBatch(db);
    const now = serverTimestamp();

    const stripId = <T extends { id: string }>(item: T) => {
      const { id: _unused, ...rest } = item;
      void _unused;
      return { ...rest, createdAt: now, updatedAt: now };
    };

    batch.set(doc(db, 'businessSettings', DEFAULT_BUSINESS_SETTINGS.id), stripId(DEFAULT_BUSINESS_SETTINGS));
    batch.set(doc(db, 'seoSettings', DEFAULT_SEO_SETTINGS.id), stripId(DEFAULT_SEO_SETTINGS));
    batch.set(doc(db, 'administrators', BOOTSTRAPPED_ADMIN_EMAIL), {
      email: BOOTSTRAPPED_ADMIN_EMAIL,
      displayName: 'Primary Owner',
      role: 'super_admin',
      active: true,
      createdAt: now,
      updatedAt: now,
    });

    DEFAULT_HOMEPAGE_SLIDES.forEach((s) => batch.set(doc(db, 'homepageSlides', s.id), stripId(s)));
    DEFAULT_SERVICES.forEach((s) => batch.set(doc(db, 'services', s.id), stripId(s)));
    DEFAULT_MATERIALS.forEach((m) => batch.set(doc(db, 'materials', m.id), stripId(m)));
    DEFAULT_MATERIAL_PRICES.forEach((p) => batch.set(doc(db, 'materialPrices', p.id), stripId(p)));
    DEFAULT_PACKAGES.forEach((p) => batch.set(doc(db, 'constructionPackages', p.id), stripId(p)));
    DEFAULT_PROJECTS.forEach((p) => batch.set(doc(db, 'projects', p.id), stripId(p)));
    DEFAULT_GALLERY.forEach((g) => batch.set(doc(db, 'gallery', g.id), stripId(g)));
    DEFAULT_OFFERS.forEach((o) => batch.set(doc(db, 'offers', o.id), stripId(o)));
    DEFAULT_LEGAL_DOCUMENTS.forEach((l) => batch.set(doc(db, 'legalDocuments', l.id), stripId(l)));

    try {
      await batch.commit();
      setIsSeededInFirestore(true);
      await refreshPublicData();
      await loadAdminData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
    }
  }, [isAdmin, refreshPublicData, loadAdminData]);

  const submitEnquiry = useCallback(
    async (payload: Omit<CustomerEnquiry, 'id' | 'status' | 'createdAt'>): Promise<string> => {
      const id = isValidSafeId('enq');
      const path = `enquiries/${id}`;
      try {
        await setDoc(doc(db, 'enquiries', id), {
          fullName: payload.fullName.trim().slice(0, 120),
          mobileNumber: payload.mobileNumber.trim().slice(0, 25),
          email: (payload.email || '').trim().slice(0, 150),
          projectLocation: payload.projectLocation.trim().slice(0, 200),
          requiredService: payload.requiredService.trim().slice(0, 120),
          plotArea: (payload.plotArea || '').trim().slice(0, 80),
          estimatedBudget: (payload.estimatedBudget || '').trim().slice(0, 100),
          preferredTimeline: (payload.preferredTimeline || '').trim().slice(0, 100),
          requirements: (payload.requirements || '').trim().slice(0, 2000),
          consentToContact: true,
          source: (payload.source || 'website').slice(0, 80),
          status: 'new',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return id;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    []
  );

  const submitQuotation = useCallback(
    async (payload: Omit<QuotationRequest, 'id' | 'status' | 'createdAt'>): Promise<string> => {
      const id = isValidSafeId('qt');
      const path = `quotations/${id}`;
      try {
        await setDoc(doc(db, 'quotations', id), {
          fullName: payload.fullName.trim().slice(0, 120),
          mobileNumber: payload.mobileNumber.trim().slice(0, 25),
          email: (payload.email || '').trim().slice(0, 150),
          projectLocation: payload.projectLocation.trim().slice(0, 200),
          plotAreaSqFt: Number(payload.plotAreaSqFt) || 0,
          builtUpAreaSqFt: Number(payload.builtUpAreaSqFt) || 0,
          floors: Math.max(1, Math.min(50, Number(payload.floors) || 1)),
          constructionType: payload.constructionType.trim().slice(0, 120),
          packageName: payload.packageName.trim().slice(0, 120),
          packageRatePerSqFt:
            payload.packageRatePerSqFt !== null && payload.packageRatePerSqFt !== undefined
              ? Number(payload.packageRatePerSqFt)
              : null,
          includeInterior: Boolean(payload.includeInterior),
          includeModularKitchen: Boolean(payload.includeModularKitchen),
          includeFalseCeiling: Boolean(payload.includeFalseCeiling),
          estimatedTotalInr:
            payload.estimatedTotalInr !== null && payload.estimatedTotalInr !== undefined
              ? Number(payload.estimatedTotalInr)
              : null,
          notes: (payload.notes || '').trim().slice(0, 1500),
          status: 'new',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return id;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    []
  );

  return (
    <SiteDataContext.Provider
      value={{
        loading,
        firestoreConnected,
        isSeededInFirestore,
        business,
        seo,
        slides,
        services,
        materials,
        materialPrices,
        packages,
        projects,
        gallery,
        testimonials,
        offers,
        legalDocuments,
        user,
        authReady,
        isAdmin,
        adminAuthError,
        signInWithGoogle,
        signOutAdmin,
        refreshPublicData,
        seedDatabaseDefaults,
        submitEnquiry,
        submitQuotation,
        enquiries,
        quotations,
        administrators,
        adminAllSlides,
        adminAllServices,
        adminAllMaterials,
        adminAllMaterialPrices,
        adminAllPackages,
        adminAllProjects,
        adminAllGallery,
        adminAllTestimonials,
        adminAllOffers,
        adminAllLegalDocs,
        loadAdminData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within SiteDataProvider');
  }
  return ctx;
}
