import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Home as HomeIcon } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import MuralGallery from '../components/MuralGallery';
import { HOMESTAY_URL } from '../lib/murals';

export const metadata = {
  title: 'Kerala Mural Gallery & Stories | Pranavam Events Guruvayur',
  description:
    'Explore all 10 Kerala temple-style murals curated for Pranavam Events Guruvayur. Click any mural to read its story and celebration significance.',
};

export default function MuralsPage() {
  return (
    <>
      <PageBanner
        eyebrow="GURUVAYUR MURAL ARCHIVE · 10 ARTWORKS"
        title={
          <>
            Every mural tells
            <br />
            <em>a living story.</em>
          </>
        }
        intro="Click any painting below to open its full-screen artwork, mineral-pigment story, and connection to Choroonu, Sadhya feasts, classical stage shows, and Guruvayur weddings."
        image="/mural-hero-banner.jpg"
        imageAlt="Panoramic Kerala mural banner"
      />

      <MuralGallery showAll />

      <section className="stay-cta">
        <div className="eyebrow eyebrow-cream">
          <i /> CELEBRATE &amp; STAY IN GURUVAYUR
        </div>
        <h2>Bring these traditions to life.</h2>
        <p style={{ color: 'rgba(255,247,232,0.88)', maxWidth: 560, margin: '0 auto' }}>
          Plan your Choroonu, cultural stage program, Sadhya feast, or family stay right beside
          North Nada.
        </p>
        <div className="cta-row">
          <Link className="btn btn-kasavu" href="/contact">
            Plan Your Event <ArrowRight size={15} />
          </Link>
          <a className="btn btn-cream-outline" href={HOMESTAY_URL} target="_blank" rel="noreferrer">
            <HomeIcon size={16} /> Book Pranavam Homestay <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    </>
  );
}
