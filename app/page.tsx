import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, Flower2, MapPin, Sparkles } from 'lucide-react';
import MuralScroll from './components/MuralScroll';
import MuralGallery from './components/MuralGallery';

const templePhoto = 'https://www.keralatourism.org/images/picture/large/Guruvayur_Temple_2796.jpg';

export default function Home() {
  return <>
    <section className="home-hero" id="top">
      <Image className="home-hero-photo" src={templePhoto} alt="Guruvayur Sri Krishna Temple in Kerala" fill priority sizes="100vw" />
      <div className="home-hero-shade" />
      <MuralScroll className="hero-mural hero-mural-a" speed={0.14}><span>✿</span></MuralScroll>
      <MuralScroll className="hero-mural hero-mural-b" speed={-0.09}><span>❋</span></MuralScroll>
      <div className="home-hero-copy">
        <div className="eyebrow eyebrow-light"><i /> A HERITAGE HOME IN GURUVAYUR</div>
        <h1>Come for the blessing.<br /><em>Stay for the warmth.</em></h1>
        <p>At Pranavam Cheruthayoor Mana, a restored Kerala home welcomes your family just moments from Guruvayur Temple.</p>
        <div className="hero-actions"><Link className="btn btn-sandal" href="/stay">Discover the home <ArrowUpRight size={17} /></Link><Link className="hero-underlink" href="/celebrations">Plan a temple celebration <ArrowDown size={15} /></Link></div>
        <div className="hero-location"><MapPin size={14} /> North Nada, Guruvayur, Kerala</div>
      </div>
      <a className="photo-credit" href="https://www.keralatourism.org/photo-gallery/guruvayur-temple-ernakulam/2796" target="_blank" rel="noreferrer">Temple image · Kerala Tourism</a>
      <div className="hero-stamp"><span>സ്വാഗതം</span><small>YOU ARE WELCOME</small></div>
    </section>

    <div className="ticker" aria-label="A Kerala home for family and faith"><span>✿</span> A HOME FOR FAMILY & FAITH <span>✺</span> NEAR GURUVAYUR TEMPLE <span>✿</span> ROOTED IN KERALA <span>✺</span> A HOME FOR FAMILY & FAITH <span>✿</span></div>

    <section className="home-intro section-wrap">
      <div className="home-intro-visual">
        <div className="temple-photo" role="img" aria-label="Traditional architecture at Guruvayur Temple" />
        <MuralScroll className="intro-lotus" speed={0.08}><span>❁</span></MuralScroll>
        <div className="caption-chip"><span className="caption-kicker">CHERUTHAYOOR MANA</span><span>A living Kerala heritage home</span></div>
      </div>
      <div className="home-intro-copy">
        <div className="eyebrow eyebrow-olive"><i /> OUR HOME, OUR STORY</div>
        <h2>A little closer<br />to what matters.</h2>
        <p>Pranavam is a traditional mana, thoughtfully restored for today’s families. We belong to one of the thirteen families with a hereditary connection to Guruvayur Temple, a story we carry with humility and care.</p>
        <p>Come together for a child’s first rice ceremony, a pilgrimage, or a few slower days in the town of Guruvayur.</p>
        <Link className="inline-link" href="/about">Meet the family <ArrowRight size={16} /></Link>
      </div>
    </section>

    <section className="experience-band">
      <div className="experience-heading"><div className="eyebrow eyebrow-light"><i /> THE PRANAVAM EXPERIENCE</div><h2>For the moments<br /><em>you carry home.</em></h2></div>
      <div className="experience-grid">
        <Link className="experience-card" href="/celebrations"><span className="experience-num">01</span><span className="experience-icon">✽</span><h3>Choroonu at Guruvayur</h3><p>Understand the first-rice ritual and plan a calmer temple visit with the family.</p><span className="card-link">PLAN YOUR VISIT <ArrowUpRight size={14} /></span></Link>
        <Link className="experience-card experience-card-cream" href="/food"><span className="experience-num">02</span><span className="experience-icon">❋</span><h3>Food with meaning</h3><p>Learn about choroonu offerings and the temple’s prasada oottu tradition.</p><span className="card-link">EXPLORE THE FOOD <ArrowUpRight size={14} /></span></Link>
        <Link className="experience-card" href="/stay"><span className="experience-num">03</span><span className="experience-icon">⌂</span><h3>Rest near the temple</h3><p>Return to the ease of a private, heritage-style family home in North Nada.</p><span className="card-link">SEE THE HOME <ArrowUpRight size={14} /></span></Link>
      </div>
      <MuralScroll className="band-mural" speed={-0.06}><span>❋</span></MuralScroll>
    </section>

    <section className="home-choroonu section-wrap">
      <div className="home-choroonu-copy"><div className="eyebrow eyebrow-olive"><i /> A FIRST BITE, A BLESSED BEGINNING</div><h2>A day for your little one.<br /><em>A memory for everyone.</em></h2><p>Choroonu, also called annaprashan, marks a child’s first taste of solid food. At Guruvayur Temple the ceremony is offered before Guruvayurappan. The temple conducts the ritual; Pranavam is your nearby place to return to, rest, and be with family.</p><Link className="btn btn-green" href="/celebrations">Explore the choroonu guide <ArrowRight size={16} /></Link></div>
      <div className="mural-card"><div className="mural-art" role="img" aria-label="Original Kerala mural of Guruvayurappan, Lord Vishnu, surrounded by lotus and curling vines" /><div className="mural-card-caption"><span>AN ORIGINAL KERALA MURAL</span><span>Guruvayurappan, Lord Vishnu</span></div></div>
    </section>

    <MuralGallery />

    <section className="home-note"><MuralScroll className="note-mural" speed={0.1}><span>✿</span></MuralScroll><div className="eyebrow eyebrow-light"><i /> MAKE ROOM FOR YOUR PEOPLE</div><h2>Temple first.<br /><em>Then, together.</em></h2><p>Planning for a larger family group? Tell us what your day needs. We can help you think through a stay and the practical details around Guruvayur. Temple arrangements and any event venue must be confirmed with the relevant providers.</p><Link className="btn btn-sandal" href="/contact">Talk with our family <ArrowUpRight size={16} /></Link></section>

    <section className="home-practical section-wrap"><div className="practical-title"><div className="eyebrow eyebrow-olive"><i /> START HERE</div><h2>Easy to find.<br />Easy to feel at home.</h2></div><div className="practical-details"><div><span>01 / LOCATION</span><p>Perumpilavil Road, North Nada, Guruvayur, Kerala</p></div><div><span>02 / TEMPLE VISIT</span><p>Check the latest timings, offerings, and visitor guidance with Guruvayur Devaswom before travelling.</p></div><Link className="inline-link" href="/contact">Get directions and contact details <ArrowRight size={16} /></Link></div></section>
  </>;
}
