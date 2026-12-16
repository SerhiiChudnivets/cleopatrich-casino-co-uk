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
  .umlctsxrxvj5 {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #0a0a0a;
    color: #fff;
    min-height: 100vh;
  }

  .nfjwnesrkdwu {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    padding: 1.5rem 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 100;
    background: rgba(10, 10, 10, 0.9);
    backdrop-filter: blur(20px);
  }

  .kq4jtql3fagd {
    font-size: 1.25rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
  }

  .i9se7f03mnga {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }

  .i9se7f03mnga a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s;
  }

  .i9se7f03mnga a:hover {
    color: #fff;
  }

  .s8y2bvu3532r {
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .fi1uvq1v0fmm {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }

  .vl3kqnn8rqov {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.3) 100%);
  }

  .lu6nv86x2i1q {
    position: relative;
    padding: 0 3rem;
    max-width: 50%;
  }

  .m6dut82ll0bb {
    display: inline-block;
    background: linear-gradient(135deg, #ff6b6b, #ff8e53);
    color: #fff;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 1.5rem;
  }

  .s8y2bvu3532r h1 {
    font-size: 4.5rem;
    font-weight: 700;
    line-height: 1.05;
    margin-bottom: 1.5rem;
    letter-spacing: -0.03em;
  }

  .s8y2bvu3532r p {
    font-size: 1.25rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.7;
    margin-bottom: 2.5rem;
    max-width: 500px;
  }

  .md0w6bcomhcm {
    display: inline-block;
    background: #fff;
    color: #0a0a0a;
    padding: 1rem 2.5rem;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .md0w6bcomhcm:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(255,255,255,0.2);
  }

  .zqg0aakfdepd {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.3);
    color: #fff;
    margin-left: 1rem;
  }

  .zqg0aakfdepd:hover {
    background: rgba(255,255,255,0.1);
    box-shadow: none;
  }

  .f5y5btmetkyl {
    min-height: 100vh;
    display: flex;
    position: relative;
  }

  .f5y5btmetkyl:nth-child(even) {
    flex-direction: row-reverse;
  }

  .zrzxa0dx2am9 {
    width: 50%;
    background-size: cover;
    background-position: center;
  }

  .fdtyd232yi40 {
    width: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem 5rem;
    background: #0a0a0a;
  }

  .f5y5btmetkyl:nth-child(even) .fdtyd232yi40 {
    background: #111;
  }

  .f5y5btmetkyl h2 {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    letter-spacing: -0.02em;
  }

  .uhb9sgwlpgz5 {
    font-size: 1.125rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.8;
  }

  .f5y5btmetkyl .md0w6bcomhcm {
    margin-top: 2.5rem;
    align-self: flex-start;
  }

  .e0qnjd5hvaqj {
    padding: 6rem 3rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .e0qnjd5hvaqj h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }

  .q266m7fmkn5x {
    font-size: 1.125rem;
    line-height: 1.9;
    color: rgba(255,255,255,0.8);
  }

  .q266m7fmkn5x h2, .q266m7fmkn5x h3 {
    color: #fff;
    margin: 2.5rem 0 1rem;
  }

  .q266m7fmkn5x p {
    margin-bottom: 1.5rem;
  }

  .q266m7fmkn5x a {
    color: #ff8e53;
  }

  .pya8cpi5sj7y {
    background: #050505;
    padding: 4rem 3rem;
    text-align: center;
  }

  .riresd2buev1 {
    color: rgba(255,255,255,0.4);
    font-size: 0.875rem;
  }

  .vqe33i3cvll6 {
    padding: 6rem 3rem;
    background: #111;
  }

  .iu7oubriwp00 {
    max-width: 900px;
    margin: 0 auto;
  }

  .vqe33i3cvll6 h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    text-align: center;
  }

  .fwusr3lnonwl {
    background: #1a1a1a;
    border: 1px solid #222;
    padding: 1.5rem 2rem;
    margin-bottom: 1rem;
  }

  .y8lccnn3uag2 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #fff;
    margin-bottom: 0.75rem;
  }

  .fvhcrb0y5hhb {
    color: rgba(255,255,255,0.6);
    line-height: 1.7;
  }

  @media (max-width: 1024px) {
    .s8y2bvu3532r h1 { font-size: 3rem; }
    .lu6nv86x2i1q { max-width: 70%; }
    .f5y5btmetkyl { flex-direction: column !important; min-height: auto; }
    .zrzxa0dx2am9 { width: 100%; height: 50vh; }
    .fdtyd232yi40 { width: 100%; padding: 3rem 2rem; }
    .f5y5btmetkyl h2 { font-size: 2rem; }
  }

  @media (max-width: 768px) {
    .s8y2bvu3532r h1 { font-size: 2.25rem; }
    .lu6nv86x2i1q { max-width: 100%; padding: 0 1.5rem; }
    .i9se7f03mnga { display: none; }
    .nfjwnesrkdwu { padding: 1rem 1.5rem; }
    .zqg0aakfdepd { margin-left: 0; margin-top: 1rem; display: block; }
  }
`

export default function FullWidthTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="umlctsxrxvj5">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="nfjwnesrkdwu">
        <a href="/" className="kq4jtql3fagd">
          {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '36px'}} /> : siteName}
        </a>
        <nav className="i9se7f03mnga">
          <a href="/">Home</a>
          {site.pages?.map((p, i) => (
            <a key={i} href={`/${p.slug}`}>{p.title}</a>
          ))}
          {site.redirect_link && (
            <a href={site.redirect_link} className="md0w6bcomhcm" style={{padding: '0.6rem 1.5rem', fontSize: '0.85rem'}}>
              {site.register_text || 'Sign Up'}
            </a>
          )}
        </nav>
      </header>

      <section className="s8y2bvu3532r">
        {page.hero_image?.url && (
          <div className="fi1uvq1v0fmm" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="vl3kqnn8rqov" />
        <div className="lu6nv86x2i1q">
          {page.hero_badge && <span className="m6dut82ll0bb">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          <div>
            {page.cta_text && page.cta_link && (
              <a href={page.cta_link} className="md0w6bcomhcm">{page.cta_text}</a>
            )}
            {site.login_text && site.redirect_link && (
              <a href={site.redirect_link} className="md0w6bcomhcm zqg0aakfdepd">{site.login_text}</a>
            )}
          </div>
        </div>
      </section>

      {page.content && (
        <div className="e0qnjd5hvaqj">
          <div className="q266m7fmkn5x" dangerouslySetInnerHTML={{ __html: page.content }} />
        </div>
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="f5y5btmetkyl">
          {section.image?.url ? (
            <div className="zrzxa0dx2am9" style={{ backgroundImage: `url(${section.image.url})` }} />
          ) : (
            <div className="zrzxa0dx2am9" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }} />
          )}
          <div className="fdtyd232yi40">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="uhb9sgwlpgz5" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="md0w6bcomhcm">{section.cta_text}</a>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <section className="vqe33i3cvll6">
          <div className="iu7oubriwp00">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="fwusr3lnonwl">
                <div className="y8lccnn3uag2">{item.question}</div>
                <div className="fvhcrb0y5hhb">{item.answer}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="pya8cpi5sj7y">
        <p className="riresd2buev1">
          {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
        </p>
      </footer>
    </div>
  )
}
