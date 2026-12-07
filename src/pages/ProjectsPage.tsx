import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Maximize2, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { useSiteData } from '../context/SiteDataContext';
import type { ProjectItem } from '../types/domain';

const PROJECT_CATEGORIES = [
  'All',
  'Residential Projects',
  'Commercial Projects',
  'Hostel Projects',
  'Interior Designing',
  'Modular Kitchens',
  'False Ceiling',
];

export const ProjectsPage: React.FC = () => {
  const { projects } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Ongoing' | 'Completed'>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [viewMode, setViewMode] = useState<'gallery' | 'before-after'>('gallery');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const catOk = selectedCategory === 'All' || p.category === selectedCategory;
      const statusOk = statusFilter === 'All' || p.completionStatus === statusFilter;
      return catOk && statusOk;
    });
  }, [projects, selectedCategory, statusFilter]);

  return (
    <div className="pt-20 bg-[#0B0D0F] min-h-screen">
      <SeoHead
        title="Architectural Project Portfolio"
        description="Explore residential, commercial, hostel, modular kitchen, and interior designing project showcases by Sai Vandan Construction Private Limited in Lucknow."
      />

      <section className="py-14 lg:py-20 bg-[#181A1D] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
              Architectural & Construction Portfolio
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#F8F6F0] mb-4 text-balance">
              Selected Structural & Interior Works
            </h1>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Curated folio across residential villas, commercial buildings, institutional hostels, modular kitchens, false ceilings, and interior architecture in Lucknow. Concept architectural visuals are marked clearly until completed site photography is published.
            </p>
          </div>
          <div className="border border-white/10 bg-[#0B0D0F] px-5 py-4 shrink-0 text-xs space-y-1">
            <p className="text-[#A1A1AA] uppercase tracking-wider">Published Folio Entries</p>
            <p className="font-mono-tabular text-2xl text-[#C9A45C] font-semibold">
              {String(projects.length).padStart(2, '0')} Works
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="border-b border-white/10 bg-[#0B0D0F]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#C9A45C] text-[#0B0D0F] font-semibold'
                    : 'bg-[#181A1D] text-[#A1A1AA] border border-white/10 hover:text-[#F8F6F0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {(['All', 'Ongoing', 'Completed'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors ${
                  statusFilter === st
                    ? 'bg-[#F8F6F0] text-[#0B0D0F] font-semibold'
                    : 'bg-[#181A1D] text-[#A1A1AA] border border-white/10 hover:text-[#F8F6F0]'
                }`}
              >
                {st === 'All' ? 'All Statuses' : `${st} Projects`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {filtered.length === 0 ? (
            <div className="border border-white/10 bg-[#181A1D] p-12 text-center space-y-3">
              <p className="text-base text-[#F8F6F0] font-display">
                No projects published in this category yet
              </p>
              <p className="text-sm text-[#A1A1AA]">
                Verified project records and site photographs can be published anytime from the Admin Dashboard.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((proj, idx) => (
                <article
                  key={proj.id}
                  className="border border-white/10 bg-[#181A1D] flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    <div className="relative">
                      <SafeImage
                        src={proj.imageUrls[0]}
                        alt={proj.name}
                        isConceptImage={proj.isConceptImage}
                        showConceptCaption
                        wrapperClassName="relative aspect-[16/10] w-full overflow-hidden"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProject(proj);
                          setViewMode('gallery');
                        }}
                        aria-label={`Inspect ${proj.name}`}
                        className="absolute top-3 right-3 p-2 bg-[#0B0D0F]/80 text-[#F8F6F0] hover:text-[#C9A45C] border border-white/15 cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#C9A45C]">
                        <span className="font-mono-tabular">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{proj.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{proj.completionStatus}</span>
                      </div>
                      <h2 className="font-display text-2xl text-[#F8F6F0]">
                        {proj.name}
                      </h2>
                      <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
                        <span>{proj.location}</span>
                      </p>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        {proj.description}
                      </p>

                      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs">
                        <div>
                          <p className="text-[#A1A1AA]">Area</p>
                          <p className="text-[#F8F6F0] font-medium">{proj.constructionArea}</p>
                        </div>
                        <div>
                          <p className="text-[#A1A1AA]">Duration</p>
                          <p className="text-[#F8F6F0] font-medium">{proj.duration}</p>
                        </div>
                      </div>

                      {proj.completionStatus === 'Ongoing' && (
                        <div className="pt-2">
                          <div className="flex justify-between text-[11px] text-[#A1A1AA] mb-1">
                            <span>Construction Progress</span>
                            <span className="font-mono-tabular text-[#C9A45C]">
                              {proj.progressPercent}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-[#0B0D0F] overflow-hidden">
                            <div
                              className="h-full bg-[#C9A45C]"
                              style={{ width: `${Math.min(100, Math.max(0, proj.progressPercent))}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveProject(proj);
                        setViewMode('gallery');
                      }}
                      className="flex-1 py-2.5 px-3 border border-white/20 text-xs font-semibold uppercase tracking-wider text-[#F8F6F0] hover:border-[#C9A45C] cursor-pointer"
                    >
                      Project Specs
                    </button>
                    <Link
                      to={`/contact?service=${encodeURIComponent(proj.projectType || proj.category)}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673]"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0D0F]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#181A1D] border border-[#C9A45C]/30 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <p className="text-xs text-[#C9A45C]">
                  {activeProject.category} · {activeProject.completionStatus}
                </p>
                <h3 className="font-display text-2xl text-[#F8F6F0]">
                  {activeProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="p-2 text-[#A1A1AA] hover:text-[#F8F6F0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {activeProject.beforeImageUrl && activeProject.afterImageUrl && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('gallery')}
                    className={`px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      viewMode === 'gallery'
                        ? 'bg-[#C9A45C] text-[#0B0D0F]'
                        : 'bg-[#0B0D0F] text-[#A1A1AA]'
                    }`}
                  >
                    Project Views
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('before-after')}
                    className={`px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      viewMode === 'before-after'
                        ? 'bg-[#C9A45C] text-[#0B0D0F]'
                        : 'bg-[#0B0D0F] text-[#A1A1AA]'
                    }`}
                  >
                    Before & After Comparison
                  </button>
                </div>
              )}

              {viewMode === 'before-after' &&
              activeProject.beforeImageUrl &&
              activeProject.afterImageUrl ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                      Before / Structural Stage
                    </p>
                    <SafeImage
                      src={activeProject.beforeImageUrl}
                      alt={`${activeProject.name} before`}
                      isConceptImage={activeProject.isConceptImage}
                      wrapperClassName="aspect-[16/10] border border-white/10"
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#C9A45C] mb-2">
                      After / Finished Stage
                    </p>
                    <SafeImage
                      src={activeProject.afterImageUrl}
                      alt={`${activeProject.name} after`}
                      isConceptImage={activeProject.isConceptImage}
                      wrapperClassName="aspect-[16/10] border border-white/10"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeProject.imageUrls.map((url, idx) => (
                    <SafeImage
                      key={url + idx}
                      src={url}
                      alt={`${activeProject.name} photo ${idx + 1}`}
                      isConceptImage={activeProject.isConceptImage}
                      showConceptCaption
                      wrapperClassName="aspect-[16/10] border border-white/10"
                    />
                  ))}
                </div>
              )}

              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {activeProject.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-4 text-xs">
                <div>
                  <p className="text-[#A1A1AA]">Location</p>
                  <p className="text-[#F8F6F0] font-medium mt-0.5">{activeProject.location}</p>
                </div>
                <div>
                  <p className="text-[#A1A1AA]">Project Type</p>
                  <p className="text-[#F8F6F0] font-medium mt-0.5">{activeProject.projectType}</p>
                </div>
                <div>
                  <p className="text-[#A1A1AA]">Construction Area</p>
                  <p className="text-[#F8F6F0] font-medium mt-0.5">{activeProject.constructionArea}</p>
                </div>
                <div>
                  <p className="text-[#A1A1AA]">Duration</p>
                  <p className="text-[#F8F6F0] font-medium mt-0.5">{activeProject.duration}</p>
                </div>
              </div>

              {activeProject.materialsUsed.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C9A45C] mb-2">
                    Materials Specified
                  </p>
                  <p className="text-sm text-[#F8F6F0]">
                    {activeProject.materialsUsed.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
