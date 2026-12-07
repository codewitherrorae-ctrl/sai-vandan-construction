import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EnquiryForm } from '../components/EnquiryForm';
import { OfficeMap } from '../components/OfficeMap';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, sanitizePhoneForDial } from '../utils/formatters';

export const ContactPage: React.FC = () => {
  const { business } = useSiteData();
  const [searchParams] = useSearchParams();

  const preselectedService = searchParams.get('service') || 'Residential Construction';
  const preselectedPackage = searchParams.get('package');
  const defaultReqs = preselectedPackage
    ? `Interested in ${preselectedPackage}. Please share site assessment availability and quotation details.`
    : '';

  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    business.whatsappEnabled,
    `Hello ${business.companyName}, I would like to book a consultation regarding ${preselectedPackage || preselectedService}.`
  );

  return (
    <div className="pt-20 bg-[#0B0D0F] min-h-screen">
      <SeoHead
        title="Contact Us & Free Consultation"
        description="Contact Sai Vandan Construction Private Limited at +91 7905543634 or visit 2nd Floor, Nanak Arcade, Hind Nagar, Lucknow."
      />

      <section className="py-14 lg:py-20 bg-[#181A1D] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
            Consultation & Quotations
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#F8F6F0] mb-4">
            Contact {business.companyName}
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
            Schedule an in-person consultation at our Hind Nagar, Lucknow office or submit your construction requirements for a detailed engineering review.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Office Details & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/10 bg-[#181A1D] p-7 space-y-5">
              <h2 className="font-display text-2xl text-[#F8F6F0]">
                Direct Contact Channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-1">
                      Mobile Number
                    </p>
                    <a
                      href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
                      className="font-mono-tabular text-lg text-[#C9A45C] hover:underline"
                    >
                      {business.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-1">
                      Office Address
                    </p>
                    <p className="text-[#F8F6F0] leading-relaxed">
                      {business.officeAddress}
                    </p>
                  </div>
                </div>

                {business.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-1">
                        Email
                      </p>
                      <a
                        href={`mailto:${business.email}`}
                        className="text-[#F8F6F0] hover:text-[#C9A45C]"
                      >
                        {business.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 border border-emerald-500/40 text-[#F8F6F0] text-xs font-semibold uppercase tracking-wider hover:border-emerald-400"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>

            <OfficeMap />
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] mb-2">
                Free Consultation & Quotation Form
              </p>
              <h2 className="font-display text-3xl text-[#F8F6F0]">
                Tell Us About Your Project
              </h2>
            </div>
            <EnquiryForm
              defaultService={preselectedService}
              defaultRequirements={defaultReqs}
              source="contact-page"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
