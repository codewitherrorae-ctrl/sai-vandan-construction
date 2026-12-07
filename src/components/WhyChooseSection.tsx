import React from 'react';
import {
  Award,
  Building,
  CheckCircle2,
  Clock,
  Compass,
  HardHat,
  Layers,
  Scale,
  Shield,
  Users,
} from 'lucide-react';

const PILLARS = [
  {
    icon: Award,
    title: '35 Years of Experience',
    detail: 'Three and a half decades of construction, architectural, and interior execution across Lucknow.',
  },
  {
    icon: HardHat,
    title: 'Experienced Structural Engineers',
    detail: 'Dedicated civil and structural engineering oversight from soil assessment through roof slab casting.',
  },
  {
    icon: Compass,
    title: 'Professional Architects',
    detail: 'Functional, climate-responsive architectural planning tailored for residential, commercial, and hostel plots.',
  },
  {
    icon: Shield,
    title: 'UltraTech Weather Plus Cement',
    detail: 'Approved weather-resistant cement specified for lasting structural and moisture protection.',
  },
  {
    icon: Layers,
    title: 'Tata & Jindal TMT Steel',
    detail: 'High-strength thermo-mechanically treated steel bars for dependable seismic and load performance.',
  },
  {
    icon: Building,
    title: 'Premium No. 1 Quality Bricks',
    detail: 'First-class kiln-fired red clay bricks inspected on site for compressive integrity and sharp edges.',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Workmanship',
    detail: 'Disciplined curing cycles, plumb checks, and supervised finishing across every trade.',
  },
  {
    icon: Scale,
    title: 'Legal Transparency',
    detail: 'Clear written construction agreements, milestone schedules, and upfront material specifications.',
  },
  {
    icon: Users,
    title: 'Professional Teamwork',
    detail: 'Coordinated architects, engineers, site supervisors, and skilled interior craftsmen.',
  },
  {
    icon: Clock,
    title: 'Timely Construction',
    detail: 'Structured milestone tracking including our 1,000 sq. ft. in 3 months benchmark under applicable terms.',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#181A1D] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C] mb-3">
            Why Choose Sai Vandan Construction
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F8F6F0] leading-tight text-balance mb-4">
            Engineering Integrity Backed by Approved Materials & Transparent Execution
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Every structure we deliver in Lucknow is anchored by genuine material standards, experienced professionals, and transparent customer-focused service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 border border-white/10">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#0B0D0F] p-6 flex flex-col justify-between hover:bg-[#121417] transition-colors"
              >
                <div>
                  <Icon className="w-5 h-5 text-[#C9A45C] mb-4" strokeWidth={1.6} />
                  <h3 className="text-base font-semibold text-[#F8F6F0] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
