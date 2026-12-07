import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export const LegalPage: React.FC = () => {
  const { business, legalDocuments } = useSiteData();

  return (
    <div className="pt-20 bg-[#0B0D0F] min-h-screen">
      <SeoHead
        title="Legal Transparency, Terms & Privacy Policy"
        description="Legal transparency framework, company registration details, privacy policy, and terms of service for Sai Vandan Construction Private Limited."
      />

      <section className="py-14 lg:py-20 bg-[#181A1D] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
            Corporate Governance & Legal Transparency
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#F8F6F0] mb-4">
            Legal Transparency & Policies
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-3xl leading-relaxed">
            {business.companyName} is committed to transparent contracting, verifiable payment milestones, and clear material specifications. Draft contractual templates remain unpublished until reviewed and approved by the business.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          {/* Corporate Identity & Registration Card */}
          <div className="border border-[#C9A45C]/30 bg-[#181A1D] p-7">
            <h2 className="font-display text-2xl text-[#F8F6F0] mb-4">
              Registered Business Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Legal Entity Name
                </p>
                <p className="text-[#F8F6F0] font-medium mt-1">{business.companyName}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Registered Office Address
                </p>
                <p className="text-[#F8F6F0] mt-1">{business.officeAddress}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Corporate Identification Number (CIN)
                </p>
                <p className="font-mono-tabular text-[#C9A45C] mt-1">
                  {business.cin || 'Configurable via Admin Business Settings'}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  GSTIN
                </p>
                <p className="font-mono-tabular text-[#C9A45C] mt-1">
                  {business.gstin || 'Configurable via Admin Business Settings'}
                </p>
              </div>
            </div>
          </div>

          {/* Published Legal Documents */}
          {legalDocuments.map((docItem) => (
            <article
              key={docItem.id}
              id={docItem.slug}
              className="border border-white/10 bg-[#181A1D] p-7 space-y-3"
            >
              <p className="text-xs uppercase tracking-widest text-[#C9A45C]">
                {docItem.category}
              </p>
              <h2 className="font-display text-2xl text-[#F8F6F0]">
                {docItem.title}
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed whitespace-pre-line">
                {docItem.content}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
