import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Home as HomeIcon, MessageCircle, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { HOMESTAY_URL } from '../lib/murals';

export const metadata = {
  title: 'Events in Guruvayur | Choroonu, Stage Shows, Weddings & Sadhya',
  description:
    'Explore all event management services offered by Pranavam Events in Guruvayur: Choroonu celebrations, classical stage shows, temple weddings, and Sadhya feasts.',
};

const eventDetails = [
  {
    id: 'choroonu',
    badge: '#1 MOST LOVED · PRIORITY FOCUS',
    title: 'Choroonu (Annaprasham)',
    multi: 'ചോറൂണ് · சோறூணு · అన్నప్రాశన',
    image: '/mural-choroonu.jpg',
    imageAlt: 'Bespoke Kerala mural depicting the Choroonu first-rice ceremony',
    summary:
      'Our dearest specialty. Complete family event coordination around your baby’s Guruvayur first-rice ritual, crafted for 20 to 250+ loved ones.',
    inclusions: [
      'Air-conditioned venue & North Nada timing coordination',
      'Jasmine garlands, kasavu draping & lit brass nilavilakku decor',
      'Authentic banana-leaf Sadhya with creamy Palada Payasam',
      'Candid heirloom photo & video across three generations',
      'Optional family stay at Pranavam Cheruthayoor Mana',
    ],
    ctaLabel: 'Full Choroonu Guide',
    ctaHref: '/celebrations',
    featured: true,
  },
  {
    id: 'stage',
    badge: 'LIVE CULTURE & ART',
    title: 'Stage Programs & Cultural Shows',
    multi: 'സ്റ്റേജ് പ്രോഗ്രാമുകൾ · மேடை நிகழ்ச்சி · వేదిక కార్యక్రమాలు',
    image: '/mural-kerala-musicians.jpg',
    imageAlt: 'Kerala mural of traditional temple performers playing chenda and ilathalam',
    summary:
      'Bring authentic Kerala music, dance, and temple percussion to your Choroonu reception, wedding evening, or cultural gathering in Guruvayur.',
    inclusions: [
      'Mohiniyattam, Bharatanatyam & Kathakali showcases',
      'Chenda Melam, Panchavadyam & Nadaswaram ensembles',
      'Carnatic vocal, flute & classical instrumental recitals',
      'Floral stage backdrop, warm ambient lighting & pro sound',
    ],
    ctaLabel: 'Book a Stage Show',
    ctaHref: '/contact',
  },
  {
    id: 'weddings',
    badge: 'TRADITIONAL KALYANAM',
    title: 'Guruvayur Weddings',
    multi: 'കല്യാണം · திருமணம் · వివాహం',
    image: '/mural-wedding-kalyanam.jpg',
    imageAlt: 'Bespoke Kerala mural of a traditional Guruvayur wedding couple in kasavu silk',
    summary:
      'Warm, effortless Kerala temple wedding coordination near North Nada, uniting timeless elegance with family comfort.',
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
    imageAlt: 'Bespoke Kerala mural of an emerald banana leaf Sadhya feast with Palada Payasam',
    summary:
      'Namakaranam, Noolukettu, Vidyarambham, Thulabharam family lunches, and celebratory banana-leaf feasts served with love.',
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
        eyebrow="ALL SERVICES · GURUVAYUR"
        title={
          <>
            Every milestone,
            <br />
            <em>warmly orchestrated.</em>
          </>
        }
        intro="From Choroonu mornings (our #1 focus) to classical stage programs, Guruvayur weddings, and banana-leaf Sadhya feasts. Browse every service we manage."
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
                    <Link className="btn btn-leaf" href={item.ctaHref}>
                      {item.ctaLabel} <ArrowRight size={15} />
                    </Link>
                    <a className="btn whatsapp-button" href={waUrl} target="_blank" rel="noreferrer">
                      <MessageCircle size={15} /> WhatsApp Enquiry
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="stay-cta">
        <div className="eyebrow eyebrow-cream">
          <i /> PAIR YOUR EVENT WITH A HERITAGE STAY
        </div>
        <h2>Need rooms near North Nada?</h2>
        <p style={{ color: 'rgba(255,247,232,0.88)', maxWidth: 560, margin: '0 auto' }}>
          Book our sister four-bedroom heritage property, Pranavam Cheruthayoor Mana, right near
          Guruvayur Temple for your visiting family.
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
