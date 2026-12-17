import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import NegocioListoLeadForm, { CheckIcon } from '@/components/NegocioListo/NegocioListoLeadForm'
import { updateSEO } from '@/lib/seo'
import { NEGOCIO_LISTO, NL_PATHS, NL_SITE_URL, NL_WHATSAPP, NL_WHATSAPP_DISPLAY } from '@/data/negocioListo'
import { PC_PATHS, PROFILE_CHECK } from './profileCheckCopy'
import '@/components/NegocioListo/NegocioListo.css'
import './ProfileCheck.css'

const pageUrl = (lang) => `${NL_SITE_URL}${PC_PATHS[lang]}`

function useProfileCheckSEO(copy) {
  useEffect(() => {
    updateSEO({ title: copy.seo.title, description: copy.seo.description, canonical: pageUrl(copy.lang) })
    const previousLang = document.documentElement.lang
    document.documentElement.lang = copy.lang
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => link.remove())
    const alternates = [['es', 'es'], ['en', 'en'], ['x-default', 'es']].map(([hreflang, target]) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = hreflang
      link.href = pageUrl(target)
      document.head.appendChild(link)
      return link
    })
    return () => {
      document.documentElement.lang = previousLang || 'en'
      alternates.forEach((link) => link.remove())
    }
  }, [copy])
}

export default function ProfileCheck({ lang = 'es' }) {
  const copy = PROFILE_CHECK[lang] || PROFILE_CHECK.es
  const other = copy.lang === 'es' ? 'en' : 'es'
  // The lead form reuses the Negocio Listo strings, with this page's submit and thank-you text.
  const formCopy = NEGOCIO_LISTO[copy.lang]
  useProfileCheckSEO(copy)
  const whatsappHref = `https://wa.me/${NL_WHATSAPP}?text=${encodeURIComponent(copy.whatsappText)}`

  return (
    <div className="nl-page pc-page" lang={copy.lang}>
      <section className="nl-hero pc-hero">
        <div className="nl-wrap nl-hero__inner">
          <div className="nl-hero__copy">
            <div className="nl-hero__top">
              <p className="nl-eyebrow">{copy.hero.eyebrow}</p>
              <Link className="nl-lang" to={PC_PATHS[other]} hrefLang={other} aria-label={copy.langSwitchLabel}>{copy.langSwitch}</Link>
            </div>
            <h1 className="nl-h1">{copy.hero.titleA} <span className="nl-accent">{copy.hero.titleB}</span></h1>
            <p className="nl-lead">{copy.hero.sub}</p>
            <div className="nl-whatsapp">
              <p className="nl-muted">{formCopy.form.whatsappLabel}</p>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="nl-whatsapp__link">
                {formCopy.form.whatsappCta}<span>{NL_WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
        <div id="formulario" className="nl-hero__media pc-hero__form">
          <div className="nl-form-card">
            <h2 className="pc-form__title">{copy.hero.formTitle}</h2>
            <p className="nl-muted pc-form__sub">{copy.hero.formSub}</p>
            <NegocioListoLeadForm copy={formCopy} variant="profile-check" />
          </div>
        </div>
      </section>

      <section className="nl-wrap nl-section" aria-labelledby="pc-checks-title">
        <div className="nl-split">
          <h2 id="pc-checks-title" className="nl-h2">{copy.checks.title}</h2>
          <p className="nl-lead nl-split__aside">{copy.checks.sub}</p>
        </div>
        <ul className="nl-cards" role="list">
          {copy.checks.items.map((item) => (
            <li key={item.title} className="nl-card">
              <span className="nl-check" aria-hidden="true"><CheckIcon /></span>
              <h3 className="nl-card__title">{item.title}</h3>
              <p className="nl-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="nl-how nl-bg-raised" aria-labelledby="pc-how-title">
        <div className="nl-wrap nl-section">
          <h2 id="pc-how-title" className="nl-h2">{copy.how.title}</h2>
          <ol className="nl-steps">
            {copy.how.steps.map((step, index) => (
              <li key={step.title} className="nl-step">
                <span className="nl-step__n" aria-hidden="true">0{index + 1}</span>
                <h3 className="nl-card__title">{step.title}</h3>
                <p className="nl-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="nl-band nl-bg-accent">
        <div className="nl-wrap nl-band__inner">
          <h2 className="nl-band__title">{copy.trust.title}</h2>
          <p className="nl-band__body">{copy.trust.body}</p>
          <p className="nl-band__body"><Link className="pc-band__link" to={NL_PATHS[copy.lang]}>{copy.trust.link} →</Link></p>
        </div>
      </section>

      <section className="nl-wrap nl-section nl-faq" aria-labelledby="pc-faq-title">
        <h2 id="pc-faq-title" className="nl-h2">{copy.faq.title}</h2>
        <div className="nl-faq__list">
          {copy.faq.items.map((item) => (
            <details key={item.q} className="nl-faq__item">
              <summary>{item.q}</summary>
              <p className="nl-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
