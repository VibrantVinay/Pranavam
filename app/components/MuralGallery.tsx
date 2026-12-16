'use client';

import Image from 'next/image';
import MuralScroll from './MuralScroll';

const murals = [
  { src: '/mural-krishna-flute.jpg', alt: 'Original Kerala mural of Krishna playing the flute beneath a flowering tree', title: 'Krishna · the forest flute' },
  { src: '/mural-saraswati.jpg', alt: 'Original Kerala mural of Goddess Saraswati with her veena', title: 'Saraswati · music and learning' },
  { src: '/mural-shiva-nataraja.jpg', alt: 'Original Kerala mural of Shiva dancing as Nataraja', title: 'Shiva · the cosmic dance' },
  { src: '/mural-lakshmi.jpg', alt: 'Original Kerala mural of Goddess Lakshmi seated on a lotus', title: 'Lakshmi · the lotus blessing' },
  { src: '/mural-kerala-musicians.jpg', alt: 'Original Kerala mural of traditional dancers and musicians', title: 'Kerala · music and movement' },
];

export default function MuralGallery() {
  return <section className="mural-gallery" aria-labelledby="mural-gallery-title">
    <div className="mural-gallery-heading"><div className="eyebrow eyebrow-olive"><i/> PAINTED IN A KERALA SPIRIT</div><h2 id="mural-gallery-title">Stories in colour.<br/><em>Made to stay with you.</em></h2><p>Original mural-inspired illustrations, created for Pranavam and the stories we carry from home.</p></div>
    <div className="mural-gallery-track">{murals.map((mural, index) => <MuralScroll key={mural.src} className={`mural-tile mural-tile-${index + 1}`} speed={index % 2 ? -0.045 : 0.045}>
      <figure><div className="mural-tile-image"><Image src={mural.src} alt={mural.alt} fill sizes="(max-width: 650px) 70vw, 22vw" /></div><figcaption><span>PRANAVAM MURAL STUDY · 0{index + 1}</span><b>{mural.title}</b></figcaption></figure>
    </MuralScroll>)}</div>
  </section>;
}
