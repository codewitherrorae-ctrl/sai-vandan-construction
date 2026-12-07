import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Keyboard, A11y } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-fade';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  Phone,
  Play,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, sanitizePhoneForDial } from '../utils/formatters';

export const HeroSlider: React.FC = () => {
  const { slides, business } = useSiteData();
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const orderedSlides = [...slides].sort((a, b) => a.order - b.order);
  const currentSlide = orderedSlides[activeIndex] || orderedSlides[0];

  const togglePlay = () => {
    const sw = swiperRef.current;
    if (!sw) return;
    if (isPlaying) {
      sw.autoplay.stop();
      setIsPlaying(false);
    } else {
      sw.autoplay.start();
      setIsPlaying(true);
    }
  };

  const whatsappSlide8Url = buildWhatsAppUrl(
    business.whatsappNumber,
    business.whatsappEnabled,
    `Hello ${business.companyName}, I would like to book a consultation for my construction project in Lucknow.`
  );

  return (
    <section
      aria-label="Featured Architectural Highlights"
      className="relative w-full h-[92vh] min-h-[640px] max-h-[960px] bg-[#0B0D0F] overflow-hidden"
    >
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard, A11y]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        loop={orderedSlides.length > 1}
        autoplay={{
          delay: 7000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        keyboard={{ enabled: true }}
        onSwiper={(sw) => {
          swiperRef.current = sw;
        }}
        onSlideChange={(sw) => setActiveIndex(sw.realIndex)}
        className="w-full h-full"
      >
        {orderedSlides.map((slide, idx) => {
          const isSlide3 = slide.id === 'slide-03' || idx === 2;
          const isSlide8 = slide.id === 'slide-08' || idx === 7;

          return (
            <SwiperSlide key={slide.id} className="relative w-full h-full">
              {/* Background Image with Subtle Ken Burns Zoom */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={slide.imageUrl}
                  alt={slide.headline}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-[7500ms] ease-out ${
                    activeIndex === idx ? 'scale-105' : 'scale-100'
                  }`}
                />
                {/* Measured contrast scrim */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D0F]/92 via-[#0B0D0F]/65 to-[#0B0D0F]/35" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0F] via-transparent to-[#0B0D0F]/50" />
              </div>

              {/* Slide Content */}
              <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex flex-col justify-center pt-16 pb-24">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 mb-4 text-xs tracking-[0.22em] uppercase text-[#C9A45C] font-medium">
                    <span className="font-mono-tabular">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="w-8 h-[1px] bg-[#C9A45C]/60" />
                    <span>{slide.eyebrow || business.companyName}</span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] leading-[1.08] tracking-tight text-[#F8F6F0] text-balance mb-5">
                    {slide.headline}
                  </h1>

                  <p className="text-base sm:text-lg text-[#F8F6F0]/85 leading-relaxed max-w-2xl mb-6">
                    {slide.description}
                  </p>

                  {/* Slide 3 Materials Spec Highlight */}
                  {isSlide3 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7 max-w-2xl">
                      {[
                        'UltraTech Weather Plus Cement',
                        'Tata TMT Steel Bars',
                        'Jindal TMT Steel Bars',
                        'Premium No. 1 Red Bricks',
                      ].map((mat) => (
                        <div
                          key={mat}
                          className="bg-[#181A1D]/85 backdrop-blur-sm border border-[#C9A45C]/25 px-3 py-2.5 text-xs text-[#F8F6F0]/90"
                        >
                          {mat}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Slide 8 Direct Contact Strip */}
                  {isSlide8 && (
                    <div className="bg-[#181A1D]/85 backdrop-blur-sm border border-[#C9A45C]/30 p-4 mb-7 max-w-xl space-y-1 text-sm text-[#F8F6F0]/90">
                      <p className="font-semibold text-[#C9A45C]">{business.companyName}</p>
                      <p>Mobile: {business.contactPhone}</p>
                      <p className="text-[#A1A1AA]">{business.officeAddress}</p>
                    </div>
                  )}

                  {/* Optional Highlight / Price Note */}
                  {(slide.highlightNote || slide.priceLabel) && !isSlide3 && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#C9A45C] mb-7">
                      {slide.highlightNote && <span>{slide.highlightNote}</span>}
                      {slide.highlightNote && slide.priceLabel && (
                        <span aria-hidden="true">·</span>
                      )}
                      {slide.priceLabel && (
                        <span className="font-mono-tabular">{slide.priceLabel}</span>
                      )}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3.5">
                    {slide.primaryCtaLabel && (
                      <Link
                        to={slide.primaryCtaPath || '/contact'}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C9A45C] text-[#0B0D0F] text-sm font-semibold tracking-wide hover:bg-[#d8b673] transition-colors whitespace-nowrap"
                      >
                        <span>{slide.primaryCtaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}

                    {slide.secondaryCtaLabel && slide.secondaryCtaPath && (
                      slide.secondaryCtaPath.startsWith('tel:') ? (
                        <a
                          href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
                          className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F8F6F0]/35 bg-[#0B0D0F]/50 text-[#F8F6F0] text-sm font-medium hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors whitespace-nowrap"
                        >
                          <Phone className="w-4 h-4 text-[#C9A45C]" />
                          <span>{slide.secondaryCtaLabel}</span>
                        </a>
                      ) : (
                        <Link
                          to={slide.secondaryCtaPath}
                          className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F8F6F0]/35 bg-[#0B0D0F]/50 text-[#F8F6F0] text-sm font-medium hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors whitespace-nowrap"
                        >
                          <span>{slide.secondaryCtaLabel}</span>
                        </Link>
                      )
                    )}

                    {isSlide8 && whatsappSlide8Url && (
                      <a
                        href={whatsappSlide8Url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 border border-emerald-500/50 bg-[#181A1D]/80 text-[#F8F6F0] text-sm font-medium hover:border-emerald-400 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-emerald-400" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {slide.isConceptImage && (
                <div className="hidden md:block absolute bottom-20 right-10 z-10 text-[11px] text-[#A1A1AA]/80 tracking-wide">
                  Architectural Concept Visualization
                </div>
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Bottom Slider Navigation & Progress Rail */}
      <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-[#0B0D0F]/75 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Slide Numbering & Active Title */}
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-mono-tabular text-sm text-[#C9A45C] shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(orderedSlides.length).padStart(2, '0')}
            </span>
            <span className="hidden md:inline-block text-xs text-[#A1A1AA] truncate">
              {currentSlide?.headline}
            </span>
          </div>

          {/* Progress Bars */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {orderedSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}: ${s.headline}`}
                onClick={() => swiperRef.current?.slideToLoop(idx)}
                className="py-2 px-0.5 cursor-pointer group"
              >
                <span
                  className={`block h-1 transition-all duration-300 ${
                    activeIndex === idx
                      ? 'w-7 sm:w-10 bg-[#C9A45C]'
                      : 'w-2.5 sm:w-4 bg-white/25 group-hover:bg-white/50'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Play/Pause & Prev/Next Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause carousel' : 'Play carousel'}
              className="p-2 text-[#F8F6F0]/80 hover:text-[#C9A45C] border border-white/15 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous slide"
              className="p-2 text-[#F8F6F0]/80 hover:text-[#C9A45C] border border-white/15 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next slide"
              className="p-2 text-[#F8F6F0]/80 hover:text-[#C9A45C] border border-white/15 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
