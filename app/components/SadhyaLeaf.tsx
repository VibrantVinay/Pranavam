'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles, ZoomIn } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { getMuralById } from '../lib/murals';
import MuralLightbox from './MuralLightbox';

export default function SadhyaLeaf() {
  const { t } = useLang();
  const [selectedId, setSelectedId] = useState(t.sadhya.items[0]?.id || 'palada');
  const [showMural, setShowMural] = useState(false);
  const activeDish = t.sadhya.items.find((d) => d.id === selectedId) || t.sadhya.items[0];
  const sadhyaMural = getMuralById('sadhya');

  return (
    <section className="sadhya-section" id="sadhya">
      <div className="section-wrap sadhya-layout">
        <div>
          <div className="eyebrow eyebrow-leaf">
            <i /> {t.sadhya.eyebrow}
          </div>
          <div className="section-heading">
            <h2>
              {t.sadhya.title}
              <br />
              <em>{t.sadhya.titleEm}</em>
            </h2>
          </div>
          <p style={{ color: 'var(--jaggery-soft)', fontSize: 15.5, maxWidth: 560 }}>
            {t.sadhya.subtitle}
          </p>

          <div className="sadhya-leaf-platter" aria-label="Interactive Kerala Sadhya banana leaf menu">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--kasavu-pale)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={13} /> {t.sadhya.hint}
              </span>
              <span>PLANTAIN LEAF</span>
            </div>

            <div className="sadhya-leaf-vein" />

            <div className="sadhya-chips-grid">
              {t.sadhya.items.map((dish) => (
                <button
                  key={dish.id}
                  type="button"
                  className={activeDish?.id === dish.id ? 'sadhya-dish-btn active' : 'sadhya-dish-btn'}
                  onClick={() => setSelectedId(dish.id)}
                  aria-pressed={activeDish?.id === dish.id}
                >
                  <span className="dish-swatch" style={{ backgroundColor: dish.color }} />
                  {dish.name}
                </button>
              ))}
            </div>

            {activeDish && (
              <div className="sadhya-detail-card" role="region" aria-live="polite">
                <div className="sadhya-detail-top">
                  <span className="sadhya-detail-tag">{activeDish.tag}</span>
                  <span className="sadhya-detail-local">{activeDish.local}</span>
                </div>
                <h3>{activeDish.name}</h3>
                <p>{activeDish.desc}</p>
              </div>
            )}
          </div>

          <div style={{ marginTop: 28 }}>
            <Link className="btn btn-leaf" href="/food">
              {t.sadhya.cta} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <button
          type="button"
          className="mural-card-ornate mural-interactive-trigger"
          onClick={() => setShowMural(true)}
          aria-label="Inspect Sadhya & Palada Payasam mural story"
        >
          <div className="mural-card-media">
            <span className="mural-inspect-pill">
              <ZoomIn size={13} /> View Story
            </span>
            <Image
              src={sadhyaMural.src}
              alt={sadhyaMural.alt}
              fill
              sizes="(max-width: 860px) 92vw, 40vw"
            />
          </div>
          <div className="mural-card-caption">
            <span>{t.sadhya.muralLabel}</span>
            <span>{t.sadhya.muralTitle}</span>
          </div>
        </button>
      </div>

      {showMural && (
        <MuralLightbox mural={sadhyaMural} onClose={() => setShowMural(false)} />
      )}
    </section>
  );
}
