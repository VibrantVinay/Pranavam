'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Home as HomeIcon,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
  ZoomIn,
} from 'lucide-react';
import { useLang } from './lib/i18n';
import { getMuralById, HOMESTAY_URL, type MuralEntry } from './lib/murals';
import SadhyaLeaf from './components/SadhyaLeaf';
import MuralGallery from './components/MuralGallery';
import MuralLightbox from './components/MuralLightbox';
import TempleAssistance from './components/TempleAssistance';

export default function Home() {
  const { t } = useLang();
  const [selectedMural, setSelectedMural] = useState<MuralEntry | null>(null);

  const heroMural = getMuralById('krishna-flute');
  const choroonuMural = getMuralById('choroonu');
  const saptahaMural = getMuralById('saraswati');

  const choroonuWhatsApp = `https://wa.me/919961490035?text=${encodeURIComponent(
    'Namaskaram Pranavam Events! We would like to plan a Choroonu (Annaprasham) celebration in Guruvayur. Please share packages and availability.'
  )}`;
  const saptahaWhatsApp = `https://wa.me/919961490035?text=${encodeURIComponent(
    'Namaskaram Pranavam Events! We would like to plan a 7-day private Saptaha Vayana (Bhagavatham / Narayaneeyam) in Guruvayur with hall, meals, stay, and darshan support.'
  )}`;
  const generalWhatsApp = `https://wa.me/919961490035?text=${encodeURIComponent(
    'Namaskaram Pranavam Events! We are planning a visit/event in Guruvayur (Choroonu / Saptaha Vayana / Concert / Wedding). Please share details.'
  )}`;

  const tickerItems = [...t.ticker, ...t.ticker];

  return (
    <>
      {/* ═══ 1. CREAMY GURUVAYUR MURAL HERO ═══ */}
      <section className="home-hero" id="top">
        <Image
          className="home-hero-mural-bg"
          src="/mural-hero-banner.jpg"
          alt="Panoramic traditional Kerala mural with jasmine garlands, emerald banana leaves, lotuses, peacock feathers, and glowing nilavilakku lamps"
          fill
          priority
          sizes="100vw"
        />
        <div className="home-hero-glaze" aria-hidden="true" />

        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <div className="eyebrow eyebrow-olive">
              <i /> {t.hero.eyebrow}
            </div>

            <h1>
              {t.hero.titleLine1}
              <em>{t.hero.titleEm}</em>
            </h1>

            <div className="hero-multi-ribbon" aria-label="Choroonu in Malayalam, Tamil, Telugu and English">
              <Sparkles size={14} color="#bc4b35" />
              <span>{t.hero.multilingualLine}</span>
            </div>

            <p>{t.hero.desc}</p>

            <div className="hero-actions">
              <Link className="btn btn-leaf" href="/celebrations">
                {t.hero.primaryCta} <ArrowRight size={17} />
              </Link>
              <Link className="btn btn-cream-outline" href="/events">
                {t.hero.secondaryCta} <ArrowUpRight size={16} />
              </Link>
              <a
                className="btn btn-kasavu"
                href={HOMESTAY_URL}
                target="_blank"
                rel="noreferrer"
              >
                <HomeIcon size={16} /> Book Homestay <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="hero-meta-row">
              <span>
                <MapPin size={15} /> {t.hero.location}
              </span>
              <span>
                <Star size={14} fill="#ecc05b" color="#d89b2d" /> {t.hero.badgeRating}
              </span>
            </div>
          </div>

          <div className="hero-mural-showcase">
            <div className="hero-stamp-pill" aria-hidden="true">
              <span>{t.hero.stampMain}</span>
              <small>{t.hero.stampSub}</small>
            </div>

            <button
              type="button"
              className="hero-mural-frame mural-interactive-trigger"
              onClick={() => setSelectedMural(heroMural)}
              aria-label={`View story for ${heroMural.title}`}
            >
              <div className="hero-mural-img-wrap">
                <span className="mural-inspect-pill">
                  <ZoomIn size={13} /> Read More
                </span>
                <Image
                  src={heroMural.src}
                  alt={heroMural.alt}
                  fill
                  priority
                  sizes="(max-width: 860px) 85vw, 380px"
                />
              </div>
              <div className="hero-mural-caption">
                <div>
                  <small>{heroMural.category}</small>
                  <b>{heroMural.title}</b>
                </div>
                <span style={{ color: 'var(--hibiscus)', fontSize: 18 }}>✿</span>
              </div>
            </button>

            <div className="hero-floating-chip">
              <span className="chip-dot" aria-hidden="true">🍚</span>
              <div>
                <small>4 LANGUAGES</small>
                <b>ML · TA · TE · EN</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 2. MARQUEE TICKER ═══ */}
      <div className="ticker" aria-label="Pranavam Events specialties">
        <div className="ticker-track">
          {tickerItems.map((item, idx) => (
            <span key={`${item}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 38 }}>
              {item}
              <span className="dot" aria-hidden="true">✿</span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══ 3. #1 PRIORITY: CHOROONU SPOTLIGHT ═══ */}
      <section className="section-wrap choroonu-spotlight" id="choroonu">
        <div className="choroonu-mural-stage">
          <button
            type="button"
            className="mural-card-ornate mural-interactive-trigger"
            onClick={() => setSelectedMural(choroonuMural)}
            aria-label={`View story for ${choroonuMural.title}`}
          >
            <div className="mural-card-media">
              <span className="mural-inspect-pill">
                <ZoomIn size={13} /> View Story
              </span>
              <Image
                src={choroonuMural.src}
                alt={choroonuMural.alt}
                fill
                sizes="(max-width: 860px) 92vw, 42vw"
              />
            </div>
            <div className="mural-card-caption">
              <span>{t.choroonuSpotlight.muralLabel}</span>
              <span>{t.choroonuSpotlight.muralTitle}</span>
            </div>
          </button>
        </div>

        <div className="choroonu-copy">
          <div className="eyebrow eyebrow-hibiscus">
            <i /> {t.choroonuSpotlight.eyebrow}
          </div>
          <h2>
            {t.choroonuSpotlight.title}
            <br />
            <em>{t.choroonuSpotlight.titleEm}</em>
          </h2>
          <span className="multi-sub">{t.choroonuSpotlight.subtitleMulti}</span>
          <p className="lead-para">{t.choroonuSpotlight.lead}</p>
          <p>{t.choroonuSpotlight.body}</p>

          <div className="highlight-grid">
            {t.choroonuSpotlight.highlights.map((item) => (
              <div key={item.title} className="highlight-pill">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="cta-cluster">
            <a className="btn whatsapp-button" href={choroonuWhatsApp} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> {t.choroonuSpotlight.primaryCta}
            </a>
            <Link className="inline-link" href="/celebrations">
              {t.choroonuSpotlight.secondaryCta} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 3.5. SPECIAL CATEGORY: 7-DAY PRIVATE SAPTAHA VAYANA ═══ */}
      <section className="saptaha-band" id="saptaha">
        <div className="section-wrap">
          <div className="saptaha-card">
            <div>
              <span className="eyebrow eyebrow-olive">
                <i /> SPECIAL 7-DAY SPIRITUAL PROGRAM
              </span>
              <h2>
                Saptaha Vayana,
                <br />
                <em>peaceful &amp; private.</em>
              </h2>
              <span className="multi-sub">
                സപ്താഹ വായന · Bhagavatham &amp; Narayaneeyam Reading
              </span>
              <p style={{ color: 'var(--jaggery-soft)', fontSize: 15 }}>
                Host a serene 7 to 8 day Saptaha Vayana in Guruvayur exclusively for your invited
                family and devotees. Instead of crowded public queues, your guests sit comfortably
                in a private hall while we manage every daily arrangement.
              </p>

              <div className="saptaha-features">
                <div className="saptaha-feat">
                  <h4>Private Hall &amp; Seating</h4>
                  <p>Calm auditorium &amp; dais setup tailored to your invited group size.</p>
                </div>
                <div className="saptaha-feat">
                  <h4>Daily Meals (4 Times)</h4>
                  <p>Fresh sattvic breakfast, lunch, tea, and dinner arranged throughout all 7 days.</p>
                </div>
                <div className="saptaha-feat">
                  <h4>Stay Coordination</h4>
                  <p>Comfortable lodging at Pranavam Homestay and nearby trusted stays.</p>
                </div>
                <div className="saptaha-feat">
                  <h4>Temple Darshan Visits</h4>
                  <p>Thoughtfully paced group darshan coordination during your week in Guruvayur.</p>
                </div>
              </div>

              <div className="cta-cluster">
                <a className="btn whatsapp-button" href={saptahaWhatsApp} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} /> Plan Saptaha on WhatsApp
                </a>
                <Link className="inline-link" href="/events#saptaha">
                  View Saptaha Details <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <button
              type="button"
              className="mural-card-ornate mural-interactive-trigger"
              onClick={() => setSelectedMural(saptahaMural)}
              aria-label={`View details for ${saptahaMural.title}`}
            >
              <div className="mural-card-media">
                <span className="mural-inspect-pill">
                  <ZoomIn size={13} /> Read More
                </span>
                <Image
                  src={saptahaMural.src}
                  alt={saptahaMural.alt}
                  fill
                  sizes="(max-width: 860px) 92vw, 38vw"
                />
              </div>
              <div className="mural-card-caption">
                <span>SPIRITUAL READING</span>
                <span>Saptaha Vayana · 7 Days</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      <div className="kasavu-strip" aria-hidden="true" />

      {/* ═══ 4. ALL EVENT SERVICES · BANANA LEAF EMERALD BAND ═══ */}
      <section className="services-band" id="events">
        <div className="section-wrap">
          <div className="eyebrow eyebrow-light">
            <i /> {t.services.eyebrow}
          </div>
          <div className="section-heading">
            <h2>
              {t.services.title} <em>{t.services.titleEm}</em>
            </h2>
          </div>
          <p className="section-subtitle">{t.services.subtitle}</p>

          <div className="services-grid">
            {t.services.items.map((service) => (
              <Link
                key={service.num}
                href={service.href}
                className={service.featured ? 'service-card featured' : 'service-card'}
              >
                <div className="service-card-top">
                  <span className="service-num">
                    {service.num} / {service.tag}
                  </span>
                  {service.featured && (
                    <span className="service-priority-badge">{t.services.priorityTag}</span>
                  )}
                </div>
                <h3>{service.title}</h3>
                <span className="service-multi">{service.multiTitle}</span>
                <p>{service.desc}</p>
                <span className="service-cta">
                  {service.cta} <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="kasavu-strip" aria-hidden="true" />

      {/* ═══ 4.5. FREE GURUVAYUR TEMPLE ASSISTANCE ═══ */}
      <TempleAssistance />

      {/* ═══ 5. INTERACTIVE CREAMY SADHYA BANANA LEAF ═══ */}
      <SadhyaLeaf />

      {/* ═══ 6. EXPANDED KERALA MURAL GALLERY + LIGHTBOX ═══ */}
      <MuralGallery />

      <div className="kasavu-strip" aria-hidden="true" />

      {/* ═══ 7. ROOTED IN GURUVAYUR · HERITAGE & STATS ═══ */}
      <section className="section-wrap heritage-split">
        <div className="heritage-photo-card">
          <div className="heritage-photo-wrap">
            <Image
              src="/guruvayur-temple.jpg"
              alt="Traditional Kerala temple courtyard with glowing brass nilavilakku lamps and murals"
              fill
              sizes="(max-width: 860px) 92vw, 44vw"
            />
          </div>
          <div className="mural-card-caption">
            <span>NORTH NADA, GURUVAYUR</span>
            <span>Guruvayur Temple</span>
          </div>
        </div>

        <div>
          <div className="eyebrow eyebrow-olive">
            <i /> {t.whyUs.eyebrow}
          </div>
          <div className="section-heading">
            <h2>
              {t.whyUs.title} <em>{t.whyUs.titleEm}</em>
            </h2>
          </div>
          <p style={{ color: 'var(--jaggery-soft)', fontSize: 15.5 }}>{t.whyUs.desc}</p>

          <div className="stats-grid-4">
            {t.whyUs.stats.map((stat) => (
              <div key={stat.label} className="stat-pill">
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="cta-cluster">
            <Link className="btn btn-leaf" href="/about">
              {t.whyUs.cta} <ArrowRight size={16} />
            </Link>
            <a
              className="btn btn-kasavu"
              href={HOMESTAY_URL}
              target="_blank"
              rel="noreferrer"
            >
              <HomeIcon size={16} /> Book Pranavam Homestay <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══ 8. BOOKING CALL TO ACTION BAND ═══ */}
      <section className="booking-cta-band">
        <div className="booking-cta-inner">
          <div className="eyebrow eyebrow-cream">
            <i /> {t.bookingBanner.eyebrow}
          </div>
          <h2>
            {t.bookingBanner.title}
            <br />
            <em>{t.bookingBanner.titleEm}</em>
          </h2>
          <p>{t.bookingBanner.desc}</p>
          <div className="cta-row">
            <a className="btn btn-kasavu" href={generalWhatsApp} target="_blank" rel="noreferrer">
              <MessageCircle size={16} /> {t.bookingBanner.cta} <ArrowUpRight size={15} />
            </a>
            <Link className="btn btn-cream-outline" href="/contact">
              Booking Form <ArrowRight size={15} />
            </Link>
            <a
              className="cta-quiet"
              href={HOMESTAY_URL}
              target="_blank"
              rel="noreferrer"
            >
              <HomeIcon size={14} /> Book Homestay
            </a>
            <a className="cta-quiet" href="tel:+919961490035">
              Call +91 99614 90035
            </a>
          </div>
        </div>
      </section>

      {selectedMural && (
        <MuralLightbox mural={selectedMural} onClose={() => setSelectedMural(null)} />
      )}
    </>
  );
}
