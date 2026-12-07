import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { formatINR } from '../utils/formatters';

export const PackagesPage: React.FC = () => {
  const { packages } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const residentialPackages = packages.filter(
    (p) => p.category === 'Turnkey Residential'
  );
  const specializedPackages = packages.filter(
    (p) => p.category !== 'Turnkey Residential'
  );

  const visiblePackages =
    selectedCategory === 'All'
      ? packages
      : packages.filter((p) => p.category === selectedCategory);

  const comparisonRows: { label: string; key: keyof typeof packages[0] }[] = [
    { label: 'Rate per Sq. Ft.', key: 'priceDisplay' },
    { label: 'Cement Brand', key: 'cementBrand' },
    { label: 'Steel Brand', key: 'steelBrand' },
    { label: 'Brick Quality', key: 'brickQuality' },
    { label: 'Foundation Specs', key: 'foundationSpecs' },
    { label: 'Flooring', key: 'flooring' },
    { label: 'Electrical Work', key: 'electricalWork' },
    { label: 'Plumbing Work', key: 'plumbingWork' },
    { label: 'Doors & Windows', key: 'doorsWindows' },
    { label: 'Bathroom Fittings', key: 'bathroomFittings' },
    { label: 'Painting', key: 'painting' },
    { label: 'Interior Inclusions', key: 'interiorInclusions' },
    { label: 'Estimated Timeline', key: 'estimatedTimeline' },
  ];

  return (
    <div className="pt-20 bg-[#0B0D0F] min-h-screen">
      <SeoHead
        title="Construction Packages & Pricing"
        description="Compare Standard, Premium, and Luxury turnkey construction packages, commercial, hostel, modular kitchen, and false ceiling pricing in Lucknow."
      />

      {/* Header */}
      <section className="py-14 lg:py-20 bg-[#181A1D] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
              Packages & Specifications
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#F8F6F0] mb-4 text-balance">
              Turnkey Construction & Interior Packages
            </h1>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Explore our Standard, Premium, and Luxury construction tiers alongside specialized commercial, hostel, modular kitchen, false ceiling, and interior design scopes. All pricing is centrally managed by the business; request a custom quote whenever site-specific rates apply.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Request Custom Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Category Filter */}
      <div className="border-b border-white/10 bg-[#0B0D0F]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap gap-2">
          {[
            'All',
            'Turnkey Residential',
            'Commercial',
            'Hostel',
            'Interior Designing',
          ].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-medium cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#C9A45C] text-[#0B0D0F] font-semibold'
                  : 'bg-[#181A1D] text-[#A1A1AA] border border-white/10 hover:text-[#F8F6F0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Package Cards */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {visiblePackages.map((pkg) => (
            <div
              key={pkg.id}
              className="border border-white/10 bg-[#181A1D] p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#C9A45C] mb-2">
                  {pkg.category}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#F8F6F0] mb-2">
                  {pkg.name}
                </h2>
                <p className="font-mono-tabular text-lg font-semibold text-[#C9A45C] mb-4">
                  {pkg.pricePerSqFtInr !== null
                    ? `${formatINR(pkg.pricePerSqFtInr)} / sq. ft.`
                    : pkg.priceDisplay}
                </p>
                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
                  {pkg.summary}
                </p>

                <div className="space-y-2 border-t border-white/10 pt-4 mb-5 text-xs">
                  <p className="text-[#F8F6F0]">
                    <span className="text-[#A1A1AA]">Cement:</span> {pkg.cementBrand}
                  </p>
                  <p className="text-[#F8F6F0]">
                    <span className="text-[#A1A1AA]">Steel:</span> {pkg.steelBrand}
                  </p>
                  <p className="text-[#F8F6F0]">
                    <span className="text-[#A1A1AA]">Bricks:</span> {pkg.brickQuality}
                  </p>
                  <p className="text-[#F8F6F0]">
                    <span className="text-[#A1A1AA]">Timeline:</span> {pkg.estimatedTimeline}
                  </p>
                </div>

                {pkg.inclusions.length > 0 && (
                  <div className="mb-4">
                    <p className="text-[11px] uppercase tracking-wider text-[#C9A45C] mb-2">
                      Package Inclusions
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#F8F6F0]/85">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#C9A45C] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {pkg.exclusions.length > 0 && (
                  <div className="mb-6">
                    <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-2">
                      Exclusions
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                      {pkg.exclusions.map((exc) => (
                        <li key={exc} className="flex items-start gap-2">
                          <Minus className="w-3.5 h-3.5 text-[#A1A1AA] shrink-0 mt-0.5" />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Link
                to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                className="block text-center py-3 px-4 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors"
              >
                Request Quotation
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Package Comparison Matrix */}
      {residentialPackages.length > 0 && (
        <section className="py-16 lg:py-24 bg-[#181A1D] border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="mb-10">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-2">
                Side-by-Side Comparison
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8F6F0]">
                Standard vs. Premium vs. Luxury Specification Matrix
              </h2>
            </div>

            <div className="border border-white/10 bg-[#0B0D0F] overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-white/15 bg-[#141619]">
                    <th className="py-4 px-5 text-xs uppercase tracking-wider text-[#A1A1AA] w-56">
                      Specification
                    </th>
                    {residentialPackages.map((pkg) => (
                      <th
                        key={pkg.id}
                        className="py-4 px-5 font-display text-xl text-[#F8F6F0]"
                      >
                        {pkg.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                  {comparisonRows.map((row) => (
                    <tr key={row.label} className="hover:bg-[#181A1D]/50">
                      <td className="py-4 px-5 font-semibold text-[#C9A45C] align-top">
                        {row.label}
                      </td>
                      {residentialPackages.map((pkg) => {
                        const val =
                          row.key === 'priceDisplay' && pkg.pricePerSqFtInr !== null
                            ? `${formatINR(pkg.pricePerSqFtInr)} / sq. ft.`
                            : String(pkg[row.key] || '—');
                        return (
                          <td
                            key={pkg.id + row.label}
                            className={`py-4 px-5 align-top leading-relaxed ${
                              row.key === 'priceDisplay'
                                ? 'font-mono-tabular font-semibold text-[#F8F6F0]'
                                : 'text-[#A1A1AA]'
                            }`}
                          >
                            {val}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {specializedPackages.length > 0 && (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {specializedPackages.map((sp) => (
                  <div key={sp.id} className="border border-white/10 bg-[#0B0D0F] p-6">
                    <p className="text-xs text-[#C9A45C] uppercase tracking-wider mb-1">
                      {sp.category}
                    </p>
                    <h3 className="font-display text-xl text-[#F8F6F0] mb-1">
                      {sp.name}
                    </h3>
                    <p className="font-mono-tabular text-sm text-[#C9A45C] mb-3">
                      {sp.pricePerSqFtInr !== null
                        ? `${formatINR(sp.pricePerSqFtInr)} / sq. ft.`
                        : sp.priceDisplay}
                    </p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                      {sp.summary}
                    </p>
                    <Link
                      to={`/contact?package=${encodeURIComponent(sp.name)}`}
                      className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] hover:underline"
                    >
                      Request Custom Quote →
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
