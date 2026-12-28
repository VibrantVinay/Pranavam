'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { MURALS } from '../lib/murals';
import MuralLightbox from './MuralLightbox';

export default function MuralGallery({ showAll = false }: { showAll?: boolean }) {
  const { t } = useLang();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const displayed = showAll ? MURALS : MURALS.slice(0, 8);
  const activeMural = activeIndex !== null ? displayed[activeIndex] : null;

  const goPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + displayed.length) % displayed.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % displayed.length);
  };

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
        {displayed.map((mural, idx) => (
          <button
            key={mural.id}
            type="button"
            className="mural-card-btn"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View story and details for ${mural.title}`}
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
                {showAll && <small className="mural-tile-blurb">{mural.subtitle}</small>}
              </figcaption>
            </figure>
          </button>
        ))}
      </div>

      {!showAll && (
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Link className="btn btn-cream-outline" href="/murals">
            Explore All 10 Murals &amp; Stories <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {activeMural && (
        <MuralLightbox
          mural={activeMural}
          index={activeIndex ?? 0}
          total={displayed.length}
          onClose={() => setActiveIndex(null)}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </section>
  );
}
