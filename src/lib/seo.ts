/**
 * SEO Utility Functions
 * Manages meta tags, canonical URLs, and structured data
 */

import { BUSINESS, BUSINESS_POSTAL_ADDRESS } from '../data/business.js';
import { FACEBOOK_URL, INSTAGRAM_URL, LINKEDIN_URL, YOUTUBE_URL } from '../Constants/Constants';

export const BASE_URL = 'https://www.cicerowebstudio.xyz';

export interface SEOData {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  keywords?: string[];
  noindex?: boolean;
}

/**
 * Updates document title and meta tags
 */
export function updateSEO(data: SEOData) {
  // Update title
  document.title = data.title;

  // Update or create meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', data.description);

  updateCanonicalUrl(data.canonical);

  // Update Open Graph tags
  updateMetaTag('property', 'og:title', data.title);
  updateMetaTag('property', 'og:description', data.description);
  updateMetaTag('property', 'og:url', data.canonical || `${BASE_URL}${window.location.pathname}`);
  updateMetaTag('property', 'og:type', data.ogType || 'website');
  
  if (data.ogImage) {
    updateMetaTag('property', 'og:image', data.ogImage);
  }

  // Update Twitter Card tags
  updateMetaTag('name', 'twitter:title', data.title);
  updateMetaTag('name', 'twitter:description', data.description);
  if (data.ogImage) {
    updateMetaTag('name', 'twitter:image', data.ogImage);
  }

  // Update keywords if provided
  if (data.keywords && data.keywords.length > 0) {
    updateMetaTag('name', 'keywords', data.keywords.join(', '));
  }

  // Handle robots meta tag
  if (data.noindex) {
    updateMetaTag('name', 'robots', 'noindex, nofollow');
  } else {
    updateMetaTag('name', 'robots', 'index, follow');
  }
}

/** Keep canonical and social URL in sync on direct loads and SPA navigation. */
export function updateCanonicalUrl(url = `${BASE_URL}${window.location.pathname.replace(/\/+$/, '') || '/'}`) {
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
  updateMetaTag('property', 'og:url', url);
}

/**
 * Apply the title/description for a public route from src/data/route-meta.json
 * (the same file the build uses for static shells). Returns false for routes
 * without an entry so pages that manage their own meta are left alone.
 */
export function applyRouteMeta(
  routeMeta: Record<string, { title: string; description: string }>,
  pathname = window.location.pathname,
) {
  const meta = routeMeta[pathname.replace(/\/+$/, '') || '/'];
  if (!meta) return false;
  document.title = meta.title;
  updateMetaTag('name', 'description', meta.description);
  updateMetaTag('property', 'og:title', meta.title);
  updateMetaTag('property', 'og:description', meta.description);
  updateMetaTag('name', 'twitter:title', meta.title);
  updateMetaTag('name', 'twitter:description', meta.description);
  return true;
}

/**
 * Helper function to update or create meta tags
 */
function updateMetaTag(attribute: 'name' | 'property', value: string, content: string) {
  let meta = document.querySelector(`meta[${attribute}="${value}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, value);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

/**
 * Generates Organization JSON-LD schema
 */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${BASE_URL}/#organization`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    url: BASE_URL,
    logo: `${BASE_URL}/images/logo.png`,
    image: `${BASE_URL}/images/logo.png`,
    description: 'I\'m Tulio. I build fast, carefully made websites for small businesses in Chicago, Cicero and Berwyn, so you get more calls and bookings.',
    telephone: BUSINESS.telephone,
    email: 'info@cicerowebstudio.xyz',
    address: BUSINESS_POSTAL_ADDRESS,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude
    },
    hasMap: BUSINESS.mapUrl,
    areaServed: ['Chicago', 'Cicero', 'Berwyn', 'Oak Park', 'Elmwood Park'].map((name) => ({ '@type': 'City', name: `${name}, IL` })),
    knowsLanguage: ['en', 'es'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS.telephone,
      contactType: 'Customer Service',
      email: 'info@cicerowebstudio.xyz',
      availableLanguage: ['English', 'Spanish']
    },
    // Same profile URLs as the footer links (src/Constants/Constants.ts).
    sameAs: [INSTAGRAM_URL, FACEBOOK_URL, YOUTUBE_URL, LINKEDIN_URL, BUSINESS.mapUrl],
    priceRange: '$$',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00'
    }
    // No aggregateRating: Google doesn't allow self-served ratings on a
    // LocalBusiness about itself. Reviews belong on the Google Business Profile.
  };
}

/**
 * Generates BreadcrumbList JSON-LD schema
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`
    }))
  };
}

/**
 * Adds JSON-LD script to document head
 */
export function addJsonLd(data: object, id?: string) {
  // Remove existing script with same id if present
  if (id) {
    const existing = document.querySelector(`script[data-jsonld-id="${id}"]`);
    if (existing) {
      existing.remove();
    }
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (id) {
    script.setAttribute('data-jsonld-id', id);
  }
  document.head.appendChild(script);
}
