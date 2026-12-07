import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Phone, ZoomIn, ZoomOut } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { useSiteData } from '../context/SiteDataContext';
import { formatINR, sanitizePhoneForDial } from '../utils/formatters';

export const MaterialDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { materials, business } = useSiteData();
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const material = materials.find((m) => m.slug === slug) || materials[0];
  const images = material.imageUrls.length > 0 ? material.imageUrls : [''];

  return (
    <div className="pt-20 bg-[#0B0D0F] min-h-screen">
      <SeoHead
        title={`${material.name} (${material.brand})`}
        description={material.qualityInfo}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
        <Link
          to="/materials"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A45C] hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Materials & Price List</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Image Viewer with Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative border border-white/10 bg-[#181A1D] overflow-hidden">
              <div
                className={`aspect-[4/3] w-full overflow-hidden transition-transform duration-300 ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setZoomed((z) => !z)}
              >
                <SafeImage
                  src={images[selectedImgIdx]}
                  alt={`${material.name} view ${selectedImgIdx + 1}`}
                  isConceptImage={material.isConceptImage}
                  showConceptCaption
                  wrapperClassName="w-full h-full"
                />
              </div>
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="absolute top-3 right-3 p-2.5 bg-[#0B0D0F]/80 border border-white/20 text-[#F8F6F0] hover:text-[#C9A45C] cursor-pointer"
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
            </div>

            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => {
                      setSelectedImgIdx(i);
                      setZoomed(false);
                    }}
                    className={`w-24 h-18 border overflow-hidden cursor-pointer ${
                      selectedImgIdx === i ? 'border-[#C9A45C]' : 'border-white/15 opacity-70'
                    }`}
                  >
                    <SafeImage src={img} alt={`${material.name} thumb ${i + 1}`} wrapperClassName="w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Technical Details */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] mb-2">
                {material.category} · {material.brand}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl text-[#F8F6F0] mb-4">
                {material.name}
              </h1>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                {material.qualityInfo}
              </p>
            </div>

            <div className="border border-[#C9A45C]/30 bg-[#181A1D] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-1">
                  Approved Rate ({material.unit})
                </p>
                <p className="font-mono-tabular text-2xl font-semibold text-[#C9A45C]">
                  {material.priceInr !== null
                    ? formatINR(material.priceInr)
                    : material.priceDisplay}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-1">
                  Grade / Available Size
                </p>
                <p className="text-sm font-medium text-[#F8F6F0]">
                  {material.gradeOrSize}
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  Status: {material.lastUpdatedLabel}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-[#C9A45C] font-semibold mb-3">
                Verified Specifications
              </h2>
              <ul className="space-y-2.5">
                {material.specifications.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5 text-sm text-[#F8F6F0]/90">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-[#C9A45C] font-semibold mb-3">
                Construction Applications
              </h2>
              <ul className="space-y-2 text-sm text-[#A1A1AA]">
                {material.applications.map((app) => (
                  <li key={app} className="border-b border-white/10 pb-2">
                    {app}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={`/contact?service=${encodeURIComponent(`Material Enquiry: ${material.name}`)}`}
                className="px-6 py-3.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673]"
              >
                Request Project Quote with {material.brand}
              </Link>
              <a
                href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 text-xs font-semibold uppercase tracking-wider text-[#F8F6F0] hover:border-[#C9A45C]"
              >
                <Phone className="w-4 h-4 text-[#C9A45C]" />
                <span>Call {business.contactPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
