import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Search, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, formatINR } from '../utils/formatters';
import { generatePriceListPdf } from '../utils/pdfGenerator';

export const MaterialsPage: React.FC = () => {
  const { materials, materialPrices, business } = useSiteData();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  const categories = ['All', 'Cement', 'Steel', 'Bricks', 'Other'];
  const brands = useMemo(() => {
    const set = new Set<string>(['All']);
    materials.forEach((m) => set.add(m.brand));
    materialPrices.forEach((p) => set.add(p.brand));
    return Array.from(set);
  }, [materials, materialPrices]);

  const filteredMaterials = useMemo(() => {
    return materials
      .filter((m) => {
        const matchesCat = selectedCategory === 'All' || m.category === selectedCategory;
        const matchesBrand = selectedBrand === 'All' || m.brand === selectedBrand;
        const q = searchTerm.trim().toLowerCase();
        const matchesSearch =
          !q ||
          m.name.toLowerCase().includes(q) ||
          m.brand.toLowerCase().includes(q) ||
          m.gradeOrSize.toLowerCase().includes(q);
        return matchesCat && matchesBrand && matchesSearch;
      })
      .sort((a, b) => {
        if (sortOrder === 'price-asc') {
          return (a.priceInr ?? Number.MAX_SAFE_INTEGER) - (b.priceInr ?? Number.MAX_SAFE_INTEGER);
        }
        if (sortOrder === 'price-desc') {
          return (b.priceInr ?? -1) - (a.priceInr ?? -1);
        }
        return a.order - b.order;
      });
  }, [materials, selectedCategory, selectedBrand, searchTerm, sortOrder]);

  const filteredPriceRows = useMemo(() => {
    return materialPrices
      .filter((p) => {
        const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
        const q = searchTerm.trim().toLowerCase();
        const matchesSearch =
          !q ||
          p.materialName.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.gradeOrSize.toLowerCase().includes(q);
        return matchesCat && matchesBrand && matchesSearch;
      })
      .sort((a, b) => {
        if (sortOrder === 'price-asc') {
          return (
            (a.currentPriceInr ?? Number.MAX_SAFE_INTEGER) -
            (b.currentPriceInr ?? Number.MAX_SAFE_INTEGER)
          );
        }
        if (sortOrder === 'price-desc') {
          return (b.currentPriceInr ?? -1) - (a.currentPriceInr ?? -1);
        }
        return a.order - b.order;
      });
  }, [materialPrices, selectedCategory, selectedBrand, searchTerm, sortOrder]);

  return (
    <div className="pt-20 bg-[#0B0D0F] min-h-screen">
      <SeoHead
        title="Construction Materials & Live Price List"
        description="Approved construction materials used by Sai Vandan Construction Private Limited: UltraTech Weather Plus Cement, Tata TMT Steel, Jindal TMT Steel, and Premium No. 1 Red Bricks."
      />

      {/* Header */}
      <section className="py-14 lg:py-20 border-b border-white/10 bg-[#181A1D]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
            Approved Structural Material Standards
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#F8F6F0] mb-4 text-balance">
            Materials Used in Our Construction Projects
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-3xl leading-relaxed">
            Every structure built by {business.companyName} adheres to approved structural brands. Material rates reflect project schedule quotations managed by our administration team; where live market rates await confirmation, please contact us directly.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-6 border-b border-white/10 bg-[#0B0D0F] sticky top-16 lg:top-20 z-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#C9A45C] text-[#0B0D0F] font-semibold'
                    : 'bg-[#181A1D] text-[#A1A1AA] border border-white/10 hover:text-[#F8F6F0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search material or brand..."
                className="w-full pl-9 pr-3 py-2 bg-[#181A1D] border border-white/15 text-xs text-[#F8F6F0] placeholder:text-[#A1A1AA]/60 focus:outline-none focus:border-[#C9A45C]"
              />
            </div>

            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              aria-label="Filter by brand"
              className="px-3 py-2 bg-[#181A1D] border border-white/15 text-xs text-[#F8F6F0] focus:outline-none focus:border-[#C9A45C]"
            >
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b === 'All' ? 'All Brands' : b}
                </option>
              ))}
            </select>

            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as 'default' | 'price-asc' | 'price-desc')
              }
              aria-label="Sort materials"
              className="px-3 py-2 bg-[#181A1D] border border-white/15 text-xs text-[#F8F6F0] focus:outline-none focus:border-[#C9A45C]"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Materials Catalogue Grid */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {filteredMaterials.length === 0 ? (
            <div className="border border-white/10 bg-[#181A1D] p-12 text-center">
              <p className="text-sm text-[#A1A1AA] mb-4">
                No construction materials matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedBrand('All');
                }}
                className="px-5 py-2.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredMaterials.map((mat) => {
                const waUrl = buildWhatsAppUrl(
                  business.whatsappNumber,
                  business.whatsappEnabled,
                  `Hello ${business.companyName}, I would like to enquire about ${mat.name} (${mat.brand}) for my construction project.`
                );

                return (
                  <article
                    key={mat.id}
                    className="border border-white/10 bg-[#181A1D] grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
                  >
                    <SafeImage
                      src={mat.imageUrls[0]}
                      alt={`${mat.name} - ${mat.brand}`}
                      isConceptImage={mat.isConceptImage}
                      showConceptCaption
                      wrapperClassName="sm:col-span-5 relative min-h-[220px] h-full overflow-hidden"
                    />
                    <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#C9A45C] mb-1">
                          {mat.category} · {mat.brand}
                        </p>
                        <h2 className="font-display text-2xl text-[#F8F6F0] mb-2">
                          {mat.name}
                        </h2>
                        <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                          {mat.qualityInfo}
                        </p>
                        <ul className="space-y-1 text-xs text-[#F8F6F0]/85 mb-4">
                          {mat.specifications.slice(0, 3).map((spec) => (
                            <li key={spec}>• {spec}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-white/10 space-y-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs text-[#A1A1AA]">{mat.unit}</span>
                          <span className="font-mono-tabular text-base font-semibold text-[#C9A45C]">
                            {mat.priceInr !== null
                              ? formatINR(mat.priceInr)
                              : mat.priceDisplay}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                          <Link
                            to={`/materials/${mat.slug}`}
                            className="flex-1 text-center py-2.5 px-3 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673]"
                          >
                            View Details
                          </Link>
                          {waUrl ? (
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-white/20 text-xs font-semibold text-[#F8F6F0] hover:border-[#C9A45C]"
                            >
                              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Enquiry</span>
                            </a>
                          ) : (
                            <Link
                              to={`/contact?service=${encodeURIComponent(`Material Enquiry: ${mat.name}`)}`}
                              className="py-2.5 px-3 border border-white/20 text-xs font-semibold uppercase tracking-wider text-[#F8F6F0] hover:border-[#C9A45C]"
                            >
                              Enquiry
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Responsive Material Price List Table */}
      <section id="price-list" className="py-16 lg:py-24 bg-[#181A1D] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-2">
                Material Rate Schedule
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8F6F0]">
                Approved Material Price List
              </h2>
            </div>

            <button
              type="button"
              onClick={() => generatePriceListPdf(business, filteredPriceRows)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <Download className="w-4 h-4" />
              <span>Download Price List (PDF)</span>
            </button>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block border border-white/10 bg-[#0B0D0F] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-[11px] uppercase tracking-wider text-[#C9A45C] bg-[#141619]">
                  <th className="py-3.5 px-4 font-semibold">Material</th>
                  <th className="py-3.5 px-4 font-semibold">Brand</th>
                  <th className="py-3.5 px-4 font-semibold">Grade / Size</th>
                  <th className="py-3.5 px-4 font-semibold">Unit</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Current Price</th>
                  <th className="py-3.5 px-4 font-semibold">Last Updated</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Enquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {filteredPriceRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#181A1D]/60 transition-colors">
                    <td className="py-4 px-4 font-medium text-[#F8F6F0]">
                      {row.materialName}
                    </td>
                    <td className="py-4 px-4 text-[#A1A1AA]">{row.brand}</td>
                    <td className="py-4 px-4 text-[#A1A1AA]">{row.gradeOrSize}</td>
                    <td className="py-4 px-4 text-[#A1A1AA]">{row.unit}</td>
                    <td className="py-4 px-4 text-right font-mono-tabular font-semibold text-[#C9A45C]">
                      {row.currentPriceInr !== null
                        ? formatINR(row.currentPriceInr)
                        : row.priceDisplay}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#A1A1AA] font-mono-tabular">
                      {row.lastUpdatedLabel}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        to={`/contact?service=${encodeURIComponent(`Material Rate Enquiry: ${row.materialName}`)}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C9A45C] hover:underline"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {filteredPriceRows.map((row) => (
              <div key={row.id} className="border border-white/10 bg-[#0B0D0F] p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-[#C9A45C]">{row.brand}</p>
                    <h3 className="font-semibold text-base text-[#F8F6F0]">
                      {row.materialName}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-sm font-semibold text-[#C9A45C]">
                    {row.currentPriceInr !== null
                      ? formatINR(row.currentPriceInr)
                      : row.priceDisplay}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#A1A1AA]">
                  <p>Grade: {row.gradeOrSize}</p>
                  <p>Unit: {row.unit}</p>
                  <p className="col-span-2">Updated: {row.lastUpdatedLabel}</p>
                </div>
                <Link
                  to={`/contact?service=${encodeURIComponent(`Material Rate Enquiry: ${row.materialName}`)}`}
                  className="block text-center py-2.5 border border-[#C9A45C]/40 text-xs font-semibold uppercase tracking-wider text-[#C9A45C]"
                >
                  Enquire About Rate
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
