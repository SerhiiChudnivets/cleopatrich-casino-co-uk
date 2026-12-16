import React from 'react'

interface MediaFile {
  id?: number
  name?: string
  url?: string
  alt?: string
  alternativeText?: string
}

interface ContentSection {
  id?: number
  heading?: string
  text?: string
  image?: MediaFile
  cta_text?: string
  cta_link?: string
  layout?: string
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seo_description?: string
  html_head?: string
  hero_title?: string
  hero_subtitle?: string
  hero_badge?: string
  hero_image?: MediaFile
  cta_text?: string
  cta_link?: string
  sections?: ContentSection[]
  template?: string
  faq_title?: string
  FAQ?: { id?: number; question: string; answer: string }[]
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  accent_color?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: MediaFile
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: any[]
  footer_menu?: any[]
}

const getMediaAlt = (media?: MediaFile | null, fallback = '') => {
  if (!media) return fallback
  return media.alt || media.alternativeText || media.name || fallback
}

const styles = `
  .q6aqhyyq3xbq {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #1a1a2e;
    color: #f5f5f5;
    min-height: 100vh;
  }

  .rp1u7xka44q4 {
    background: rgba(26, 26, 46, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #2a2a4a;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .e4f7wd0kfrkt {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .r7rlogqn11bo {
    font-size: 1.5rem;
    font-weight: 700;
    color: #ffd700;
    text-decoration: none;
  }

  .ao22utduiy6m {
    display: flex;
    gap: 1.5rem;
  }

  .ao22utduiy6m a {
    color: #a0a0a0;
    text-decoration: none;
    transition: color 0.3s;
  }

  .ao22utduiy6m a:hover {
    color: #ffd700;
  }

  .efgg3sf24chx {
    padding: 4rem 1rem;
    text-align: center;
    background: linear-gradient(180deg, #2a2a4a 0%, #1a1a2e 100%);
    position: relative;
  }

  .jiqbpodumj0h {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0.2;
  }

  .kdon7j527bqz {
    position: relative;
    max-width: 800px;
    margin: 0 auto;
  }

  .efgg3sf24chx h1 {
    font-size: 3rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .efgg3sf24chx p {
    font-size: 1.25rem;
    color: #a0a0a0;
    margin-bottom: 2rem;
  }

  .gc9yn1kjr3rz {
    display: inline-block;
    background: #ffd700;
    color: #1a1a2e;
    padding: 0.75rem 2rem;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, opacity 0.3s;
  }

  .gc9yn1kjr3rz:hover {
    transform: translateY(-2px);
    opacity: 0.9;
  }

  .bfk4mhm57r41 {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .bfk4mhm57r41 h1, .bfk4mhm57r41 h2, .bfk4mhm57r41 h3 {
    color: #ffd700;
    margin: 2rem 0 1rem;
  }

  .bfk4mhm57r41 p {
    color: #c0c0c0;
    line-height: 1.8;
    margin-bottom: 1.5rem;
  }

  .bfk4mhm57r41 a {
    color: #ffd700;
  }

  .gq4tisfgocds {
    padding: 3rem 1rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .bfhb4gfj3iyj {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
  }

  .bfhb4gfj3iyj.ukdm7u2h5gjj {
    direction: rtl;
  }

  .bfhb4gfj3iyj.ukdm7u2h5gjj > * {
    direction: ltr;
  }

  .gq4tisfgocds h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .gq4tisfgocds p {
    color: #a0a0a0;
    line-height: 1.8;
  }

  .gq4tisfgocds img {
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  }

  .qdjp4nnyoon7 {
    background: #0f0f1a;
    border-top: 1px solid #2a2a4a;
    padding: 2rem 1rem;
    text-align: center;
    color: #606060;
  }

  .m9vvtsp2dlvk {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .m9vvtsp2dlvk h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 2rem;
    text-align: center;
  }

  .xd8p3rj2gw2p {
    background: #1e1e3a;
    border: 1px solid #2a2a4a;
    border-radius: 8px;
    margin-bottom: 1rem;
    padding: 1.25rem 1.5rem;
  }

  .x8uxf4ul9cil {
    font-size: 1.125rem;
    font-weight: 600;
    color: #ffd700;
    margin-bottom: 0.75rem;
  }

  .a1boqb6u681q {
    color: #a0a0a0;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .efgg3sf24chx h1 { font-size: 2rem; }
    .bfhb4gfj3iyj { grid-template-columns: 1fr; }
    .ao22utduiy6m { display: none; }
  }
`

export default function DefaultTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="q6aqhyyq3xbq">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="rp1u7xka44q4">
        <div className="e4f7wd0kfrkt">
          <a href="/" className="r7rlogqn11bo">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '40px'}} /> : siteName}
          </a>
          <nav className="ao22utduiy6m">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="efgg3sf24chx">
        {page.hero_image?.url && (
          <div className="jiqbpodumj0h" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="kdon7j527bqz">
          {page.hero_badge && <span style={{background: 'rgba(255,215,0,0.2)', color: '#ffd700', padding: '0.25rem 1rem', borderRadius: '20px', fontSize: '0.875rem'}}>{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          {page.cta_text && page.cta_link && (
            <a href={page.cta_link} className="gc9yn1kjr3rz">{page.cta_text}</a>
          )}
        </div>
      </section>

      {page.content && (
        <div className="bfk4mhm57r41" dangerouslySetInnerHTML={{ __html: page.content }} />
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="gq4tisfgocds">
          <div className={`bfhb4gfj3iyj ${section.layout === 'text-right' ? 'ukdm7u2h5gjj' : ''}`}>
            <div>
              {section.heading && <h2>{section.heading}</h2>}
              {section.text && <div dangerouslySetInnerHTML={{ __html: section.text }} />}
              {section.cta_text && section.cta_link && (
                <a href={section.cta_link} className="gc9yn1kjr3rz" style={{marginTop: '1rem'}}>{section.cta_text}</a>
              )}
            </div>
            {section.image?.url && (
              <div>
                <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />
              </div>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <div className="m9vvtsp2dlvk">
          {page.faq_title && <h2>{page.faq_title}</h2>}
          {page.FAQ.map((item, index) => (
            <div key={item.id || index} className="xd8p3rj2gw2p">
              <div className="x8uxf4ul9cil">{item.question}</div>
              <div className="a1boqb6u681q">{item.answer}</div>
            </div>
          ))}
        </div>
      )}

      <footer className="qdjp4nnyoon7">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
      </footer>
    </div>
  )
}
