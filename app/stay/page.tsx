import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, BedDouble, CarFront, CookingPot, Home as HomeIcon, Wifi } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import MuralScroll from '../components/MuralScroll';
import TempleAssistance from '../components/TempleAssistance';
import { HOMESTAY_URL } from '../lib/murals';

export const metadata = {
  title: 'Guest Stay Near Guruvayur Temple | Pranavam Events & Homestay',
  description:
    'Combine your Choroonu or Guruvayur event with a peaceful stay at Pranavam Cheruthayoor Mana, our sister four-bedroom heritage homestay in North Nada.',
};

export default function StayPage() {
  return (
    <>
      <PageBanner
        eyebrow="SISTER PROPERTY · GUEST ACCOMMODATION"
        title={
          <>
            Rest close
            <br />
            <em>to your celebration.</em>
          </>
        }
        intro="Travelling for a Choroonu, stage program, or wedding? Host your family comfortably at our sister heritage homestay in North Nada, Guruvayur."
        image="/guruvayur-temple.jpg"
        imageAlt="Guruvayur Temple in Kerala"
      />

      <section className="stay-intro section-wrap">
        <div className="homestay-logo-banner">
          <span className="logo-badge-inner">
            <Image
              src="/pranavam-homestay-logo.png"
              alt="Pranavam Home Stay official gold logo"
              fill
              unoptimized
              sizes="92px"
            />
          </span>
        </div>
        <div className="eyebrow eyebrow-olive">
          <i /> PRANAVAM CHERUTHAYOOR MANA
        </div>
        <h2>
          Heritage outside.
          <br />
          <em>Everyday ease inside.</em>
        </h2>
        <p style={{ color: 'var(--jaggery-soft)', maxWidth: 660, margin: '0 auto' }}>
          The four-bedroom deluxe heritage apartment is ideal for parents, grandparents, and baby
          routines before and after your temple ceremony or event.
        </p>
        <div className="stay-stats">
          <div>
            <b>4</b>
            <span>BEDROOMS</span>
          </div>
          <div>
            <b>15</b>
            <span>GUESTS MAX</span>
          </div>
          <div>
            <b>232</b>
            <span>SQ. METRES</span>
          </div>
        </div>
        <div className="cta-row" style={{ marginTop: 32 }}>
          <a className="btn btn-kasavu" href={HOMESTAY_URL} target="_blank" rel="noreferrer">
            <HomeIcon size={17} /> Book Pranavam Homestay <ArrowUpRight size={15} />
          </a>
          <Link className="btn btn-cream-outline" href="/contact">
            Bundle with an Event <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="amenities-section">
        <div className="section-wrap">
          <div className="eyebrow eyebrow-light">
            <i /> THOUGHTFUL COMFORTS
          </div>
          <h2>
            Settle in.
            <br />
            <em>Take your time.</em>
          </h2>
          <div className="amenities-grid">
            <article>
              <BedDouble size={26} />
              <h3>Four bedrooms</h3>
              <p>A spacious 232 m² heritage apartment for up to 15 guests to stay together.</p>
            </article>
            <article>
              <Wifi size={26} />
              <h3>Modern comforts</h3>
              <p>Air conditioning, high-speed Wi-Fi, flat-screen TV, and a serene balcony.</p>
            </article>
            <article>
              <CookingPot size={26} />
              <h3>Private kitchen</h3>
              <p>Warm milk, prepare baby food, and keep family routines relaxed anytime.</p>
            </article>
            <article>
              <CarFront size={26} />
              <h3>Close to everything</h3>
              <p>In North Nada near Guruvayur Temple and 1.4 km from the railway station.</p>
            </article>
          </div>
        </div>
        <MuralScroll className="amenities-mural" speed={0.07}>
          <span>✿</span>
        </MuralScroll>
      </section>

      <TempleAssistance />

      <section className="stay-cta">
        <div className="eyebrow eyebrow-cream">
          <i /> STAY &amp; CELEBRATE TOGETHER
        </div>
        <h2>Bundle your event &amp; stay.</h2>
        <p style={{ color: 'rgba(255,247,232,0.85)', maxWidth: 520, margin: '0 auto' }}>
          Ask us about homestay availability alongside your Choroonu hall, Sadhya feast, or wedding
          coordination. For larger groups, we also arrange nearby partner stays.
        </p>
        <div className="cta-row">
          <a
            className="btn btn-kasavu"
            href={HOMESTAY_URL}
            target="_blank"
            rel="noreferrer"
          >
            <HomeIcon size={16} /> Book Pranavam Homestay <ArrowUpRight size={15} />
          </a>
          <Link className="btn btn-cream-outline" href="/contact">
            Enquire for Event Bundle <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
