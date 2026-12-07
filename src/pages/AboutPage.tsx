import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { useSiteData } from '../context/SiteDataContext';
import { GENERATED_IMAGES } from '../data/defaultContent';
import { sanitizePhoneForDial } from '../utils/formatters';

export const AboutPage: React.FC = () => {
  const { business } = useSiteData();

  const strengths = [
    '35 Years of Experience',
    'Experienced Structural Engineers',
    'Professional Architects',
    'Premium Construction Materials',
    'Quality Workmanship',
    'Legal Transparency',
    'Professional Teamwork',
    'Timely Project Completion',
  ];

  return (
    <div className="pt-20 bg-[#0B0D0F]">
      <SeoHead
        title="About Us & Vision"
        description="Sai Vandan Construction Private Limited brings 35 years of experience, experienced structural engineers, professional architects, and legal transparency in Lucknow."
      />

      {/* Editorial Hero */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C]">
                About {business.companyName}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#F8F6F0] leading-[1.08] text-balance">
                Building Trust Through Engineering & Legal Transparency
              </h1>
              <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                {business.companyName}, based in Lucknow, is committed to earning customers' trust through high-quality construction, timely project completion, and complete legal transparency.
              </p>
              <p className="text-base text-[#F8F6F0]/85 leading-relaxed">
                With {business.experienceYears} years of experience, our strength lies in our team of highly experienced structural engineers and architects, supported by excellent teamwork and professional expertise.
              </p>
            </div>

            <div className="lg:col-span-5">
              <SafeImage
                src={GENERATED_IMAGES.villa}
                alt="Architectural excellence by Sai Vandan Construction Private Limited"
                isConceptImage
                showConceptCaption
                wrapperClassName="relative aspect-[4/3] w-full border border-white/10 overflow-hidden"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Vision & Core Highlights */}
      <section className="py-16 lg:py-24 bg-[#181A1D] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C]">
                Our Vision
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8F6F0] leading-tight">
                Structural Strength Meets Modern Architecture
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                Our vision is to deliver exceptional construction and interior designing solutions that combine structural strength, modern architecture, functionality, durability, and customer satisfaction.
              </p>
              <div className="border border-[#C9A45C]/30 bg-[#0B0D0F] p-6 space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#C9A45C]">
                  Head Office
                </p>
                <p className="text-sm text-[#F8F6F0]">{business.officeAddress}</p>
                <p className="text-sm font-mono-tabular text-[#C9A45C]">
                  {business.contactPhone}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-5">
                Core Organizational Pillars
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {strengths.map((item, idx) => (
                  <div
                    key={item}
                    className="border border-white/10 bg-[#0B0D0F] p-5 flex items-center gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#C9A45C] shrink-0" />
                    <div>
                      <span className="font-mono-tabular text-[11px] text-[#A1A1AA] block">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-[#F8F6F0]">
                        {item}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 text-[#F8F6F0] text-xs font-semibold uppercase tracking-wider hover:border-[#C9A45C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C9A45C]" />
                  <span>Call {business.contactPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
    </div>
  );
};
