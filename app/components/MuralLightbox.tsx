'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import type { MuralEntry } from '../lib/murals';

interface MuralLightboxProps {
  mural: MuralEntry;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  index?: number;
  total?: number;
}

export default function MuralLightbox({
  mural,
  onClose,
  onPrev,
  onNext,
  index,
  total,
}: MuralLightboxProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const waHref = `https://wa.me/919961490035?text=${encodeURIComponent(mural.whatsappText)}`;

  return (
    <div
      className="mural-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${mural.title} mural details`}
      onClick={onClose}
    >
      <div className="mural-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close mural information"
        >
          <X size={20} />
        </button>

        <div className="mural-lightbox-split">
          <div className="mural-lightbox-media">
            {mural.isNew && <span className="mural-badge-new">BESPOKE MURAL</span>}
            <Image
              src={mural.src}
              alt={mural.alt}
              fill
              priority
              unoptimized
              sizes="(max-width: 820px) 92vw, 420px"
            />
            {onPrev && onNext && (
              <div className="lightbox-nav-bar">
                <button type="button" onClick={onPrev} aria-label="Previous mural">
                  <ChevronLeft size={18} />
                </button>
                {typeof index === 'number' && typeof total === 'number' && (
                  <span>
                    {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                )}
                <button type="button" onClick={onNext} aria-label="Next mural">
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="mural-lightbox-content">
            <span className="eyebrow eyebrow-hibiscus">
              <i /> {mural.category}
            </span>
            <h2>{mural.title}</h2>
            <p className="mural-lightbox-subtitle">{mural.subtitle}</p>

            <div className="mural-info-block">
              <small>ABOUT THIS ARTWORK</small>
              <p>{mural.story}</p>
            </div>

            <div className="mural-info-block mural-info-significance">
              <small>GURUVAYUR &amp; CELEBRATION SIGNIFICANCE</small>
              <p>{mural.significance}</p>
            </div>

            <div className="mural-lightbox-actions">
              <Link className="btn btn-leaf" href={mural.relatedHref} onClick={onClose}>
                {mural.relatedLabel} <ArrowRight size={16} />
              </Link>
              <a className="btn whatsapp-button" href={waHref} target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> Enquire
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
