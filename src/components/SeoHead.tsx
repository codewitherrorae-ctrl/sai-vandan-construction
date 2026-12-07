import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';

interface SeoHeadProps {
  title?: string;
  description?: string;
  noIndex?: boolean;
}

export const SeoHead: React.FC<SeoHeadProps> = ({ title, description, noIndex = false }) => {
  const { seo, business } = useSiteData();
  const location = useLocation();

  useEffect(() => {
    const resolvedTitle = title
      ? `${title} | ${business.companyName}`
      : seo.defaultTitle;
    const resolvedDesc = description || seo.defaultDescription;

    document.title = resolvedTitle;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', resolvedDesc);
    setMeta('meta[property="og:title"]', 'property', 'og:title', resolvedTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', resolvedDesc);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', resolvedTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', resolvedDesc);
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    );

    const baseUrl = seo.canonicalBaseUrl || window.location.origin;
    const canonicalHref = `${baseUrl.replace(/\/$/, '')}${location.pathname}`;
    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalHref);
  }, [title, description, noIndex, seo, business.companyName, location.pathname]);

  return null;
};
