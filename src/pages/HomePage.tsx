import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { EnquiryForm } from '../components/EnquiryForm';
import { OfficeMap } from '../components/OfficeMap';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { formatINR, sanitizePhoneForDial } from '../utils/formatters';

export const HomePage: React.FC = () => {
  const {
    business,
    services,
    materials,
    packages,
    projects,
    offers,
    testimonials,
  } = useSiteData();

  const residentialPackages = packages.filter(
    (p) => p.category === 'Turnkey Residential'
  );

  return (
    <div>
      <SeoHead />
      <HeroSlider />

      {/* 1. Architectural Vision & 35 Years Experience */}
      <section className="py-20 lg:py-28 bg-[#0B0D0F] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="border border-[#C9A45C]/30 bg-[#181A1D] p-8 sm:p-10">
                <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-4">
                  Established Legacy
                </p>
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-display text-6xl sm:text-7xl text-[#F8F6F0] font-semibold">
                    {business.experienceYears}
                  </span>
                  <span className="text-lg text-[#C9A45C] font-medium">
                    Years of Experience
                  </span>
                </div>
                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
                  Serving Lucknow, Uttar Pradesh with structural engineering precision, architectural planning, and transparent turnkey project delivery.
                </p>
                <div className="border-t border-white/10 pt-5 space-y-2 text-xs text-[#F8F6F0]/85">
                  <p>Experienced Structural Engineers & Architects</p>
                  <p>Complete Legal Transparency & Milestone Contracts</p>
                  <p>Approved Branded Structural Materials</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C]">
                {business.companyName}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F8F6F0] leading-tight text-balance">
                Trusted Construction, Architecture & Interior Designing in Lucknow
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                Sai Vandan Construction Private Limited is dedicated to earning every client's trust through structural strength, high-grade workmanship, timely completion, and honest contractual documentation. Whether building an independent villa, commercial building, institutional hostel, or custom interior, our engineers and architects manage every stage with accountability.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors"
                >
                  <span>Discover Our Vision</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/legal"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 text-[#F8F6F0] text-xs font-semibold uppercase tracking-wider hover:border-[#C9A45C] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#C9A45C]" />
                  <span>Legal Transparency</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Architectural Portfolio Showcase */}
      {projects.length > 0 && (
        <section className="py-20 lg:py-28 bg-[#181A1D] border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
                  Architectural Portfolio
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F8F6F0] leading-tight text-balance">
                  Signature Residential, Commercial & Interior Works
                </h2>
                <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed">
                  Explore our structural execution, building elevations, institutional hostels, and interior design portfolio tailored for Lucknow.
                </p>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {projects.slice(0, 1).map((featured) => (
                <Link
                  key={featured.id}
                  to="/projects"
                  className="lg:col-span-7 group border border-white/10 bg-[#0B0D0F] hover:border-[#C9A45C]/60 transition-colors flex flex-col overflow-hidden"
                >
                  <SafeImage
                    src={featured.imageUrls[0]}
                    alt={featured.name}
                    isConceptImage={featured.isConceptImage}
                    showConceptCaption
                    wrapperClassName="relative aspect-[16/10] w-full overflow-hidden"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-[#C9A45C] mb-2">
                        <span className="font-mono-tabular">01</span>
                        <span aria-hidden="true">·</span>
                        <span>{featured.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featured.completionStatus}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#F8F6F0] group-hover:text-[#C9A45C] transition-colors mb-3">
                        {featured.name}
                      </h3>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        {featured.description}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs">
                      <div>
                        <span className="block text-[#A1A1AA] mb-0.5">Location</span>
                        <span className="text-[#F8F6F0] font-medium">{featured.location}</span>
                      </div>
                      <div>
                        <span className="block text-[#A1A1AA] mb-0.5">Area</span>
                        <span className="text-[#F8F6F0] font-medium font-mono-tabular">
                          {featured.constructionArea}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[#A1A1AA] mb-0.5">Duration</span>
                        <span className="text-[#F8F6F0] font-medium">{featured.duration}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}

              <div className="lg:col-span-5 grid grid-cols-1 gap-6">
                {projects.slice(1, 3).map((proj, i) => (
                  <Link
                    key={proj.id}
                    to="/projects"
                    className="group border border-white/10 bg-[#0B0D0F] hover:border-[#C9A45C]/60 transition-colors grid grid-cols-1 sm:grid-cols-5 overflow-hidden"
                  >
                    <SafeImage
                      src={proj.imageUrls[0]}
                      alt={proj.name}
                      isConceptImage={proj.isConceptImage}
                      wrapperClassName="relative sm:col-span-2 h-48 sm:h-full w-full overflow-hidden"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="sm:col-span-3 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-[11px] text-[#C9A45C] mb-1.5">
                          <span className="font-mono-tabular">0{i + 2}</span>
                          <span aria-hidden="true">·</span>
                          <span>{proj.category}</span>
                        </div>
                        <h3 className="font-display text-xl text-[#F8F6F0] group-hover:text-[#C9A45C] transition-colors mb-2">
                          {proj.name}
                        </h3>
                        <p className="text-xs text-[#A1A1AA] leading-relaxed line-clamp-2 mb-3">
                          {proj.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-[#A1A1AA] pt-3 border-t border-white/10">
                        <span>{proj.constructionArea}</span>
                        <span className="text-[#C9A45C] font-semibold uppercase tracking-wider inline-flex items-center gap-1">
                          <span>Inspect</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {projects.length > 3 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                {projects.slice(3, 6).map((proj, i) => (
                  <Link
                    key={proj.id}
                    to="/projects"
                    className="group border border-white/10 bg-[#0B0D0F] hover:border-[#C9A45C]/60 transition-colors flex flex-col overflow-hidden"
                  >
                    <SafeImage
                      src={proj.imageUrls[0]}
                      alt={proj.name}
                      isConceptImage={proj.isConceptImage}
                      wrapperClassName="relative h-48 w-full overflow-hidden"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-[11px] text-[#C9A45C] mb-1.5">
                          <span className="font-mono-tabular">0{i + 4}</span>
                          <span aria-hidden="true">·</span>
                          <span>{proj.category}</span>
                        </div>
                        <h3 className="font-display text-xl text-[#F8F6F0] group-hover:text-[#C9A45C] transition-colors mb-1.5">
                          {proj.name}
                        </h3>
                      </div>
                      <p className="text-xs text-[#A1A1AA] pt-2 border-t border-white/10">
                        {proj.location} · {proj.constructionArea}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. Core Services Bento Showcase */}
      <section className="py-20 lg:py-28 bg-[#181A1D] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
                Our Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F8F6F0] leading-tight text-balance">
                End-to-End Architectural, Civil & Interior Solutions
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A45C] hover:underline whitespace-nowrap"
            >
              <span>Request Service Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <Link
                key={svc.id}
                to={`/services/${svc.slug}`}
                className="group border border-white/10 bg-[#0B0D0F] hover:border-[#C9A45C]/60 transition-colors flex flex-col overflow-hidden"
              >
                <SafeImage
                  src={svc.heroImageUrl}
                  alt={svc.title}
                  isConceptImage={svc.isConceptImage}
                  showConceptCaption
                  wrapperClassName="relative h-56 w-full overflow-hidden"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#C9A45C] mb-2">
                      <span className="font-mono-tabular">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Lucknow Service</span>
                    </div>
                    <h3 className="font-display text-2xl text-[#F8F6F0] group-hover:text-[#C9A45C] transition-colors mb-2.5">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">
                      {svc.shortDescription}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A45C] pt-2 border-t border-white/10">
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Approved Construction Materials Spotlight */}
      <section className="py-20 lg:py-28 bg-[#0B0D0F] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
                Approved Material Standards
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F8F6F0] leading-tight text-balance">
                Strength Anchored in Verified Materials
              </h2>
              <p className="text-sm text-[#A1A1AA] mt-3">
                Materials deployed across our construction projects—view verified specifications, current schedule rates, and brand details.
              </p>
            </div>
            <Link
              to="/materials"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#C9A45C]/40 text-xs font-semibold uppercase tracking-wider text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#0B0D0F] transition-colors whitespace-nowrap"
            >
              <span>View Materials & Price List</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {materials.slice(0, 4).map((mat) => (
              <div
                key={mat.id}
                className="border border-white/10 bg-[#181A1D] flex flex-col justify-between overflow-hidden"
              >
                <SafeImage
                  src={mat.imageUrls[0]}
                  alt={`${mat.name} — ${mat.brand}`}
                  isConceptImage={mat.isConceptImage}
                  wrapperClassName="relative h-48 w-full overflow-hidden"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#C9A45C] mb-1">
                      {mat.category} · {mat.brand}
                    </p>
                    <h3 className="font-display text-xl text-[#F8F6F0] mb-2">
                      {mat.name}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4 line-clamp-3">
                      {mat.qualityInfo}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs text-[#A1A1AA]">{mat.unit}</span>
                      <span className="font-mono-tabular text-sm font-semibold text-[#C9A45C]">
                        {mat.priceInr !== null ? formatINR(mat.priceInr) : mat.priceDisplay}
                      </span>
                    </div>
                    <Link
                      to={`/materials/${mat.slug}`}
                      className="block text-center py-2.5 border border-white/15 text-xs font-semibold uppercase tracking-wider text-[#F8F6F0] hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
                    >
                      View Specifications
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Turnkey Construction & Interior Packages */}
      <section className="py-20 lg:py-28 bg-[#181A1D] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
                Transparent Turnkey Tiers
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F8F6F0] leading-tight text-balance">
                Turnkey Construction & Interior Packages
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/packages"
                className="px-5 py-3 border border-white/20 text-xs font-semibold uppercase tracking-wider text-[#F8F6F0] hover:border-[#C9A45C] transition-colors"
              >
                Compare All Packages
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {residentialPackages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`border p-7 flex flex-col justify-between ${
                  idx === 1
                    ? 'border-[#C9A45C] bg-[#0B0D0F]'
                    : 'border-white/10 bg-[#0B0D0F]/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs uppercase tracking-widest text-[#C9A45C]">
                      {pkg.category}
                    </span>
                    <span className="font-mono-tabular text-xs text-[#A1A1AA]">
                      Tier 0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[#F8F6F0] mb-2">
                    {pkg.name}
                  </h3>
                  <p className="font-mono-tabular text-lg text-[#C9A45C] font-semibold mb-4">
                    {pkg.pricePerSqFtInr !== null
                      ? `${formatINR(pkg.pricePerSqFtInr)} / sq. ft.`
                      : pkg.priceDisplay}
                  </p>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
                    {pkg.summary}
                  </p>

                  <div className="space-y-2.5 border-t border-white/10 pt-5 mb-6 text-xs text-[#F8F6F0]/85">
                    <p><span className="text-[#A1A1AA]">Cement:</span> {pkg.cementBrand}</p>
                    <p><span className="text-[#A1A1AA]">Steel:</span> {pkg.steelBrand}</p>
                    <p><span className="text-[#A1A1AA]">Bricks:</span> {pkg.brickQuality}</p>
                    {pkg.inclusions.slice(0, 3).map((inc) => (
                      <div key={inc} className="flex items-start gap-2 pt-1">
                        <Check className="w-3.5 h-3.5 text-[#C9A45C] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/contact?package=${encodeURIComponent(pkg.name)}`}
                  className="block text-center py-3 px-4 bg-[#181A1D] border border-[#C9A45C]/40 text-xs font-semibold uppercase tracking-wider text-[#F8F6F0] hover:bg-[#C9A45C] hover:text-[#0B0D0F] transition-colors"
                >
                  Request Quotation
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Construction Process & Timeline */}
      <ProcessTimeline />

      {/* 6. Why Choose Sai Vandan Construction */}
      <WhyChooseSection />

      {/* 7. Active Offers & Verified Testimonials (only rendered when present) */}
      {(offers.length > 0 || testimonials.length > 0) && (
        <section className="py-16 bg-[#0B0D0F] border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="border border-[#C9A45C]/40 bg-[#181A1D] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="max-w-2xl">
                  <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] mb-2">
                    {offer.validUntil || 'Business Consultation'}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#F8F6F0] mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {offer.description}
                  </p>
                </div>
                <Link
                  to={offer.ctaPath || '/contact'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{offer.ctaLabel || 'Book Consultation'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}

            {testimonials.length > 0 && (
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] mb-3">
                  Client Perspectives
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {testimonials.map((t) => (
                    <div
                      key={t.id}
                      className="border border-white/10 bg-[#181A1D] p-6 space-y-4"
                    >
                      <p className="text-sm text-[#F8F6F0]/90 leading-relaxed italic">
                        "{t.quote}"
                      </p>
                      <div className="border-t border-white/10 pt-3 text-xs">
                        <p className="font-semibold text-[#C9A45C]">{t.clientName}</p>
                        <p className="text-[#A1A1AA]">
                          {[t.projectTitle, t.location].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. Contact, Map & Consultation Section */}
      <section className="py-20 lg:py-28 bg-[#0B0D0F] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
                  Start Your Project
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#F8F6F0] leading-tight text-balance mb-4">
                  Let's Discuss Your Construction in Lucknow
                </h2>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Visit our Hind Nagar office or submit your project brief for a site inspection and detailed quotation.
                </p>
              </div>

              <div className="border border-white/10 bg-[#181A1D] p-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-1">
                      Office Address
                    </p>
                    <p className="text-[#F8F6F0]">{business.officeAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-1">
                      Direct Mobile
                    </p>
                    <a
                      href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
                      className="font-mono-tabular text-[#C9A45C] hover:underline text-base"
                    >
                      {business.contactPhone}
                    </a>
                  </div>
                </div>
              </div>

              <OfficeMap />
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm source="homepage" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
