import { useEffect } from 'react';
import routeMeta from '../data/route-meta.json';
import { LandingPageData } from '../types/landingPage';
import { buildServiceJsonLd } from '../lib/jsonld';
import { addJsonLd } from '../lib/seo';

export function useLandingPageSEO(data: LandingPageData) {
  useEffect(() => {
    // Share page metadata with the static shell while keeping the Service copy.
    const path = `/landing/${data.id}` as keyof typeof routeMeta;
    const meta = routeMeta[path] ?? data.meta;
    document.title = meta.title;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.content = meta.description;
    } else {
      const tag = document.createElement('meta');
      tag.name = 'description';
      tag.content = meta.description;
      document.head.appendChild(tag);
    }

    addJsonLd(buildServiceJsonLd(data), 'landing-service');

    return () => {
      document.querySelector('script[data-jsonld-id="landing-service"]')?.remove();
    };
  }, [data]);
}
