import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { useSiteData } from '../context/SiteDataContext';
import { formatINR, sanitizePhoneForDial } from '../utils/formatters';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { services, packages, projects, business } = useSiteData();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service =
    services.find((s) => s.slug === slug) || services[0];

  const relatedPackages = packages.filter((pkg) => {
    if (service.slug.includes('residential')) return pkg.category === 'Turnkey Residential';
    if (service.slug.includes('commercial')) return pkg.category === 'Commercial';
    if (service.slug.includes('hostel')) return pkg.category === 'Hostel';
    return pkg.category === 'Interior Designing' || pkg.category === 'Modular Kitchen' || pkg.category === 'False Ceiling' || pkg.category === 'Turnkey Residential';
  });

  const relatedProjects = projects.filter((proj) => {
    if (service.slug.includes('residential')) return proj.category === 'Residential Projects';
    if (service.slug.includes('commercial')) return proj.category === 'Commercial Projects';
    if (service.slug.includes('hostel')) return proj.category === 'Hostel Projects';
    if (service.slug.includes('kitchen')) return proj.category === 'Modular Kitchens' || proj.category === 'Interior Designing';
    if (service.slug.includes('ceiling')) return proj.category === 'False Ceiling' || proj.category === 'Interior Designing';
    return proj.category === 'Interior Designing';
  });

  return (
    <div className="pt-20 bg-[#0B0D0F]">
      <SeoHead
        title={`${service.title} in Lucknow`}
        description={service.shortDescription}
      />

      {/* Cinematic Service Hero */}
      <section className="relative min-h-[460px] flex items-end border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.heroImageUrl}
            alt={service.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0F] via-[#0B0D0F]/75 to-[#0B0D0F]/40" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-14">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#C9A45C] uppercase tracking-[0.2em] mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Our Services</span>
            <span aria-hidden="true">/</span>
            <span>{service.title}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#F8F6F0] max-w-3xl text-balance mb-4">
            {service.title}
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/85 max-w-2xl mb-6">
            {service.shortDescription}
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              to={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F8F6F0]/35 bg-[#0B0D0F]/60 text-[#F8F6F0] text-xs font-semibold uppercase tracking-wider hover:border-[#C9A45C] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C9A45C]" />
              <span>Call Now ({business.contactPhone})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Service Switcher Strip */}
      <div className="border-b border-white/10 bg-[#181A1D]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3 flex items-center gap-2 overflow-x-auto">
          {services.map((s) => (
            <Link
              key={s.id}
              to={`/services/${s.slug}`}
              className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                s.slug === service.slug
                  ? 'bg-[#C9A45C] text-[#0B0D0F] font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F8F6F0]'
              }`}
            >
              {s.title}
            </Link>
          ))}
        </div>
      </div>

      {/* Detailed Description, Offerings & Benefits */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
                Service Overview
              </p>
              <h2 className="font-display text-3xl text-[#F8F6F0] mb-4">
                Engineering & Design Scope
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                {service.detailedDescription}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C9A45C] mb-4">
                Approved Offerings
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.offerings.map((item) => (
                  <div
                    key={item}
                    className="border border-white/10 bg-[#181A1D] px-4 py-3.5 flex items-center gap-3 text-sm text-[#F8F6F0]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C9A45C] mb-4">
                Key Service Benefits
              </h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="border-b border-white/10 pb-3 text-sm text-[#A1A1AA] flex items-start gap-3"
                  >
                    <span className="text-[#C9A45C] font-mono-tabular">→</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sidebar: Pricing, Packages & Concept Visual */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#C9A45C]/35 bg-[#181A1D] p-6 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A45C]">
                Approved Pricing Guidance
              </p>
              <p className="text-sm text-[#F8F6F0] font-medium leading-relaxed">
                {service.pricingLabel}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="flex-1 text-center py-2.5 px-4 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider"
                >
                  Request Custom Quote
                </Link>
                <Link
                  to="/packages"
                  className="flex-1 text-center py-2.5 px-4 border border-white/20 text-xs font-semibold uppercase tracking-wider text-[#F8F6F0] hover:border-[#C9A45C]"
                >
                  View Packages
                </Link>
              </div>
            </div>

            <div className="border border-white/10 bg-[#181A1D] p-6 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#C9A45C]">
                Applicable Packages
              </h3>
              <div className="space-y-3">
                {relatedPackages.slice(0, 3).map((pkg) => (
                  <div key={pkg.id} className="border border-white/10 bg-[#0B0D0F] p-4">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-semibold text-sm text-[#F8F6F0]">
                        {pkg.name}
                      </span>
                      <span className="font-mono-tabular text-xs text-[#C9A45C]">
                        {pkg.pricePerSqFtInr !== null
                          ? `${formatINR(pkg.pricePerSqFtInr)}/sq.ft`
                          : pkg.priceDisplay}
                      </span>
                    </div>
                    <p className="text-xs text-[#A1A1AA]">{pkg.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <SafeImage
              src={service.heroImageUrl}
              alt={`${service.title} architectural visual`}
              isConceptImage={service.isConceptImage}
              showConceptCaption
              wrapperClassName="relative aspect-[16/10] w-full border border-white/10 overflow-hidden"
            />
          </div>
        </div>
      </section>

      {/* FAQs & Related Projects */}
      <section className="py-16 bg-[#181A1D] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] mb-3">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#F8F6F0] mb-6">
              {service.title} Clarifications
            </h2>
            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="border border-white/10 bg-[#0B0D0F]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#F8F6F0]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C9A45C] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-[#A1A1AA] leading-relaxed border-t border-white/5 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] mb-3">
              Portfolio References
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#F8F6F0] mb-6">
              Related Work & Architectural Concepts
            </h2>
            <div className="space-y-4">
              {relatedProjects.length > 0 ? (
                relatedProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    to="/projects"
                    className="block border border-white/10 bg-[#0B0D0F] p-5 hover:border-[#C9A45C]/50 transition-colors"
                  >
                    <p className="text-xs text-[#C9A45C] mb-1">
                      {proj.category} · {proj.completionStatus}
                    </p>
                    <h3 className="font-display text-xl text-[#F8F6F0] mb-1.5">
                      {proj.name}
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">{proj.description}</p>
                  </Link>
                ))
              ) : (
                <div className="border border-white/10 bg-[#0B0D0F] p-6 text-sm text-[#A1A1AA]">
                  Project photographs for {service.title} can be published via the Admin Dashboard.{' '}
                  <Link to="/projects" className="text-[#C9A45C] underline">
                    View Portfolio
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
