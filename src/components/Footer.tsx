import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { sanitizePhoneForDial } from '../utils/formatters';

export const Footer: React.FC = () => {
  const { business, services } = useSiteData();
  const year = new Date().getFullYear();

  const socialEntries = Object.entries(business.socialLinks || {}).filter(
    ([, url]) => Boolean(url && url.trim())
  );

  return (
    <footer className="bg-[#0B0D0F] border-t border-[#C9A45C]/25 text-[#F8F6F0]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Company Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <img
                src={business.logoUrl}
                alt={business.companyName}
                referrerPolicy="no-referrer"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="font-display text-xl text-[#F8F6F0]">
              {business.companyName}
            </p>
            <p className="text-sm text-[#C9A45C] tracking-wide">
              {business.tagline}
            </p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              {business.experienceYears} years of structural engineering, architectural planning, turnkey residential and commercial construction, and luxury interior design in Lucknow.
            </p>
            {(business.cin || business.gstin) && (
              <div className="pt-1 space-y-1 text-xs text-[#A1A1AA] font-mono-tabular">
                {business.cin && <p>CIN: {business.cin}</p>}
                {business.gstin && <p>GSTIN: {business.gstin}</p>}
              </div>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              <li><Link to="/" className="hover:text-[#F8F6F0] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#F8F6F0] transition-colors">About Us</Link></li>
              <li><Link to="/materials" className="hover:text-[#F8F6F0] transition-colors">Our Materials</Link></li>
              <li><Link to="/packages" className="hover:text-[#F8F6F0] transition-colors">Packages & Pricing</Link></li>
              <li><Link to="/projects" className="hover:text-[#F8F6F0] transition-colors">Project Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-[#F8F6F0] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Construction Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] font-semibold">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              {services.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="hover:text-[#F8F6F0] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] font-semibold">
              Lucknow Office
            </h3>
            <div className="space-y-3 text-sm text-[#A1A1AA]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                <span className="leading-relaxed">{business.officeAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <a
                  href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
                  className="text-[#F8F6F0] hover:text-[#C9A45C] transition-colors font-mono-tabular"
                >
                  {business.contactPhone}
                </a>
              </div>
              {business.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C9A45C] shrink-0" />
                  <a
                    href={`mailto:${business.email}`}
                    className="hover:text-[#F8F6F0] transition-colors"
                  >
                    {business.email}
                  </a>
                </div>
              )}
            </div>

            {socialEntries.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-4 text-xs uppercase tracking-wider text-[#C9A45C]">
                {socialEntries.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>
            © {year} {business.companyName} — {business.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/legal" className="hover:text-[#F8F6F0] transition-colors">
              Legal Transparency
            </Link>
            <Link to="/legal#privacy-policy" className="hover:text-[#F8F6F0] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal#terms-of-service" className="hover:text-[#F8F6F0] transition-colors">
              Terms & Conditions
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-[#A1A1AA]/80 hover:text-[#C9A45C] transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
