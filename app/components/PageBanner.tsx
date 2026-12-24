'use client';

import Image from 'next/image';
import MuralScroll from './MuralScroll';

export default function PageBanner({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="page-banner" id="top">
      <Image
        className="page-banner-image"
        src={image || '/mural-hero-banner.jpg'}
        alt={imageAlt || 'Traditional Guruvayur Kerala mural artwork'}
        fill
        priority
        sizes="100vw"
      />
      <MuralScroll className="banner-mural" speed={0.08}>
        <span>✿</span>
      </MuralScroll>
      <div className="page-banner-copy">
        <div className="eyebrow eyebrow-light">
          <i /> {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}
