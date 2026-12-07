import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, Phone, FileText } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, sanitizePhoneForDial } from '../utils/formatters';

export const FloatingContactBar: React.FC = () => {
  const { business } = useSiteData();
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    business.whatsappEnabled,
    `Hello ${business.companyName}, I would like to discuss a construction or interior designing project.`
  );

  return (
    <>
      {/* Desktop Floating Action Buttons */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col gap-3">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            className="flex items-center gap-2.5 px-4 py-3 bg-[#181A1D] border border-emerald-500/40 text-[#F8F6F0] text-xs font-semibold shadow-xl hover:border-emerald-400 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp</span>
          </a>
        )}
        <a
          href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
          aria-label="Call Now"
          className="flex items-center gap-2.5 px-4 py-3 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold shadow-xl hover:bg-[#d8b673] transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span>Call Now</span>
        </a>
      </div>

      {/* Compact Mobile Action Bar (Strictly <= 48px to obey 15% sticky height cap) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-12 bg-[#0B0D0F]/95 backdrop-blur-md border-t border-[#C9A45C]/30 grid grid-cols-2">
        <a
          href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
          className="flex items-center justify-center gap-2 text-xs font-semibold text-[#F8F6F0] border-r border-white/10"
        >
          <Phone className="w-3.5 h-3.5 text-[#C9A45C]" />
          <span>Call Now</span>
        </a>
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-xs font-semibold text-[#C9A45C]"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 text-xs font-semibold text-[#C9A45C]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Get Quote</span>
          </Link>
        )}
      </div>
    </>
  );
};
