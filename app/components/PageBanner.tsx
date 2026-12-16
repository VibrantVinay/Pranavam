import MuralScroll from './MuralScroll';

export default function PageBanner({ eyebrow, title, intro, image, imageAlt = '' }: { eyebrow: string; title: React.ReactNode; intro: string; image?: string; imageAlt?: string }) {
  return <section className="page-banner" style={image ? { backgroundImage: `linear-gradient(90deg,rgba(24,47,35,.91),rgba(24,47,35,.68) 58%,rgba(24,47,35,.38)),url("${image}")` } : undefined}>
    <div className="page-banner-copy"><div className="eyebrow eyebrow-light"><i/>{eyebrow}</div><h1>{title}</h1><p>{intro}</p></div>
    {imageAlt && <><span className="sr-only">{imageAlt}</span><a className="banner-credit" href="https://www.keralatourism.org/photo-gallery/guruvayur-temple-ernakulam/2796" target="_blank" rel="noreferrer">Temple image · Kerala Tourism</a></>}
    <MuralScroll className="banner-mural" speed={0.1}><span>✿</span></MuralScroll><span className="banner-frame" aria-hidden="true"/>
  </section>;
}
