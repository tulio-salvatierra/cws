import { describe, expect, it } from 'vitest'
import { generateOrganizationSchema } from '../seo'
import { negocioListoJsonLd } from '../../data/negocioListo.js'
import { BUSINESS } from '../../data/business.js'
import { FACEBOOK_URL, INSTAGRAM_URL, LINKEDIN_URL, YOUTUBE_URL } from '../../Constants/Constants'

// Must match the Google Business Profile exactly (checked 2026-12-12).
const GBP = {
  streetAddress: '4922 W Berenice Ave',
  addressLocality: 'Chicago',
  addressRegion: 'IL',
  postalCode: '60641',
  telephone: '+1-786-314-6121',
}

describe('business name, address and phone', () => {
  it('site-wide schema matches the Google Business Profile', () => {
    const org = generateOrganizationSchema()
    expect(org.address).toMatchObject({
      streetAddress: GBP.streetAddress,
      addressLocality: GBP.addressLocality,
      addressRegion: GBP.addressRegion,
      postalCode: GBP.postalCode,
    })
    expect(org.telephone).toBe(GBP.telephone)
    expect(org.name).toBe('Cicero Web Studio')
    expect(org.legalName).toBe('Cicero Web Studio LLC')
  })

  it('sameAs uses the same profile URLs as the footer links', () => {
    expect(generateOrganizationSchema().sameAs).toEqual(
      expect.arrayContaining([INSTAGRAM_URL, FACEBOOK_URL, YOUTUBE_URL, LINKEDIN_URL, BUSINESS.mapUrl]),
    )
  })

  it('Negocio Listo schema uses the same address', () => {
    for (const lang of ['es', 'en']) {
      const node = negocioListoJsonLd(lang)['@graph'][0]
      expect(node.address).toEqual(generateOrganizationSchema().address)
      expect(node['@id']).toBe(generateOrganizationSchema()['@id'])
    }
  })
})
