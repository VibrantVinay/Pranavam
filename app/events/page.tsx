import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Home as HomeIcon, MessageCircle, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import TempleAssistance from '../components/TempleAssistance';
import { HOMESTAY_URL } from '../lib/murals';

export const metadata = {
  title: 'Events in Guruvayur | Choroonu, Saptaha Vayana, Concerts & Weddings',
  description:
    'Complete Guruvayur event management by our hereditary Keezhshanthi family: Choroonu, 7-day private Saptaha Vayana, classical concerts & stage programs, weddings, and Sadhya feasts.',
};

const eventDetails = [
  {
    id: 'choroonu',
    badge: '#1 SPECIALTY · CHOROONU',
    title: 'Choroonu (Annaprasham)',
    multi: 'ചോറൂണ് · சோறூணு · అన్నప్రాశన',
    image: '/mural-choroonu.jpg',
    imageAlt: 'Choroonu first-rice blessing illustration',
    summary:
      'Our dearest specialty. Complete family coordination around your baby’s Guruvayur first-rice ritual, tailored smoothly to your guest count.',
    inclusions: [
      'Air-conditioned venue & North Nada timing coordination',
      'Jasmine garlands, kasavu draping & lit brass nilavilakku decor',
      'Authentic banana-leaf Sadhya with creamy Palada Payasam',
      'Candid photo & video across three generations',
      'Optional family stay at Pranavam Homestay',
    ],
    ctaLabel: 'Full Choroonu Guide',
    ctaHref: '/celebrations',
    featured: true,
  },
  {
    id: 'saptaha',
    badge: 'SPECIAL 7-DAY PROGRAM',
    title: 'Saptaha Vayana (Bhagavatham & Narayaneeyam)',
    multi: 'സപ്താഹ വായന · 7 to 8 Days Private Spiritual Reading',
    image: '/mural-shiva-nataraja.jpg',
    imageAlt: 'Saraswati with veena and sacred palm-leaf manuscripts',
    summary:
      'Host a peaceful, private 7 to 8 day Saptaha Vayana in Guruvayur exclusively for your invited family and devotees. Unlike crowded public hall queues, everyone listens in calm comfort while we manage daily logistics.',
    inclusions: [
      'Private auditorium & comfortable seating scaled to your group requirement',
      'Dedicated dais, sacred reading setup & clear sound system',
      'Daily 4-time fresh sattvic meals (breakfast, lunch, tea & dinner)',
      'Stay coordination at Pranavam Homestay & nearby trusted properties',
      'Paced temple darshan assistance across your 7-day stay',
    ],
    ctaLabel: 'Plan Saptaha Vayana',
    ctaHref: '/contact',
    featured: true,
  },
  {
    id: 'stage',
    badge: 'CONCERTS, DANCE & STAGE',
    title: 'Stage Programs & Classical Concerts',
    multi: 'Carnatic Concerts · Devotional Bhajans · Dance · Chenda Melam',
    image: '/mural-kerala-musicians.jpg',
    imageAlt: 'Traditional Kerala temple performers playing chenda and ilathalam',
    summary:
      'Looking to organize a concert or stage performance in Guruvayur? We handle artist coordination, staging, floral backdrops, sound engineering, and warm lighting from start to finish.',
    inclusions: [
      'Carnatic vocal, flute, veena concerts & devotional bhajan evenings',
      'Mohiniyattam, Bharatanatyam & Kathakali dance recitals',
      'Chenda Melam, Panchavadyam & Nadaswaram ensembles',
      'Stage backdrop decor, ambient lighting, mics & audio setup',
    ],
    ctaLabel: 'Book a Concert / Stage Show',
    ctaHref: '/contact',
  },
  {
    id: 'weddings',
    badge: 'TRADITIONAL KALYANAM',
    title: 'Guruvayur Weddings',
    multi: 'കല്യാണം · திருமணம் · వివాహం',
    image: '/mural-wedding-kalyanam.jpg',
    imageAlt: 'Traditional Guruvayur wedding couple in kasavu silk',
    summary:
      'Warm Kerala temple wedding coordination near North Nada, uniting timeless kasavu elegance with smooth family hospitality.',
    inclusions: [
      'Kasavu-and-jasmine floral mandapam & aisle styling',
      'Traditional Thalappoli welcome procession & lamps',
      'Guest hospitality, transfers & nearby homestay bundles',
      'Grand 26-dish Kalyana Sadhya with dual payasams',
    ],
    ctaLabel: 'Plan Your Wedding',
    ctaHref: '/contact',
  },
  {
    id: 'sadhya',
    badge: 'FEASTS & FAMILY RITUALS',
    title: 'Sadhya & Temple-Town Gatherings',
    multi: 'സദ്യ · விருந்து · సద్య విందు',
    image: '/mural-sadhya-feast.jpg',
    imageAlt: 'Emerald banana leaf Sadhya feast with Palada Payasam',
    summary:
      'Namakaranam, Noolukettu, Vidyarambham, Thulabharam family lunches, and celebratory banana-leaf feasts served with warmth.',
    inclusions: [
      'Classic 18-dish or grand 26-dish pure vegetarian Sadhya',
      'Slow-simmered Palada Payasam & Ada Pradhaman',
      'Mild, infant-friendly & elder-friendly dining options',
      'Welcome tender coconut & spiced buttermilk counters',
    ],
    ctaLabel: 'Explore Sadhya Menu',
    ctaHref: '/food',
  },
];

export default function EventsPage() {
  return (
    <>
      <PageBanner
        eyebrow="ALL EVENTS · KEEZHSHANTHI FAMILY"
        title={
          <>
            Every milestone,
            <br />
            <em>warmly orchestrated.</em>
          </>
        }
        intro="Choroonu celebrations, 7-day private Saptaha Vayana readings, classical concerts and stage shows, Guruvayur weddings, and banana-leaf Sadhya feasts."
        image="/guruvayur-temple.jpg"
        imageAlt="Guruvayur Temple courtyard"
      />

      <section className="section-wrap">
        <div className="events-detail-stack">
          {eventDetails.map((item) => {
            const waUrl = `https://wa.me/919961490035?text=${encodeURIComponent(
              `Namaskaram Pranavam Events! We would like details for ${item.title} in Guruvayur.`
            )}`;
            return (
              <article
                key={item.id}
                id={item.id}
                className={item.featured ? 'event-detail-card featured' : 'event-detail-card'}
              >
                <div className="event-detail-media">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 860px) 92vw, 38vw"
                  />
                </div>
                <div className="event-detail-body">
                  <span className={item.featured ? 'eyebrow eyebrow-hibiscus' : 'eyebrow eyebrow-olive'}>
                    <i /> {item.badge}
                  </span>
                  <h2>{item.title}</h2>
                  <p className="multi-sub">{item.multi}</p>
                  <p className="event-detail-summary">{item.summary}</p>
                  <ul className="event-inclusions">
                    {item.inclusions.map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>
                  <div className="cta-cluster">
                    <a className="btn whatsapp-button" href={waUrl} target="_blank" rel="noreferrer">
                      <MessageCircle size={15} /> WhatsApp Enquiry
                    </a>
                    <Link className="btn btn-leaf" href={item.ctaHref}>
                      {item.ctaLabel} <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <TempleAssistance />

      <section className="stay-cta">
        <div className="eyebrow eyebrow-cream">
          <i /> PAIR YOUR EVENT WITH A HERITAGE STAY
        </div>
        <h2>Need rooms near North Nada?</h2>
        <p style={{ color: 'rgba(255,247,232,0.88)', maxWidth: 560, margin: '0 auto' }}>
          Book our sister four-bedroom heritage property, Pranavam Homestay, right near Guruvayur
          Temple for your visiting family or Saptaha group.
        </p>
        <div className="cta-row">
          <a className="btn btn-kasavu" href={HOMESTAY_URL} target="_blank" rel="noreferrer">
            <HomeIcon size={16} /> Book Pranavam Homestay <ArrowUpRight size={15} />
          </a>
          <Link className="btn btn-cream-outline" href="/stay">
            <Sparkles size={15} /> Homestay Details
          </Link>
        </div>
      </section>
    </>
  );
}
