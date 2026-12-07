import React, { useState } from 'react';
import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { Plus, Save, Trash2, UserPlus } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { AdminImageField } from '../../components/AdminImageField';
import type {
  Administrator,
  BusinessSettings,
  CustomerEnquiry,
  LegalDocument,
  OfferItem,
  QuotationRequest,
  SeoSettings,
  TestimonialItem,
} from '../../types/domain';
import { formatINR, isValidSafeId } from '../../utils/formatters';

interface AdminOperationsPanelsProps {
  activeTab: string;
  enquiries: CustomerEnquiry[];
  quotations: QuotationRequest[];
  offers: OfferItem[];
  testimonials: TestimonialItem[];
  business: BusinessSettings;
  seo: SeoSettings;
  legalDocs: LegalDocument[];
  administrators: Administrator[];
  onSaved: () => Promise<void>;
  notify: (msg: string) => void;
}

export const AdminOperationsPanels: React.FC<AdminOperationsPanelsProps> = ({
  activeTab,
  enquiries,
  quotations,
  offers,
  testimonials,
  business,
  seo,
  legalDocs,
  administrators,
  onSaved,
  notify,
}) => {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [enqFilter, setEnqFilter] = useState<string>('All');
  const [quoteFilter, setQuoteFilter] = useState<string>('All');

  const upsertOrUpdate = async (
    col: string,
    id: string,
    data: Record<string, unknown>,
    forceCreate = false
  ) => {
    setBusyId(id);
    try {
      const ref = doc(db, col, id);
      if (forceCreate) {
        await setDoc(ref, {
          ...data,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, {
            ...data,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(ref, {
            ...data,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }
      await onSaved();
      notify('Saved changes to Firestore.');
    } catch (error) {
      handleFirestoreError(
        error,
        forceCreate ? OperationType.CREATE : OperationType.UPDATE,
        `${col}/${id}`
      );
    } finally {
      setBusyId(null);
    }
  };

  const removeDocument = async (col: string, id: string) => {
    setBusyId(id);
    try {
      await deleteDoc(doc(db, col, id));
      await onSaved();
      notify('Deleted record from Firestore.');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${col}/${id}`);
    } finally {
      setBusyId(null);
    }
  };

  // ---------------- ENQUIRIES ----------------
  if (activeTab === 'enquiries') {
    const filtered =
      enqFilter === 'All'
        ? enquiries
        : enquiries.filter((e) => e.status === enqFilter);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl text-[#F8F6F0]">
            Customer Enquiries ({enquiries.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {['All', 'new', 'contacted', 'quoted', 'archived'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setEnqFilter(s)}
                className={`px-3 py-1.5 text-xs uppercase tracking-wider border cursor-pointer ${
                  enqFilter === s
                    ? 'bg-[#C9A45C] text-[#0B0D0F] border-[#C9A45C] font-semibold'
                    : 'bg-[#181A1D] text-[#A1A1AA] border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="border border-white/10 bg-[#181A1D] p-8 text-sm text-[#A1A1AA]">
            No customer enquiries match this filter yet.
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((enq) => (
              <EnquiryCard
                key={enq.id}
                enquiry={enq}
                busy={busyId === enq.id}
                onUpdate={(patch) => void upsertOrUpdate('enquiries', enq.id, patch)}
                onDelete={() => void removeDocument('enquiries', enq.id)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // ---------------- QUOTATIONS ----------------
  if (activeTab === 'quotations') {
    const filtered =
      quoteFilter === 'All'
        ? quotations
        : quotations.filter((q) => q.status === quoteFilter);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl text-[#F8F6F0]">
            Custom Quotation Requests ({quotations.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {['All', 'new', 'reviewed', 'sent', 'archived'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuoteFilter(s)}
                className={`px-3 py-1.5 text-xs uppercase tracking-wider border cursor-pointer ${
                  quoteFilter === s
                    ? 'bg-[#C9A45C] text-[#0B0D0F] border-[#C9A45C] font-semibold'
                    : 'bg-[#181A1D] text-[#A1A1AA] border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="border border-white/10 bg-[#181A1D] p-8 text-sm text-[#A1A1AA]">
            No quotation requests match this filter yet.
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((qt) => (
              <QuotationCard
                key={qt.id}
                quotation={qt}
                busy={busyId === qt.id}
                onUpdate={(patch) => void upsertOrUpdate('quotations', qt.id, patch)}
                onDelete={() => void removeDocument('quotations', qt.id)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // ---------------- OFFERS ----------------
  if (activeTab === 'offers') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#F8F6F0]">Offers & Announcements</h2>
          <button
            type="button"
            onClick={() =>
              void upsertOrUpdate(
                'offers',
                isValidSafeId('offer'),
                {
                  title: 'New Verified Offer or Consultation Notice',
                  description: 'Edit genuine offer details from the admin portal.',
                  validUntil: 'Subject to availability',
                  ctaLabel: 'Book Consultation',
                  ctaPath: '/contact',
                  published: false,
                  order: offers.length + 1,
                },
                true
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Offer</span>
          </button>
        </div>
        <div className="space-y-4">
          {offers.map((offer) => (
            <OfferEditorCard
              key={offer.id}
              offer={offer}
              busy={busyId === offer.id}
              onSave={(patch) => void upsertOrUpdate('offers', offer.id, patch)}
              onDelete={() => void removeDocument('offers', offer.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  // ---------------- TESTIMONIALS ----------------
  if (activeTab === 'testimonials') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-[#F8F6F0]">
              Verified Client Testimonials
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-1">
              Only publish verified client feedback approved by the business. Unapproved items remain hidden publicly.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              void upsertOrUpdate(
                'testimonials',
                isValidSafeId('test'),
                {
                  clientName: 'Client Name',
                  projectTitle: 'Residential Project',
                  location: 'Lucknow, Uttar Pradesh',
                  quote: 'Enter the verified client feedback statement here (minimum 10 characters).',
                  published: false,
                  order: testimonials.length + 1,
                },
                true
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Testimonial</span>
          </button>
        </div>

        {testimonials.length === 0 ? (
          <div className="border border-white/10 bg-[#181A1D] p-8 text-sm text-[#A1A1AA]">
            No testimonials added yet. Fake or invented testimonials are intentionally excluded.
          </div>
        ) : (
          <div className="space-y-4">
            {testimonials.map((t) => (
              <TestimonialEditorCard
                key={t.id}
                item={t}
                busy={busyId === t.id}
                onSave={(patch) => void upsertOrUpdate('testimonials', t.id, patch)}
                onDelete={() => void removeDocument('testimonials', t.id)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // ---------------- BUSINESS SETTINGS ----------------
  if (activeTab === 'business') {
    return (
      <BusinessSettingsPanel
        business={business}
        busy={busyId === business.id}
        onSave={(patch) => void upsertOrUpdate('businessSettings', business.id || 'main', patch)}
      />
    );
  }

  // ---------------- SEO, LEGAL & ADMINS ----------------
  if (activeTab === 'seo') {
    return (
      <div className="space-y-10">
        <SeoSettingsPanel
          seo={seo}
          busy={busyId === seo.id}
          onSave={(patch) => void upsertOrUpdate('seoSettings', seo.id || 'main', patch)}
        />

        <div className="space-y-4">
          <div>
            <h2 className="font-display text-2xl text-[#F8F6F0]">
              Legal & Compliance Documents
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-1">
              Toggle Published to make verified RERA, GSTIN, CIN, or policy disclosures visible on the public Legal Transparency page.
            </p>
          </div>
          {legalDocs.map((docItem) => (
            <LegalDocEditorCard
              key={docItem.id}
              docItem={docItem}
              busy={busyId === docItem.id}
              onSave={(patch) => void upsertOrUpdate('legalDocuments', docItem.id, patch)}
            />
          ))}
        </div>

        <AdministratorsPanel
          administrators={administrators}
          busyId={busyId}
          onSaveAdmin={(email, payload) =>
            void upsertOrUpdate('administrators', email, payload)
          }
          onDeleteAdmin={(email) => void removeDocument('administrators', email)}
        />
      </div>
    );
  }

  return null;
};

// ---------------- SUB-PANELS ----------------

const EnquiryCard: React.FC<{
  enquiry: CustomerEnquiry;
  busy: boolean;
  onUpdate: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
}> = ({ enquiry, busy, onUpdate, onDelete }) => {
  const [status, setStatus] = useState(enquiry.status);
  const [adminNotes, setAdminNotes] = useState(enquiry.adminNotes || '');

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-3">
        <div>
          <h3 className="font-display text-lg text-[#F8F6F0]">{enquiry.fullName}</h3>
          <p className="text-xs text-[#C9A45C] font-mono-tabular mt-0.5">
            {enquiry.mobileNumber} {enquiry.email ? `· ${enquiry.email}` : ''} · {enquiry.projectLocation}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as CustomerEnquiry['status'])}
            className="px-3 py-1.5 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="quoted">Quoted</option>
            <option value="archived">Archived</option>
          </select>
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 border border-rose-500/30 text-rose-400 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[#A1A1AA]">
        <div>
          <span className="block text-[10px] uppercase tracking-wider">Service</span>
          <span className="text-[#F8F6F0]">{enquiry.requiredService}</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider">Plot Area</span>
          <span className="text-[#F8F6F0]">{enquiry.plotArea || '—'}</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider">Budget</span>
          <span className="text-[#F8F6F0]">{enquiry.estimatedBudget || '—'}</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider">Timeline</span>
          <span className="text-[#F8F6F0]">{enquiry.preferredTimeline || '—'}</span>
        </div>
      </div>

      {enquiry.requirements && (
        <p className="text-xs text-[#F8F6F0]/85 bg-[#0B0D0F] p-3 border border-white/10">
          {enquiry.requirements}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <input
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
          placeholder="Internal admin follow-up notes..."
          className="flex-1 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => onUpdate({ status, adminNotes })}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Update</span>
        </button>
      </div>
    </div>
  );
};

const QuotationCard: React.FC<{
  quotation: QuotationRequest;
  busy: boolean;
  onUpdate: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
}> = ({ quotation, busy, onUpdate, onDelete }) => {
  const [status, setStatus] = useState(quotation.status);
  const [notes, setNotes] = useState(quotation.notes || '');

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-3">
        <div>
          <h3 className="font-display text-lg text-[#F8F6F0]">{quotation.fullName}</h3>
          <p className="text-xs text-[#C9A45C] font-mono-tabular mt-0.5">
            {quotation.mobileNumber} · {quotation.projectLocation}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as QuotationRequest['status'])}
            className="px-3 py-1.5 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          >
            <option value="new">New</option>
            <option value="reviewed">Reviewed</option>
            <option value="sent">Sent</option>
            <option value="archived">Archived</option>
          </select>
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 border border-rose-500/30 text-rose-400 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[#A1A1AA]">
        <div>
          <span className="block text-[10px] uppercase tracking-wider">Package</span>
          <span className="text-[#F8F6F0]">{quotation.packageName}</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider">Built-up Area</span>
          <span className="text-[#F8F6F0] font-mono-tabular">
            {quotation.builtUpAreaSqFt} sq. ft. ({quotation.floors} floors)
          </span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider">Type</span>
          <span className="text-[#F8F6F0]">{quotation.constructionType}</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider">Estimate</span>
          <span className="text-[#C9A45C] font-mono-tabular font-semibold">
            {quotation.estimatedTotalInr !== null
              ? formatINR(quotation.estimatedTotalInr)
              : 'Custom Quote'}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Quotation notes / follow-up remarks..."
          className="flex-1 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => onUpdate({ status, notes })}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Update</span>
        </button>
      </div>
    </div>
  );
};

const OfferEditorCard: React.FC<{
  offer: OfferItem;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
}> = ({ offer, busy, onSave, onDelete }) => {
  const [title, setTitle] = useState(offer.title);
  const [description, setDescription] = useState(offer.description);
  const [validUntil, setValidUntil] = useState(offer.validUntil);
  const [ctaLabel, setCtaLabel] = useState(offer.ctaLabel);
  const [ctaPath, setCtaPath] = useState(offer.ctaPath);
  const [published, setPublished] = useState(offer.published);

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-display text-lg text-[#F8F6F0]">{offer.title}</span>
        <button
          type="button"
          onClick={onDelete}
          className="p-1.5 border border-rose-500/30 text-rose-400 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Offer Title"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={validUntil}
          onChange={(e) => setValidUntil(e.target.value)}
          placeholder="Valid Until"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="md:col-span-2 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={ctaLabel}
          onChange={(e) => setCtaLabel(e.target.value)}
          placeholder="Button Label"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={ctaPath}
          onChange={(e) => setCtaPath(e.target.value)}
          placeholder="Button Route (e.g. /contact)"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
      </div>
      <div className="flex items-center justify-between pt-2">
        <label className="flex items-center gap-2 text-xs text-[#A1A1AA] cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="accent-[#C9A45C]"
          />
          <span>Published</span>
        </label>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            onSave({ title, description, validUntil, ctaLabel, ctaPath, published })
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Offer</span>
        </button>
      </div>
    </div>
  );
};

const TestimonialEditorCard: React.FC<{
  item: TestimonialItem;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
}> = ({ item, busy, onSave, onDelete }) => {
  const [clientName, setClientName] = useState(item.clientName);
  const [projectTitle, setProjectTitle] = useState(item.projectTitle);
  const [location, setLocation] = useState(item.location);
  const [quote, setQuote] = useState(item.quote);
  const [published, setPublished] = useState(item.published);

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-display text-lg text-[#F8F6F0]">{item.clientName}</span>
        <button
          type="button"
          onClick={onDelete}
          className="p-1.5 border border-rose-500/30 text-rose-400 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Client Name"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={projectTitle}
          onChange={(e) => setProjectTitle(e.target.value)}
          placeholder="Project Title"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <textarea
          rows={3}
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Verified Client Quote (min 10 characters)"
          className="md:col-span-3 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
      </div>
      <div className="flex items-center justify-between pt-2">
        <label className="flex items-center gap-2 text-xs text-[#A1A1AA] cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="accent-[#C9A45C]"
          />
          <span>Approved & Published on Website</span>
        </label>
        <button
          type="button"
          disabled={busy || quote.trim().length < 10}
          onClick={() => onSave({ clientName, projectTitle, location, quote, published })}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Testimonial</span>
        </button>
      </div>
    </div>
  );
};

const BusinessSettingsPanel: React.FC<{
  business: BusinessSettings;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
}> = ({ business, busy, onSave }) => {
  const [companyName, setCompanyName] = useState(business.companyName);
  const [tagline, setTagline] = useState(business.tagline);
  const [experienceYears, setExperienceYears] = useState(business.experienceYears);
  const [contactPhone, setContactPhone] = useState(business.contactPhone);
  const [whatsappNumber, setWhatsappNumber] = useState(business.whatsappNumber);
  const [whatsappEnabled, setWhatsappEnabled] = useState(business.whatsappEnabled);
  const [email, setEmail] = useState(business.email);
  const [officeAddress, setOfficeAddress] = useState(business.officeAddress);
  const [logoUrl, setLogoUrl] = useState(business.logoUrl);
  const [cin, setCin] = useState(business.cin);
  const [gstin, setGstin] = useState(business.gstin);
  const [facebook, setFacebook] = useState(business.socialLinks?.facebook || '');
  const [instagram, setInstagram] = useState(business.socialLinks?.instagram || '');
  const [linkedin, setLinkedin] = useState(business.socialLinks?.linkedin || '');
  const [youtube, setYoutube] = useState(business.socialLinks?.youtube || '');

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl text-[#F8F6F0]">
        Business Profile, Contact & Statutory Details
      </h2>
      <div className="border border-white/10 bg-[#181A1D] p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              Company Name
            </label>
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              Tagline
            </label>
            <input
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              Primary Contact Phone
            </label>
            <input
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              Official Business Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="info@saivandanconstruction.com"
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              WhatsApp Business Number (with country code)
            </label>
            <input
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+91 7905543634"
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] font-mono-tabular"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2.5 text-sm text-[#F8F6F0] cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappEnabled}
                onChange={(e) => setWhatsappEnabled(e.target.checked)}
                className="accent-[#C9A45C] w-4 h-4"
              />
              <span>Enable Public WhatsApp Action Buttons</span>
            </label>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              Experience (Years)
            </label>
            <input
              type="number"
              value={experienceYears}
              onChange={(e) => setExperienceYears(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              CIN (Corporate Identification Number)
            </label>
            <input
              value={cin}
              onChange={(e) => setCin(e.target.value)}
              placeholder="Optional official CIN"
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              GSTIN
            </label>
            <input
              value={gstin}
              onChange={(e) => setGstin(e.target.value)}
              placeholder="Optional official GSTIN"
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0] font-mono-tabular"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
              Head Office Address
            </label>
            <input
              value={officeAddress}
              onChange={(e) => setOfficeAddress(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0]"
            />
          </div>
          <div className="md:col-span-2">
            <AdminImageField
              label="Company Logo"
              value={logoUrl}
              onChange={setLogoUrl}
              folder="brand"
            />
          </div>
          <input
            value={facebook}
            onChange={(e) => setFacebook(e.target.value)}
            placeholder="Facebook URL"
            className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
          <input
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            placeholder="Instagram URL"
            className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
          <input
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
            placeholder="LinkedIn URL"
            className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
          <input
            value={youtube}
            onChange={(e) => setYoutube(e.target.value)}
            placeholder="YouTube URL"
            className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            onSave({
              companyName,
              tagline,
              experienceYears,
              industry: business.industry,
              location: business.location,
              contactPhone,
              whatsappNumber,
              whatsappEnabled,
              email,
              officeAddress,
              logoUrl,
              cin,
              gstin,
              socialLinks: { facebook, instagram, linkedin, youtube },
              published: true,
            })
          }
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{busy ? 'Saving...' : 'Save Business Settings'}</span>
        </button>
      </div>
    </div>
  );
};

const SeoSettingsPanel: React.FC<{
  seo: SeoSettings;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
}> = ({ seo, busy, onSave }) => {
  const [defaultTitle, setDefaultTitle] = useState(seo.defaultTitle);
  const [defaultDescription, setDefaultDescription] = useState(seo.defaultDescription);
  const [keywords, setKeywords] = useState(seo.keywords);
  const [canonicalBaseUrl, setCanonicalBaseUrl] = useState(seo.canonicalBaseUrl);
  const [ogImageUrl, setOgImageUrl] = useState(seo.ogImageUrl);

  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl text-[#F8F6F0]">SEO & Metadata Controls</h2>
      <div className="border border-white/10 bg-[#181A1D] p-6 space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
            Default Page Title
          </label>
          <input
            value={defaultTitle}
            onChange={(e) => setDefaultTitle(e.target.value)}
            className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
            Meta Description
          </label>
          <textarea
            rows={2}
            value={defaultDescription}
            onChange={(e) => setDefaultDescription(e.target.value)}
            className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-sm text-[#F8F6F0]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
            Target Keywords
          </label>
          <textarea
            rows={2}
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            value={canonicalBaseUrl}
            onChange={(e) => setCanonicalBaseUrl(e.target.value)}
            placeholder="Canonical Domain (e.g. https://saivandanconstruction.com)"
            className="px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
          <input
            value={ogImageUrl}
            onChange={(e) => setOgImageUrl(e.target.value)}
            placeholder="OpenGraph Image URL"
            className="px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            onSave({
              defaultTitle,
              defaultDescription,
              keywords,
              canonicalBaseUrl,
              ogImageUrl,
              published: true,
            })
          }
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>Save SEO Settings</span>
        </button>
      </div>
    </div>
  );
};

const LegalDocEditorCard: React.FC<{
  docItem: LegalDocument;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
}> = ({ docItem, busy, onSave }) => {
  const [title, setTitle] = useState(docItem.title);
  const [content, setContent] = useState(docItem.content);
  const [published, setPublished] = useState(docItem.published);

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="font-display text-lg text-[#F8F6F0] bg-transparent focus:outline-none flex-1 mr-4"
        />
        <span className="text-xs text-[#A1A1AA]">{docItem.category}</span>
      </div>
      <textarea
        rows={4}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full px-3 py-2.5 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0] leading-relaxed"
      />
      <div className="flex items-center justify-between pt-1">
        <label className="flex items-center gap-2 text-xs text-[#A1A1AA] cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="accent-[#C9A45C]"
          />
          <span>Published on Public Legal Page</span>
        </label>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            onSave({
              slug: docItem.slug,
              title,
              category: docItem.category,
              content,
              published,
              order: docItem.order,
            })
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Document</span>
        </button>
      </div>
    </div>
  );
};

const AdministratorsPanel: React.FC<{
  administrators: Administrator[];
  busyId: string | null;
  onSaveAdmin: (email: string, payload: Record<string, unknown>) => void;
  onDeleteAdmin: (email: string) => void;
}> = ({ administrators, busyId, onSaveAdmin, onDeleteAdmin }) => {
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newEmail.trim().toLowerCase();
    if (!cleaned || !cleaned.includes('@')) return;
    onSaveAdmin(cleaned, {
      email: cleaned,
      displayName: newName.trim() || 'Authorized Admin',
      role: 'admin',
      active: true,
    });
    setNewEmail('');
    setNewName('');
  };

  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl text-[#F8F6F0]">
        Authorized Administrator Accounts
      </h2>
      <form
        onSubmit={handleAdd}
        className="border border-white/10 bg-[#181A1D] p-5 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="email"
          required
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          placeholder="Google email address (e.g. director@company.com)"
          className="flex-1 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Display Name"
          className="sm:w-48 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Authorize Google Account</span>
        </button>
      </form>

      <div className="space-y-2">
        {administrators.map((adm) => (
          <div
            key={adm.id}
            className="border border-white/10 bg-[#181A1D] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <p className="text-sm text-[#F8F6F0] font-medium">
                {adm.displayName || adm.email}
              </p>
              <p className="text-xs text-[#A1A1AA] font-mono-tabular">
                {adm.email} · {adm.role}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={busyId === adm.id}
                onClick={() =>
                  onSaveAdmin(adm.email, {
                    email: adm.email,
                    displayName: adm.displayName,
                    role: adm.role,
                    active: !adm.active,
                  })
                }
                className={`px-3 py-1 text-xs border cursor-pointer ${
                  adm.active
                    ? 'border-emerald-500/40 text-emerald-300'
                    : 'border-white/20 text-[#A1A1AA]'
                }`}
              >
                {adm.active ? 'Active' : 'Disabled'}
              </button>
              {adm.email !== 'ghaneshmauryag@gmail.com' && (
                <button
                  type="button"
                  onClick={() => onDeleteAdmin(adm.email)}
                  className="p-1.5 border border-rose-500/30 text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
