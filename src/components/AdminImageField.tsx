import React, { useState } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Upload } from 'lucide-react';
import { storage } from '../lib/firebase';

interface AdminImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: string;
  accept?: string;
}

export const AdminImageField: React.FC<AdminImageFieldProps> = ({
  label,
  value,
  onChange,
  folder,
  accept = 'image/*',
}) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    if (!storage) {
      setUploadError('Firebase Storage is not configured. Please paste a valid image URL.');
      return;
    }

    setUploading(true);
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const storageRef = ref(storage, `${folder}/${Date.now()}_${safeName}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      onChange(url);
    } catch (err) {
      setUploadError(
        err instanceof Error
          ? `Upload failed (${err.message}). Verify Firebase Storage rules/bucket in Firebase Console or paste an image URL.`
          : 'Upload failed. Please verify Firebase Storage configuration.'
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs uppercase tracking-wider text-[#A1A1AA]">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... or /src/assets/..."
          className="flex-1 px-3 py-2 bg-[#0B0D0F] border border-white/15 text-xs text-[#F8F6F0] focus:outline-none focus:border-[#C9A45C]"
        />
        <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 border border-[#C9A45C]/40 text-xs font-medium text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#0B0D0F] transition-colors cursor-pointer whitespace-nowrap">
          <Upload className="w-3.5 h-3.5" />
          <span>{uploading ? 'Uploading...' : 'Upload File'}</span>
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
      {uploadError && (
        <p className="text-[11px] text-rose-400 leading-snug">{uploadError}</p>
      )}
    </div>
  );
};
