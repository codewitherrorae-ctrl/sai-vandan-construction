import React, { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const LUCKNOW_OFFICE_COORDS = { lat: 26.7873, lng: 80.8926 };

const OfficeMarker: React.FC<{ companyName: string; officeAddress: string; phone: string }> = ({
  companyName,
  officeAddress,
  phone,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={LUCKNOW_OFFICE_COORDS}
        onClick={() => setOpen((prev) => !prev)}
        title={companyName}
      >
        <Pin background="#C9A45C" borderColor="#0B0D0F" glyphColor="#0B0D0F" scale={1.25} />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setOpen(false)}
        >
          <div className="p-1 text-[#0B0D0F]">
            <p className="font-semibold text-sm mb-1">{companyName}</p>
            <p className="text-xs text-neutral-700 leading-relaxed mb-1.5">
              {officeAddress}
            </p>
            <p className="text-xs font-medium text-neutral-900">Mobile: {phone}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const OfficeMap: React.FC = () => {
  const { business } = useSiteData();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${business.companyName}, ${business.officeAddress}`
  )}`;

  return (
    <div className="border border-white/10 bg-[#181A1D]">
      <div className="h-[380px] sm:h-[420px] w-full relative">
        {apiKey ? (
          <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="IN">
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={LUCKNOW_OFFICE_COORDS}
              defaultZoom={15}
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="w-full h-full"
            >
              <OfficeMarker
                companyName={business.companyName}
                officeAddress={business.officeAddress}
                phone={business.contactPhone}
              />
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#121417]">
            <MapPin className="w-8 h-8 text-[#C9A45C] mb-3" />
            <p className="font-display text-lg text-[#F8F6F0] mb-2">
              {business.companyName}
            </p>
            <p className="text-sm text-[#A1A1AA] max-w-md mb-4">
              {business.officeAddress}
            </p>
          </div>
        )}
      </div>
      <div className="px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs text-[#A1A1AA]">
          <span className="text-[#F8F6F0] font-medium">Head Office:</span>{' '}
          {business.officeAddress}
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#C9A45C] hover:underline whitespace-nowrap shrink-0"
        >
          <span>Get Google Maps Directions</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
