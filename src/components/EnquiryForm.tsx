import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl } from '../utils/formatters';

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(120),
  mobileNumber: z
    .string()
    .trim()
    .min(10, 'Please enter a valid 10-digit mobile number')
    .max(20),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .or(z.literal(''))
    .optional(),
  projectLocation: z
    .string()
    .trim()
    .min(2, 'Please enter the project location')
    .max(200),
  requiredService: z.string().trim().min(2, 'Please select a service'),
  plotArea: z.string().trim().max(80).optional(),
  estimatedBudget: z.string().trim().max(100).optional(),
  preferredTimeline: z.string().trim().max(100).optional(),
  requirements: z.string().trim().max(2000).optional(),
  consentToContact: z.literal(true, {
    message: 'Please confirm consent to be contacted',
  }),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  defaultService?: string;
  defaultRequirements?: string;
  source?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultService = 'Residential Construction',
  defaultRequirements = '',
  source = 'contact-page',
}) => {
  const { business, services, submitEnquiry } = useSiteData();
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<EnquiryFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      mobileNumber: '',
      email: '',
      projectLocation: 'Lucknow, Uttar Pradesh',
      requiredService: defaultService,
      plotArea: '',
      estimatedBudget: '',
      preferredTimeline: '',
      requirements: defaultRequirements,
      consentToContact: true,
    },
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setSubmitError(null);
    try {
      const id = await submitEnquiry({
        fullName: values.fullName,
        mobileNumber: values.mobileNumber,
        email: values.email || '',
        projectLocation: values.projectLocation,
        requiredService: values.requiredService,
        plotArea: values.plotArea || '',
        estimatedBudget: values.estimatedBudget || '',
        preferredTimeline: values.preferredTimeline || '',
        requirements: values.requirements || '',
        consentToContact: true,
        source,
      });
      setSubmittedSummary(values);
      setSubmittedId(id);
      reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit enquiry right now. Please call us directly.'
      );
    }
  };

  if (submittedId && submittedSummary) {
    const waMessage = `Hello ${business.companyName}, I submitted an enquiry (Ref: ${submittedId}). Name: ${submittedSummary.fullName}, Mobile: ${submittedSummary.mobileNumber}, Service: ${submittedSummary.requiredService}, Location: ${submittedSummary.projectLocation}, Plot Area: ${submittedSummary.plotArea || 'TBD'}.`;
    const waUrl = buildWhatsAppUrl(
      business.whatsappNumber,
      business.whatsappEnabled,
      waMessage
    );

    return (
      <div className="border border-[#C9A45C]/40 bg-[#181A1D] p-8 space-y-4">
        <div className="flex items-center gap-3 text-[#C9A45C]">
          <CheckCircle2 className="w-6 h-6 shrink-0" />
          <h3 className="font-display text-2xl text-[#F8F6F0]">
            Enquiry Submitted Successfully
          </h3>
        </div>
        <p className="text-sm text-[#A1A1AA] leading-relaxed">
          Thank you, <span className="text-[#F8F6F0] font-medium">{submittedSummary.fullName}</span>. Your construction enquiry has been recorded securely (Reference:{' '}
          <span className="font-mono-tabular text-[#C9A45C]">{submittedId}</span>). Our engineering and consultation team in Lucknow will reach out on{' '}
          <span className="font-mono-tabular text-[#F8F6F0]">{submittedSummary.mobileNumber}</span>.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white text-xs font-semibold uppercase tracking-wider hover:bg-emerald-500 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Details on WhatsApp</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSubmittedId(null);
              setSubmittedSummary(null);
            }}
            className="px-5 py-2.5 border border-white/20 text-xs font-semibold uppercase tracking-wider text-[#F8F6F0] hover:border-[#C9A45C] transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-white/10 bg-[#181A1D] p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
            Full Name *
          </label>
          <input
            type="text"
            {...register('fullName')}
            placeholder="e.g., Rajesh Verma"
            className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#C9A45C]"
          />
          {errors.fullName && (
            <p className="text-xs text-rose-400 mt-1.5">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
            Mobile Number *
          </label>
          <input
            type="tel"
            {...register('mobileNumber')}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#C9A45C] font-mono-tabular"
          />
          {errors.mobileNumber && (
            <p className="text-xs text-rose-400 mt-1.5">{errors.mobileNumber.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
            Email Address
          </label>
          <input
            type="email"
            {...register('email')}
            placeholder="you@example.com"
            className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#C9A45C]"
          />
          {errors.email && (
            <p className="text-xs text-rose-400 mt-1.5">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
            Project Location *
          </label>
          <input
            type="text"
            {...register('projectLocation')}
            placeholder="Area / Locality in Lucknow"
            className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#C9A45C]"
          />
          {errors.projectLocation && (
            <p className="text-xs text-rose-400 mt-1.5">{errors.projectLocation.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
            Required Service *
          </label>
          <select
            {...register('requiredService')}
            className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#C9A45C]"
          >
            {services.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="Material Enquiry">Material Specification / Rate Enquiry</option>
            <option value="Turnkey Construction Package">Turnkey Construction Package</option>
          </select>
          {errors.requiredService && (
            <p className="text-xs text-rose-400 mt-1.5">{errors.requiredService.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
            Plot Area (Sq. Ft.)
          </label>
          <input
            type="text"
            {...register('plotArea')}
            placeholder="e.g., 1,200 sq. ft."
            className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#C9A45C]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
            Estimated Budget
          </label>
          <input
            type="text"
            {...register('estimatedBudget')}
            placeholder="e.g., ₹25 Lakhs – ₹40 Lakhs"
            className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#C9A45C]"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
            Preferred Construction Timeline
          </label>
          <input
            type="text"
            {...register('preferredTimeline')}
            placeholder="e.g., Immediate / Within 3 Months"
            className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#C9A45C]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
          Project Requirements
        </label>
        <textarea
          rows={4}
          {...register('requirements')}
          placeholder="Share floor requirements, residential/commercial scope, interior needs, or questions..."
          className="w-full px-4 py-3 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#C9A45C]"
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-xs text-[#A1A1AA] cursor-pointer">
          <input
            type="checkbox"
            {...register('consentToContact')}
            className="mt-0.5 accent-[#C9A45C]"
          />
          <span>
            I consent to be contacted by {business.companyName} regarding my construction or interior enquiry.
          </span>
        </label>
        {errors.consentToContact && (
          <p className="text-xs text-rose-400 mt-1.5">{errors.consentToContact.message}</p>
        )}
      </div>

      {submitError && (
        <div className="p-3.5 border border-rose-500/40 bg-rose-950/30 text-xs text-rose-200">
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider hover:bg-[#d8b673] disabled:opacity-60 transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>{isSubmitting ? 'Submitting...' : 'Submit Construction Enquiry'}</span>
      </button>
    </form>
  );
};
