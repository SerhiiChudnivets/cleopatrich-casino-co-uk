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
  .rgwog6xne5um {
    font-family: 'Georgia', 'Times New Roman', serif;
    background: #fafafa;
    color: #333;
    min-height: 100vh;
  }

  .xvsqvg2mmjxr {
    background: #fff;
    border-bottom: 1px solid #eee;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .cab8tbt2chey {
    max-width: 700px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .cuxpi1q0qjbd {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: #1a1a1a;
    text-decoration: none;
  }

  .vi6as9bswsc3 {
    display: flex;
    gap: 1.5rem;
  }

  .vi6as9bswsc3 a {
    color: #666;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s;
  }

  .vi6as9bswsc3 a:hover {
    color: #1a1a1a;
  }

  .swcdofnf7dbm {
    max-width: 700px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }

  .qcjgamu4903e {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #eee;
  }

  .cje6uq3rph60 {
    display: inline-block;
    background: #f0f0f0;
    color: #666;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }

  .swcdofnf7dbm h1 {
    font-size: 2.5rem;
    line-height: 1.2;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  .okmtcvp1jzza {
    font-size: 1.25rem;
    color: #666;
    line-height: 1.6;
    font-style: italic;
  }

  .nd31ugy0wi2z {
    width: 100%;
    margin: 2rem 0;
    border-radius: 8px;
  }

  .l9asswuf91fa {
    font-size: 1.125rem;
    line-height: 1.9;
    color: #444;
  }

  .l9asswuf91fa h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin: 3rem 0 1.5rem;
    font-weight: 400;
  }

  .l9asswuf91fa h3 {
    font-size: 1.375rem;
    color: #1a1a1a;
    margin: 2.5rem 0 1rem;
    font-weight: 600;
  }

  .l9asswuf91fa p {
    margin-bottom: 1.75rem;
  }

  .l9asswuf91fa a {
    color: #0066cc;
    text-decoration: underline;
  }

  .l9asswuf91fa blockquote {
    border-left: 3px solid #ddd;
    padding-left: 1.5rem;
    margin: 2rem 0;
    font-style: italic;
    color: #666;
  }

  .l9asswuf91fa ul, .l9asswuf91fa ol {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
  }

  .l9asswuf91fa li {
    margin-bottom: 0.75rem;
  }

  .l9asswuf91fa img {
    max-width: 100%;
    border-radius: 8px;
    margin: 2rem 0;
  }

  .jkh2t3ixb1kx {
    margin: 3rem 0;
    padding: 2rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  }

  .jkh2t3ixb1kx h2 {
    font-size: 1.5rem;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 600;
    font-family: 'Space Grotesk', sans-serif;
  }

  .mq11ehglmu2f {
    color: #555;
    line-height: 1.8;
  }

  .jkh2t3ixb1kx img {
    width: 100%;
    border-radius: 8px;
    margin-top: 1.5rem;
  }

  .dysuu4ws5lb6 {
    display: inline-block;
    background: #1a1a1a;
    color: #fff;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    text-decoration: none;
    margin-top: 1rem;
    transition: background 0.3s;
  }

  .dysuu4ws5lb6:hover {
    background: #333;
  }

  .bfm94w2xmbrd {
    background: #fff;
    border-top: 1px solid #eee;
    padding: 2rem;
    text-align: center;
    color: #999;
    font-size: 0.875rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .j9959fiur14m {
    margin: 3rem 0;
  }

  .j9959fiur14m h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin-bottom: 1.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .phgc085npsu2 {
    padding: 1.5rem 0;
    border-bottom: 1px solid #eee;
  }

  .evzb9r6kgsy0 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .mwyii87okbed {
    color: #555;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .swcdofnf7dbm h1 { font-size: 1.75rem; }
    .l9asswuf91fa { font-size: 1rem; }
    .vi6as9bswsc3 { display: none; }
  }
`

export default function BlogTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="rgwog6xne5um">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="xvsqvg2mmjxr">
        <div className="cab8tbt2chey">
          <a href="/" className="cuxpi1q0qjbd">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '32px'}} /> : siteName}
          </a>
          <nav className="vi6as9bswsc3">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <article className="swcdofnf7dbm">
        <header className="qcjgamu4903e">
          {page.hero_badge && <span className="cje6uq3rph60">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p className="okmtcvp1jzza">{page.hero_subtitle}</p>}
        </header>

        {page.hero_image?.url && (
          <img src={page.hero_image.url} alt={getMediaAlt(page.hero_image, page.title)} className="nd31ugy0wi2z" />
        )}

        {page.content && (
          <div className="l9asswuf91fa" dangerouslySetInnerHTML={{ __html: page.content }} />
        )}

        {page.sections?.map((section, index) => (
          <div key={section.id || index} className="jkh2t3ixb1kx">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="mq11ehglmu2f" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.image?.url && <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="dysuu4ws5lb6">{section.cta_text}</a>
            )}
          </div>
        ))}

        {page.cta_text && page.cta_link && (
          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <a href={page.cta_link} className="dysuu4ws5lb6">{page.cta_text}</a>
          </div>
        )}
        {page.FAQ && page.FAQ.length > 0 && (
          <div className="j9959fiur14m">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="phgc085npsu2">
                <div className="evzb9r6kgsy0">{item.question}</div>
                <div className="mwyii87okbed">{item.answer}</div>
              </div>
            ))}
          </div>
        )}
      </article>

      <footer className="bfm94w2xmbrd">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}`}
      </footer>
    </div>
  )
}
