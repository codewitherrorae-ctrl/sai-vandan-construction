import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/defaultContent';
import { SafeImage } from './SafeImage';

interface TimelineStage {
  step: string;
  title: string;
  phase: string;
  summary: string;
  deliverable: string;
  imageUrl: string;
}

const PROCESS_STAGES: TimelineStage[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    phase: 'Discovery & Brief',
    summary:
      'Discuss your plot dimensions, functional lifestyle or commercial goals, preferred construction package, and preliminary budget parameters with our senior team.',
    deliverable: 'Requirement brief & preliminary scope outline',
    imageUrl: GENERATED_IMAGES.villa,
  },
  {
    step: '02',
    title: 'Site Inspection',
    phase: 'Field Verification',
    summary:
      'On-site inspection of plot boundaries, road access, drainage levels, surrounding structures, and site readiness in Lucknow.',
    deliverable: 'Site assessment & soil testing coordination',
    imageUrl: GENERATED_IMAGES.structural,
  },
  {
    step: '03',
    title: 'Architectural Planning',
    phase: 'Design & Spatial Flow',
    summary:
      'Our architects prepare practical, daylight-optimised floor plans, elevation concepts, and spatial zoning aligned with your requirements.',
    deliverable: 'Approved floor plans & exterior elevation concept',
    imageUrl: GENERATED_IMAGES.commercial,
  },
  {
    step: '04',
    title: 'Structural Engineering',
    phase: 'Safety & Load Design',
    summary:
      'Experienced structural engineers detail column grids, footing depths, beam sizing, and bar-bending schedules for seismic and structural resilience.',
    deliverable: 'Stamped structural GFC (Good for Construction) drawings',
    imageUrl: GENERATED_IMAGES.structural,
  },
  {
    step: '05',
    title: 'Budget and Legal Documentation',
    phase: 'Transparent Contracting',
    summary:
      'Complete legal transparency with clear material brands, per-sq.-ft. or turnkey contract terms, and verifiable milestone payment schedules.',
    deliverable: 'Signed construction agreement & milestone calendar',
    imageUrl: GENERATED_IMAGES.materials,
  },
  {
    step: '06',
    title: 'Foundation Work',
    phase: 'Substructure Execution',
    summary:
      'Excavation, PCC bed, isolated/combined RCC footings, plinth beams, and anti-termite protection using UltraTech Weather Plus Cement and TMT steel.',
    deliverable: 'Certified plinth-level structural base',
    imageUrl: GENERATED_IMAGES.structural,
  },
  {
    step: '07',
    title: 'Structural Construction',
    phase: 'Superstructure & Masonry',
    summary:
      'RCC columns, beams, roof slabs, and Premium No. 1 Quality Red Brick masonry constructed under continuous engineering supervision and curing cycles.',
    deliverable: 'Completed RCC shell, brickwork & plastering',
    imageUrl: GENERATED_IMAGES.commercial,
  },
  {
    step: '08',
    title: 'Electrical and Plumbing Work',
    phase: 'MEP Rough-In',
    summary:
      'Concealed fire-retardant electrical conduits, distribution boards, CPVC/UPVC plumbing lines, and wet-area waterproofing tests.',
    deliverable: 'Pressure-tested MEP lines & concealed conduiting',
    imageUrl: GENERATED_IMAGES.kitchen,
  },
  {
    step: '09',
    title: 'Interior and Finishing',
    phase: 'Craftsmanship & Surfaces',
    summary:
      'Flooring, bathroom fittings, doors & windows, putty & painting, plus optional modular kitchen and designer false ceiling execution.',
    deliverable: 'Completed architectural finishes & lighting',
    imageUrl: GENERATED_IMAGES.interior,
  },
  {
    step: '10',
    title: 'Final Inspection and Handover',
    phase: 'Quality Sign-Off',
    summary:
      'Joint walkthrough verifying plumb, levels, plumbing, electrical load testing, and clean handover of keys and project documentation.',
    deliverable: 'Formal handover & key delivery',
    imageUrl: GENERATED_IMAGES.villa,
  },
];

export const ProcessTimeline: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STAGES[activeIdx];

  return (
    <section className="py-20 lg:py-28 bg-[#0B0D0F] border-t border-white/10 architectural-grid">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
              Construction Process & Timeline
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F8F6F0] leading-tight text-balance">
              Ten Disciplined Stages from Blueprint to Handover
            </h2>
          </div>

          <div className="border border-[#C9A45C]/35 bg-[#181A1D] px-5 py-4 max-w-md">
            <div className="flex items-center gap-2.5 text-[#C9A45C] text-sm font-semibold mb-1">
              <Clock className="w-4 h-4 shrink-0" />
              <span>1,000 Sq. Ft. in 3 Months Benchmark</span>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              Committed to timely completion for 1,000 sq. ft. projects within three months, subject to project scope, site conditions, statutory permissions, and contractual terms.
            </p>
          </div>
        </div>

        {/* Interactive Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Stage Selector List */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left px-4 py-3 border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-[#181A1D] border-[#C9A45C] text-[#F8F6F0]'
                      : 'bg-[#0B0D0F]/70 border-white/10 text-[#A1A1AA] hover:border-white/25 hover:text-[#F8F6F0]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono-tabular text-xs shrink-0 ${
                        isActive ? 'text-[#C9A45C]' : 'text-[#A1A1AA]/70'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="text-sm font-medium truncate">
                      {stage.title}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#A1A1AA] hidden sm:inline shrink-0">
                    {stage.phase}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Stage Spotlight */}
          <div className="lg:col-span-7 border border-white/10 bg-[#181A1D] flex flex-col justify-between overflow-hidden">
            <SafeImage
              src={current.imageUrl}
              alt={current.title}
              isConceptImage
              showConceptCaption
              wrapperClassName="relative h-64 sm:h-80 lg:h-[340px] w-full overflow-hidden"
            />
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-[#C9A45C] uppercase tracking-[0.18em] mb-2">
                  <span className="font-mono-tabular">Stage {current.step}</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.phase}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F8F6F0] mb-3">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-6">
                  {current.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Stage Output
                  </p>
                  <p className="text-sm text-[#F8F6F0] font-medium">
                    {current.deliverable}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Discuss Your Timeline</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
