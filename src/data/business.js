// One source of truth for the business name, address and phone (NAP).
// Keep this identical to the Google Business Profile: Google compares the
// site, the schema and the profile, and mismatches weaken local rankings.
export const BUSINESS = {
  name: 'Cicero Web Studio',
  legalName: 'Cicero Web Studio LLC',
  telephone: '+1-786-314-6121',
  telephoneDisplay: '(786) 314-6121',
  streetAddress: '4922 W Berenice Ave',
  addressLocality: 'Chicago',
  addressRegion: 'IL',
  postalCode: '60641',
  addressCountry: 'US',
  // From the Google Maps embed for the profile (src/components/Contact/StudioMap.tsx).
  latitude: 41.950855,
  longitude: -87.753346,
  mapUrl: 'https://maps.google.com/?cid=9869721423822713691',
}

export const BUSINESS_POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: BUSINESS.streetAddress,
  addressLocality: BUSINESS.addressLocality,
  addressRegion: BUSINESS.addressRegion,
  postalCode: BUSINESS.postalCode,
  addressCountry: BUSINESS.addressCountry,
}

export const BUSINESS_ADDRESS_LINE = `${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}`
