import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Database,
  FileCheck2,
  FolderKanban,
  Globe,
  HardHat,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Package,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { SeoHead } from '../../components/SeoHead';
import { useSiteData } from '../../context/SiteDataContext';
import { AdminCatalogPanels } from './AdminCatalogPanels';
import { AdminOperationsPanels } from './AdminOperationsPanels';

type AdminTab =
  | 'overview'
  | 'slides'
  | 'services'
  | 'materials'
  | 'prices'
  | 'packages'
  | 'projects'
  | 'enquiries'
  | 'quotations'
  | 'offers'
  | 'testimonials'
  | 'business'
  | 'seo';

export const AdminDashboardPage: React.FC = () => {
  const {
    user,
    authReady,
    isAdmin,
    adminAuthError,
    signInWithGoogle,
    signOutAdmin,
    business,
    seo,
    isSeededInFirestore,
    seedDatabaseDefaults,
    refreshPublicData,
    loadAdminData,
    enquiries,
    quotations,
    administrators,
    adminAllSlides,
    adminAllServices,
    adminAllMaterials,
    adminAllMaterialPrices,
    adminAllPackages,
    adminAllProjects,
    adminAllTestimonials,
    adminAllOffers,
    adminAllLegalDocs,
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [seeding, setSeeding] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAdmin, loadAdminData]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => {
      setNotice((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleSaved = async () => {
    await Promise.all([refreshPublicData(), loadAdminData()]);
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      await seedDatabaseDefaults();
      showNotice('Firestore collections initialized with Sai Vandan Construction default data.');
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : 'Failed to initialize Firestore defaults.'
      );
    } finally {
      setSeeding(false);
    }
  };

  // Loading auth state
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#0B0D0F] text-[#F8F6F0] flex items-center justify-center p-6">
        <SeoHead title="Admin Portal" noIndex />
        <p className="text-sm text-[#A1A1AA]">Verifying administrator session...</p>
      </div>
    );
  }

  // Unauthenticated or unauthorized screen
  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#0B0D0F] text-[#F8F6F0] flex items-center justify-center p-6">
        <SeoHead title="Admin Login" noIndex />
        <div className="max-w-md w-full border border-[#C9A45C]/30 bg-[#181A1D] p-8 space-y-6">
          <div className="flex items-center justify-between">
            <img
              src={business.logoUrl}
              alt={business.companyName}
              referrerPolicy="no-referrer"
              className="h-12 w-auto object-contain"
            />
            <ShieldCheck className="w-6 h-6 text-[#C9A45C]" />
          </div>

          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-2">
              Protected Administration
            </p>
            <h1 className="font-display text-2xl text-[#F8F6F0] mb-2">
              {business.companyName}
            </h1>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Sign in with an authorized Google account to manage material prices, construction packages, project portfolio, gallery assets, enquiries, and SEO settings.
            </p>
          </div>

          {adminAuthError && (
            <div className="border border-rose-500/40 bg-rose-950/30 p-3.5 text-xs text-rose-200 leading-relaxed">
              {adminAuthError}
            </div>
          )}

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="w-full py-3.5 px-5 bg-[#C9A45C] text-[#0B0D0F] text-sm font-semibold hover:bg-[#d8b673] transition-colors cursor-pointer"
            >
              Sign In with Google
            </button>

            {user && !isAdmin && (
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="w-full py-2.5 px-4 border border-white/15 text-xs text-[#A1A1AA] hover:text-[#F8F6F0] cursor-pointer"
              >
                Sign Out ({user.email})
              </button>
            )}

            <Link
              to="/"
              className="block text-center text-xs text-[#A1A1AA] hover:text-[#C9A45C] pt-2"
            >
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'slides', label: 'Homepage Slides', icon: <SlidersHorizontal className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <HardHat className="w-4 h-4" /> },
    { id: 'materials', label: 'Materials Catalogue', icon: <Package className="w-4 h-4" /> },
    { id: 'prices', label: 'Material Prices', icon: <IndianRupee className="w-4 h-4" /> },
    { id: 'packages', label: 'Packages', icon: <Building2 className="w-4 h-4" /> },
    { id: 'projects', label: 'Portfolio Projects', icon: <FolderKanban className="w-4 h-4" /> },
    {
      id: 'enquiries',
      label: 'Customer Enquiries',
      icon: <Users className="w-4 h-4" />,
      badge: enquiries.filter((e) => e.status === 'new').length || undefined,
    },
    {
      id: 'quotations',
      label: 'Quotations',
      icon: <FileCheck2 className="w-4 h-4" />,
      badge: quotations.filter((q) => q.status === 'new').length || undefined,
    },
    { id: 'offers', label: 'Offers', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'testimonials', label: 'Testimonials', icon: <MessageSquareQuote className="w-4 h-4" /> },
    { id: 'business', label: 'Business Settings', icon: <Building2 className="w-4 h-4" /> },
    { id: 'seo', label: 'SEO, Legal & Admins', icon: <Globe className="w-4 h-4" /> },
  ];

  const catalogTabs = ['slides', 'services', 'materials', 'prices', 'packages', 'projects'];

  return (
    <div className="min-h-screen bg-[#0B0D0F] text-[#F8F6F0] flex flex-col lg:flex-row">
      <SeoHead title="Admin CMS Dashboard" noIndex />

      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 bg-[#181A1D] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#C9A45C]">
              Admin Portal
            </p>
            <p className="font-display text-sm text-[#F8F6F0] mt-0.5 truncate max-w-[175px]">
              {business.companyName}
            </p>
          </div>
          <Link
            to="/"
            className="text-xs text-[#C9A45C] hover:underline shrink-0"
          >
            View Site
          </Link>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between gap-2.5 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#C9A45C] text-[#0B0D0F] font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F8F6F0] hover:bg-[#0B0D0F]/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                {item.icon}
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span
                  className={`font-mono-tabular px-1.5 py-0.5 text-[10px] ${
                    activeTab === item.id
                      ? 'bg-[#0B0D0F] text-[#C9A45C]'
                      : 'bg-[#C9A45C]/20 text-[#C9A45C]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto p-4 border-t border-white/10 hidden lg:block space-y-3">
          <p className="text-[11px] text-[#A1A1AA] truncate">{user.email}</p>
          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 border border-white/15 text-xs text-[#F8F6F0] hover:border-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 max-w-6xl">
        {notice && (
          <div className="mb-6 border border-[#C9A45C]/50 bg-[#181A1D] px-4 py-3 text-xs text-[#F8F6F0] flex items-center justify-between">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-[#C9A45C] hover:underline ml-4 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] mb-1">
                  Operations Summary
                </p>
                <h1 className="font-display text-3xl text-[#F8F6F0]">
                  Content & Lead Management
                </h1>
              </div>
              <button
                type="button"
                disabled={seeding}
                onClick={() => void handleSeedDefaults()}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors cursor-pointer disabled:opacity-50"
              >
                <Database className="w-4 h-4" />
                <span>
                  {seeding
                    ? 'Initializing Firestore...'
                    : isSeededInFirestore
                    ? 'Re-Sync Default Content to Firestore'
                    : 'Initialize Default Content in Firestore'}
                </span>
              </button>
            </div>

            {!isSeededInFirestore && (
              <div className="border border-amber-500/40 bg-amber-950/20 p-5 text-sm text-amber-100 leading-relaxed">
                Your live Firestore database has not been seeded yet—the public website is currently showing verified built-in defaults. Click <strong>Initialize Default Content in Firestore</strong> above to write editable records into Firestore before customizing slides, prices, or business details.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="border border-white/10 bg-[#181A1D] p-5">
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                  Customer Enquiries
                </p>
                <p className="font-mono-tabular text-3xl text-[#F8F6F0]">
                  {enquiries.length}
                </p>
                <p className="text-xs text-[#C9A45C] mt-1">
                  {enquiries.filter((e) => e.status === 'new').length} awaiting response
                </p>
              </div>
              <div className="border border-white/10 bg-[#181A1D] p-5">
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                  Saved Quotations
                </p>
                <p className="font-mono-tabular text-3xl text-[#F8F6F0]">
                  {quotations.length}
                </p>
                <p className="text-xs text-[#C9A45C] mt-1">
                  {quotations.filter((q) => q.status === 'new').length} new estimates
                </p>
              </div>
              <div className="border border-white/10 bg-[#181A1D] p-5">
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                  Tracked Materials
                </p>
                <p className="font-mono-tabular text-3xl text-[#F8F6F0]">
                  {adminAllMaterialPrices.length}
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  {adminAllMaterialPrices.filter((m) => m.currentPriceInr !== null).length} priced in INR
                </p>
              </div>
              <div className="border border-white/10 bg-[#181A1D] p-5">
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                  Active Packages & Portfolio
                </p>
                <p className="font-mono-tabular text-3xl text-[#F8F6F0]">
                  {adminAllPackages.length} / {adminAllProjects.length}
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  Published portfolio entries
                </p>
              </div>
            </div>

            <div className="border border-white/10 bg-[#181A1D] p-6 space-y-3 text-xs text-[#A1A1AA] leading-relaxed">
              <p className="text-sm font-medium text-[#F8F6F0]">
                Recommended First-Time Launch Checklist
              </p>
              <p>
                1. Open <strong className="text-[#F8F6F0]">Business Settings</strong> to add your official business email, WhatsApp Business number, CIN, and GSTIN (WhatsApp buttons automatically stay hidden until enabled).
              </p>
              <p>
                2. Open <strong className="text-[#F8F6F0]">Material Prices</strong> and <strong className="text-[#F8F6F0]">Packages</strong> to enter verified INR market rates; unpriced items transparently show "Contact for Price" / "Request Custom Quote".
              </p>
              <p>
                3. Open <strong className="text-[#F8F6F0]">Portfolio Projects</strong> to upload genuine photographs from ongoing or completed Lucknow construction sites (ensure Firebase Storage rules are enabled in Firebase Console if uploading directly from your device).
              </p>
            </div>
          </div>
        )}

        {catalogTabs.includes(activeTab) && (
          <AdminCatalogPanels
            activeTab={activeTab}
            slides={adminAllSlides}
            services={adminAllServices}
            materials={adminAllMaterials}
            materialPrices={adminAllMaterialPrices}
            packages={adminAllPackages}
            projects={adminAllProjects}
            onSaved={handleSaved}
            notify={showNotice}
          />
        )}

        {!catalogTabs.includes(activeTab) && activeTab !== 'overview' && (
          <AdminOperationsPanels
            activeTab={activeTab}
            enquiries={enquiries}
            quotations={quotations}
            offers={adminAllOffers}
            testimonials={adminAllTestimonials}
            business={business}
            seo={seo}
            legalDocs={adminAllLegalDocs}
            administrators={administrators}
            onSaved={handleSaved}
            notify={showNotice}
          />
        )}
      </div>
    </div>
  );
};
