'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';
import { useLang } from '../lib/i18n';

interface MuralItem {
  src: string;
  alt: string;
  category: string;
  title: string;
  isNew?: boolean;
}

// All labels carefully verified against actual artwork images!
const murals: MuralItem[] = [
  {
    src: '/mural-choroonu.jpg',
    alt: 'Bespoke Kerala mural of a mother feeding her baby during the auspicious Choroonu ceremony',
    category: 'CHOROONU SPECIAL',
    title: 'Choroonu · First Rice Blessing',
    isNew: true,
  },
  {
    src: '/mural-sadhya-feast.jpg',
    alt: 'Bespoke Kerala mural of a lush banana leaf Sadhya feast and creamy Palada Payasam uruli',
    category: 'SADHYA & PAYASAM',
    title: 'The Grand Sadhya Feast',
    isNew: true,
  },
  {
    src: '/mural-wedding-kalyanam.jpg',
    alt: 'Bespoke Kerala mural of a traditional Guruvayur wedding couple in kasavu silk with jasmine garlands',
    category: 'GURUVAYUR KALYANAM',
    title: 'Traditional Temple Wedding',
    isNew: true,
  },
  {
    src: '/vishnu-kerala-mural.jpg',
    alt: 'Kerala mural of Guruvayurappan, Lord Vishnu, holding conch and chakra on a lotus',
    category: 'GURUVAYURAPPAN',
    title: 'Lord Vishnu · Lotus Grace',
  },
  {
    src: '/mural-saraswati.jpg',
    alt: 'Kerala mural of Lord Krishna playing the flute beside peacocks under a Kadamba tree',
    category: 'TEMPLE MURAL',
    title: 'Krishna · The Forest Flute',
  },
  {
    src: '/mural-kerala-musicians.jpg',
    alt: 'Kerala mural of traditional temple performers with chenda drum and ilathalam cymbals',
    category: 'STAGE & RHYTHM',
    title: 'Chenda & Ilathalam Rhythm',
  },
  {
    src: '/ganesha-kerala-mural.jpg',
    alt: 'Kerala mural of Lord Ganesha holding a bowl of modak sweets among pink lotuses',
    category: 'AUSPICIOUS START',
    title: 'Ganesha · Sacred Beginnings',
  },
  {
    src: '/mural-krishna-flute.jpg',
    alt: 'Kerala mural of Goddess Gajalakshmi bathed by two white elephants on a blooming lotus',
    category: 'PROSPERITY',
    title: 'Gajalakshmi · Lotus Blessing',
  },
];

export default function MuralGallery() {
  const { t } = useLang();
  const [active, setActive] = useState<MuralItem | null>(null);

  return (
    <section className="mural-gallery" id="murals" aria-labelledby="mural-gallery-title">
      <div className="mural-gallery-heading">
        <div className="eyebrow eyebrow-olive">
          <i /> {t.murals.eyebrow}
        </div>
        <h2 id="mural-gallery-title">
          {t.murals.title}
          <br />
          <em>{t.murals.titleEm}</em>
        </h2>
        <p>{t.murals.subtitle}</p>
        <span className="mural-tap-hint">
          <ZoomIn size={13} /> {t.murals.tapHint}
        </span>
      </div>

      <div className="mural-gallery-grid">
        {murals.map((mural) => (
          <button
            key={mural.src}
            type="button"
            className="mural-card-btn"
            onClick={() => setActive(mural)}
            aria-label={`View ${mural.title}`}
          >
            <figure className="mural-tile-figure">
              <div className="mural-tile-image">
                {mural.isNew && <span className="mural-badge-new">NEW MURAL</span>}
                <Image
                  src={mural.src}
                  alt={mural.alt}
                  fill
                  sizes="(max-width: 560px) 46vw, (max-width: 1040px) 30vw, 23vw"
                />
              </div>
              <figcaption>
                <span>{mural.category}</span>
                <b>{mural.title}</b>
              </figcaption>
            </figure>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="mural-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div className="mural-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActive(null)}
              aria-label="Close mural view"
            >
              <X size={20} />
            </button>
            <div className="mural-lightbox-img">
              <Image src={active.src} alt={active.alt} fill priority unoptimized sizes="90vw" />
            </div>
            <div className="mural-lightbox-meta">
              <div>
                <small>{active.category}</small>
                <h3>{active.title}</h3>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--hibiscus)' }}>
                PRANAVAM EVENTS
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
