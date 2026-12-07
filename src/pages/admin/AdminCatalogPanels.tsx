import React, { useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { AdminImageField } from '../../components/AdminImageField';
import type {
  ConstructionPackage,
  HomepageSlide,
  MaterialItem,
  MaterialPriceEntry,
  ProjectItem,
  ServiceItem,
} from '../../types/domain';
import { formatINR, isValidSafeId } from '../../utils/formatters';

interface AdminCatalogPanelsProps {
  activeTab: string;
  slides: HomepageSlide[];
  services: ServiceItem[];
  materials: MaterialItem[];
  materialPrices: MaterialPriceEntry[];
  packages: ConstructionPackage[];
  projects: ProjectItem[];
  onSaved: () => Promise<void>;
  notify: (msg: string) => void;
}

export const AdminCatalogPanels: React.FC<AdminCatalogPanelsProps> = ({
  activeTab,
  slides,
  services,
  materials,
  materialPrices,
  packages,
  projects,
  onSaved,
  notify,
}) => {
  const [busyId, setBusyId] = useState<string | null>(null);

  const saveDocument = async (
    col: string,
    id: string,
    data: Record<string, unknown>,
    isNew = false
  ) => {
    setBusyId(id);
    try {
      const ref = doc(db, col, id);
      if (isNew) {
        await setDoc(ref, {
          ...data,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(ref, {
          ...data,
          updatedAt: serverTimestamp(),
        });
      }
      await onSaved();
      notify('Saved changes to Firestore.');
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `${col}/${id}`);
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

  // ---------------- HOMEPAGE SLIDES ----------------
  if (activeTab === 'slides') {
    const ordered = [...slides].sort((a, b) => a.order - b.order);

    const swapOrder = async (idx: number, dir: -1 | 1) => {
      const target = ordered[idx + dir];
      const current = ordered[idx];
      if (!target || !current) return;
      await saveDocument('homepageSlides', current.id, { order: target.order });
      await saveDocument('homepageSlides', target.id, { order: current.order });
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#F8F6F0]">Homepage Carousel Slides</h2>
          <button
            type="button"
            onClick={() =>
              void saveDocument(
                'homepageSlides',
                isValidSafeId('slide'),
                {
                  order: ordered.length + 1,
                  slideNumber: String(ordered.length + 1).padStart(2, '0'),
                  eyebrow: 'New Highlight',
                  headline: 'New Architectural Slide',
                  description: 'Edit description from the admin panel.',
                  imageUrl: '/src/assets/images/hero_luxury_villa_1796582201071.jpg',
                  isConceptImage: true,
                  primaryCtaLabel: 'Contact Us',
                  primaryCtaPath: '/contact',
                  published: true,
                },
                true
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Slide</span>
          </button>
        </div>

        <div className="space-y-4">
          {ordered.map((slide, idx) => (
            <SlideEditorCard
              key={slide.id}
              slide={slide}
              busy={busyId === slide.id}
              canMoveUp={idx > 0}
              canMoveDown={idx < ordered.length - 1}
              onMoveUp={() => void swapOrder(idx, -1)}
              onMoveDown={() => void swapOrder(idx, 1)}
              onSave={(patch) => void saveDocument('homepageSlides', slide.id, patch)}
              onDelete={() => void removeDocument('homepageSlides', slide.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  // ---------------- SERVICES ----------------
  if (activeTab === 'services') {
    return (
      <div className="space-y-6">
        <h2 className="font-display text-2xl text-[#F8F6F0]">Construction & Interior Services</h2>
        <div className="space-y-4">
          {services.map((svc) => (
            <ServiceEditorCard
              key={svc.id}
              service={svc}
              busy={busyId === svc.id}
              onSave={(patch) => void saveDocument('services', svc.id, patch)}
            />
          ))}
        </div>
      </div>
    );
  }

  // ---------------- MATERIALS ----------------
  if (activeTab === 'materials') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#F8F6F0]">Construction Materials Catalogue</h2>
          <button
            type="button"
            onClick={() => {
              const id = isValidSafeId('mat');
              void saveDocument(
                'materials',
                id,
                {
                  slug: `material-${Date.now()}`,
                  name: 'New Approved Material',
                  brand: 'Approved Brand',
                  category: 'Other',
                  gradeOrSize: 'Standard',
                  unit: 'Per Unit',
                  priceInr: null,
                  priceDisplay: 'Contact for Price',
                  qualityInfo: 'Enter verified quality specifications.',
                  specifications: ['Verified construction grade'],
                  applications: ['Structural / Finishing applications'],
                  imageUrls: ['/src/assets/images/construction_materials_showcase_1796582203027.jpg'],
                  isConceptImage: true,
                  lastUpdatedLabel: new Date().toLocaleDateString('en-IN'),
                  order: materials.length + 1,
                  published: true,
                },
                true
              );
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Material</span>
          </button>
        </div>

        <div className="space-y-4">
          {materials.map((mat) => (
            <MaterialEditorCard
              key={mat.id}
              material={mat}
              busy={busyId === mat.id}
              onSave={(patch) => void saveDocument('materials', mat.id, patch)}
              onDelete={() => void removeDocument('materials', mat.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  // ---------------- MATERIAL PRICES ----------------
  if (activeTab === 'prices') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-[#F8F6F0]">Real-Time Material Price List (INR)</h2>
            <p className="text-xs text-[#A1A1AA] mt-1">
              Leave numeric price empty to display "Contact for Price". Updates reflect immediately on the public Materials Price Table.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              void saveDocument(
                'materialPrices',
                isValidSafeId('mp'),
                {
                  materialName: 'New Material Entry',
                  brand: 'Approved Brand',
                  category: 'Other',
                  gradeOrSize: 'Standard',
                  unit: 'Per Unit',
                  currentPriceInr: null,
                  priceDisplay: 'Contact for Price',
                  lastUpdatedLabel: new Date().toLocaleDateString('en-IN'),
                  order: materialPrices.length + 1,
                  published: true,
                },
                true
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Price Row</span>
          </button>
        </div>

        <div className="space-y-3">
          {materialPrices.map((row) => (
            <MaterialPriceEditorRow
              key={row.id}
              entry={row}
              busy={busyId === row.id}
              onSave={(patch) => void saveDocument('materialPrices', row.id, patch)}
              onDelete={() => void removeDocument('materialPrices', row.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  // ---------------- PACKAGES ----------------
  if (activeTab === 'packages') {
    return (
      <div className="space-y-6">
        <h2 className="font-display text-2xl text-[#F8F6F0]">Construction & Interior Packages</h2>
        <div className="space-y-4">
          {packages.map((pkg) => (
            <PackageEditorCard
              key={pkg.id}
              pkg={pkg}
              busy={busyId === pkg.id}
              onSave={(patch) => void saveDocument('constructionPackages', pkg.id, patch)}
            />
          ))}
        </div>
      </div>
    );
  }

  // ---------------- PROJECTS ----------------
  if (activeTab === 'projects') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#F8F6F0]">Project Portfolio Management</h2>
          <button
            type="button"
            onClick={() =>
              void saveDocument(
                'projects',
                isValidSafeId('proj'),
                {
                  slug: `project-${Date.now()}`,
                  name: 'New Lucknow Project',
                  category: 'Residential Projects',
                  completionStatus: 'Ongoing',
                  location: 'Lucknow, Uttar Pradesh',
                  constructionArea: '1,200 sq. ft.',
                  duration: '3 Months',
                  projectType: 'Independent House',
                  materialsUsed: ['UltraTech Weather Plus Cement', 'Tata TMT Steel Bars'],
                  description: 'Enter verified project details and upload actual photographs.',
                  progressPercent: 40,
                  imageUrls: ['/src/assets/images/hero_structural_engineering_1796582201312.jpg'],
                  isConceptImage: false,
                  order: projects.length + 1,
                  published: true,
                },
                true
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
        <div className="space-y-4">
          {projects.map((proj) => (
            <ProjectEditorCard
              key={proj.id}
              project={proj}
              busy={busyId === proj.id}
              onSave={(patch) => void saveDocument('projects', proj.id, patch)}
              onDelete={() => void removeDocument('projects', proj.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  return null;
};

// ---------------- SUB-EDITORS ----------------

const SlideEditorCard: React.FC<{
  slide: HomepageSlide;
  busy: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onSave: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
}> = ({ slide, busy, canMoveUp, canMoveDown, onMoveUp, onMoveDown, onSave, onDelete }) => {
  const [headline, setHeadline] = useState(slide.headline);
  const [eyebrow, setEyebrow] = useState(slide.eyebrow);
  const [description, setDescription] = useState(slide.description);
  const [priceLabel, setPriceLabel] = useState(slide.priceLabel || '');
  const [imageUrl, setImageUrl] = useState(slide.imageUrl);
  const [primaryCtaLabel, setPrimaryCtaLabel] = useState(slide.primaryCtaLabel);
  const [primaryCtaPath, setPrimaryCtaPath] = useState(slide.primaryCtaPath);
  const [published, setPublished] = useState(slide.published);

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-4">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
        <span className="font-mono-tabular text-xs text-[#C9A45C]">
          Slide #{slide.order} ({slide.id})
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!canMoveUp || busy}
            onClick={onMoveUp}
            className="p-1.5 border border-white/15 text-[#A1A1AA] hover:text-[#F8F6F0] disabled:opacity-30 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={!canMoveDown || busy}
            onClick={onMoveDown}
            className="p-1.5 border border-white/15 text-[#A1A1AA] hover:text-[#F8F6F0] disabled:opacity-30 cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 border border-rose-500/30 text-rose-400 hover:bg-rose-950/40 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          value={eyebrow}
          onChange={(e) => setEyebrow(e.target.value)}
          placeholder="Eyebrow"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          placeholder="Headline"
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
          value={priceLabel}
          onChange={(e) => setPriceLabel(e.target.value)}
          placeholder="Optional Price Label"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            value={primaryCtaLabel}
            onChange={(e) => setPrimaryCtaLabel(e.target.value)}
            placeholder="CTA Label"
            className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
          <input
            value={primaryCtaPath}
            onChange={(e) => setPrimaryCtaPath(e.target.value)}
            placeholder="CTA Route"
            className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
        </div>
        <div className="md:col-span-2">
          <AdminImageField
            label="Slide Background Image"
            value={imageUrl}
            onChange={setImageUrl}
            folder="slides"
          />
        </div>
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
            onSave({
              headline,
              eyebrow,
              description,
              priceLabel,
              imageUrl,
              primaryCtaLabel,
              primaryCtaPath,
              published,
            })
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{busy ? 'Saving...' : 'Save Slide'}</span>
        </button>
      </div>
    </div>
  );
};

const ServiceEditorCard: React.FC<{
  service: ServiceItem;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
}> = ({ service, busy, onSave }) => {
  const [title, setTitle] = useState(service.title);
  const [shortDescription, setShortDescription] = useState(service.shortDescription);
  const [detailedDescription, setDetailedDescription] = useState(service.detailedDescription);
  const [pricingLabel, setPricingLabel] = useState(service.pricingLabel);
  const [heroImageUrl, setHeroImageUrl] = useState(service.heroImageUrl);
  const [published, setPublished] = useState(service.published);

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-display text-lg text-[#F8F6F0]">{service.title}</span>
        <span className="font-mono-tabular text-xs text-[#A1A1AA]">/{service.slug}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Service Title"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={pricingLabel}
          onChange={(e) => setPricingLabel(e.target.value)}
          placeholder="Approved Pricing Label"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <textarea
          rows={2}
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
          placeholder="Short Description"
          className="md:col-span-2 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <textarea
          rows={3}
          value={detailedDescription}
          onChange={(e) => setDetailedDescription(e.target.value)}
          placeholder="Detailed Description"
          className="md:col-span-2 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <div className="md:col-span-2">
          <AdminImageField
            label="Service Hero Image"
            value={heroImageUrl}
            onChange={setHeroImageUrl}
            folder="services"
          />
        </div>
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
            onSave({
              title,
              shortDescription,
              detailedDescription,
              pricingLabel,
              heroImageUrl,
              published,
            })
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Service</span>
        </button>
      </div>
    </div>
  );
};

const MaterialEditorCard: React.FC<{
  material: MaterialItem;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
}> = ({ material, busy, onSave, onDelete }) => {
  const [name, setName] = useState(material.name);
  const [brand, setBrand] = useState(material.brand);
  const [gradeOrSize, setGradeOrSize] = useState(material.gradeOrSize);
  const [unit, setUnit] = useState(material.unit);
  const [priceInput, setPriceInput] = useState(
    material.priceInr !== null ? String(material.priceInr) : ''
  );
  const [qualityInfo, setQualityInfo] = useState(material.qualityInfo);
  const [imageUrl, setImageUrl] = useState(material.imageUrls[0] || '');
  const [isConceptImage, setIsConceptImage] = useState(material.isConceptImage);
  const [published, setPublished] = useState(material.published);

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-display text-lg text-[#F8F6F0]">{material.name}</span>
        <button
          type="button"
          onClick={onDelete}
          className="p-1.5 border border-rose-500/30 text-rose-400 hover:bg-rose-950/40 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Material Name"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Brand"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={gradeOrSize}
          onChange={(e) => setGradeOrSize(e.target.value)}
          placeholder="Grade / Size"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          placeholder="Unit (e.g., Per 50 kg Bag)"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          type="number"
          value={priceInput}
          onChange={(e) => setPriceInput(e.target.value)}
          placeholder="Price INR (blank = Contact for Price)"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0] font-mono-tabular"
        />
        <label className="flex items-center gap-2 text-xs text-[#A1A1AA] px-2">
          <input
            type="checkbox"
            checked={isConceptImage}
            onChange={(e) => setIsConceptImage(e.target.checked)}
            className="accent-[#C9A45C]"
          />
          <span>Concept Image Label</span>
        </label>
        <textarea
          rows={2}
          value={qualityInfo}
          onChange={(e) => setQualityInfo(e.target.value)}
          placeholder="Quality & Durability Information"
          className="md:col-span-3 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <div className="md:col-span-3">
          <AdminImageField
            label="Original Material Photograph"
            value={imageUrl}
            onChange={setImageUrl}
            folder="materials"
          />
        </div>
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
          onClick={() => {
            const numericPrice = priceInput.trim() === '' ? null : Number(priceInput);
            onSave({
              name,
              brand,
              gradeOrSize,
              unit,
              priceInr: numericPrice,
              priceDisplay: numericPrice !== null ? formatINR(numericPrice) : 'Contact for Price',
              qualityInfo,
              imageUrls: imageUrl ? [imageUrl] : [],
              isConceptImage,
              lastUpdatedLabel: new Date().toLocaleDateString('en-IN'),
              published,
            });
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Material</span>
        </button>
      </div>
    </div>
  );
};

const MaterialPriceEditorRow: React.FC<{
  entry: MaterialPriceEntry;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
}> = ({ entry, busy, onSave, onDelete }) => {
  const [materialName, setMaterialName] = useState(entry.materialName);
  const [brand, setBrand] = useState(entry.brand);
  const [gradeOrSize, setGradeOrSize] = useState(entry.gradeOrSize);
  const [unit, setUnit] = useState(entry.unit);
  const [priceStr, setPriceStr] = useState(
    entry.currentPriceInr !== null ? String(entry.currentPriceInr) : ''
  );

  return (
    <div className="border border-white/10 bg-[#181A1D] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
      <input
        value={materialName}
        onChange={(e) => setMaterialName(e.target.value)}
        className="md:col-span-3 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
      />
      <input
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        className="md:col-span-2 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
      />
      <input
        value={gradeOrSize}
        onChange={(e) => setGradeOrSize(e.target.value)}
        className="md:col-span-2 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
      />
      <input
        value={unit}
        onChange={(e) => setUnit(e.target.value)}
        className="md:col-span-2 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
      />
      <input
        type="number"
        value={priceStr}
        onChange={(e) => setPriceStr(e.target.value)}
        placeholder="₹ Rate"
        className="md:col-span-2 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#C9A45C] font-mono-tabular"
      />
      <div className="md:col-span-1 flex items-center justify-end gap-1.5">
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            const num = priceStr.trim() === '' ? null : Number(priceStr);
            onSave({
              materialName,
              brand,
              gradeOrSize,
              unit,
              currentPriceInr: num,
              priceDisplay: num !== null ? formatINR(num) : 'Contact for Price',
              lastUpdatedLabel: new Date().toLocaleDateString('en-IN'),
              published: true,
            });
          }}
          className="p-2 bg-[#C9A45C] text-[#0B0D0F] cursor-pointer disabled:opacity-50"
          title="Save Price"
        >
          <Save className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="p-2 border border-rose-500/30 text-rose-400 cursor-pointer"
          title="Delete"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

const PackageEditorCard: React.FC<{
  pkg: ConstructionPackage;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
}> = ({ pkg, busy, onSave }) => {
  const [name, setName] = useState(pkg.name);
  const [rateStr, setRateStr] = useState(
    pkg.pricePerSqFtInr !== null ? String(pkg.pricePerSqFtInr) : ''
  );
  const [summary, setSummary] = useState(pkg.summary);
  const [cementBrand, setCementBrand] = useState(pkg.cementBrand);
  const [steelBrand, setSteelBrand] = useState(pkg.steelBrand);
  const [brickQuality, setBrickQuality] = useState(pkg.brickQuality);
  const [estimatedTimeline, setEstimatedTimeline] = useState(pkg.estimatedTimeline);
  const [published, setPublished] = useState(pkg.published);

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-display text-lg text-[#F8F6F0]">{pkg.name}</span>
        <span className="text-xs text-[#C9A45C]">{pkg.category}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Package Name"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          type="number"
          value={rateStr}
          onChange={(e) => setRateStr(e.target.value)}
          placeholder="Rate ₹ / sq.ft. (blank = Custom Quote)"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#C9A45C] font-mono-tabular"
        />
        <input
          value={estimatedTimeline}
          onChange={(e) => setEstimatedTimeline(e.target.value)}
          placeholder="Estimated Timeline"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={cementBrand}
          onChange={(e) => setCementBrand(e.target.value)}
          placeholder="Cement Brand"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={steelBrand}
          onChange={(e) => setSteelBrand(e.target.value)}
          placeholder="Steel Brand"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={brickQuality}
          onChange={(e) => setBrickQuality(e.target.value)}
          placeholder="Brick Quality"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <textarea
          rows={2}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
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
          <span>Published</span>
        </label>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            const num = rateStr.trim() === '' ? null : Number(rateStr);
            onSave({
              name,
              pricePerSqFtInr: num,
              priceDisplay: num !== null ? `${formatINR(num)} / sq. ft.` : 'Request Custom Quote',
              summary,
              cementBrand,
              steelBrand,
              brickQuality,
              estimatedTimeline,
              published,
            });
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Package</span>
        </button>
      </div>
    </div>
  );
};

const ProjectEditorCard: React.FC<{
  project: ProjectItem;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
}> = ({ project, busy, onSave, onDelete }) => {
  const [name, setName] = useState(project.name);
  const [category, setCategory] = useState(project.category);
  const [completionStatus, setCompletionStatus] = useState(project.completionStatus);
  const [location, setLocation] = useState(project.location);
  const [constructionArea, setConstructionArea] = useState(project.constructionArea);
  const [duration, setDuration] = useState(project.duration);
  const [progressPercent, setProgressPercent] = useState(project.progressPercent);
  const [description, setDescription] = useState(project.description);
  const [imageUrl, setImageUrl] = useState(project.imageUrls[0] || '');
  const [isConceptImage, setIsConceptImage] = useState(project.isConceptImage);
  const [published, setPublished] = useState(project.published);

  return (
    <div className="border border-white/10 bg-[#181A1D] p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-display text-lg text-[#F8F6F0]">{project.name}</span>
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
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Project Name"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as ProjectItem['category'])}
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        >
          <option value="Residential Projects">Residential Projects</option>
          <option value="Commercial Projects">Commercial Projects</option>
          <option value="Hostel Projects">Hostel Projects</option>
          <option value="Interior Designing">Interior Designing</option>
          <option value="Modular Kitchens">Modular Kitchens</option>
          <option value="False Ceiling">False Ceiling</option>
        </select>
        <select
          value={completionStatus}
          onChange={(e) => setCompletionStatus(e.target.value as 'Ongoing' | 'Completed')}
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        >
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
        </select>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <input
          value={constructionArea}
          onChange={(e) => setConstructionArea(e.target.value)}
          placeholder="Area (sq. ft.)"
          className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Duration"
            className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
          />
          <input
            type="number"
            min={0}
            max={100}
            value={progressPercent}
            onChange={(e) => setProgressPercent(Number(e.target.value))}
            placeholder="% Progress"
            className="px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#C9A45C] font-mono-tabular"
          />
        </div>
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="md:col-span-3 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0]"
        />
        <div className="md:col-span-3">
          <AdminImageField
            label="Primary Project Photograph"
            value={imageUrl}
            onChange={setImageUrl}
            folder="projects"
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-[#A1A1AA] cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="accent-[#C9A45C]"
            />
            <span>Published</span>
          </label>
          <label className="flex items-center gap-2 text-xs text-[#A1A1AA] cursor-pointer">
            <input
              type="checkbox"
              checked={isConceptImage}
              onChange={(e) => setIsConceptImage(e.target.checked)}
              className="accent-[#C9A45C]"
            />
            <span>Concept Image</span>
          </label>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            onSave({
              name,
              category,
              completionStatus,
              location,
              constructionArea,
              duration,
              progressPercent,
              description,
              imageUrls: imageUrl ? [imageUrl] : [],
              isConceptImage,
              published,
            })
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Project</span>
        </button>
      </div>
    </div>
  );
};
