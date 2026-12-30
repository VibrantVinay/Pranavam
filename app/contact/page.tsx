import Image from 'next/image';
import { ArrowUpRight, Clock3, Home as HomeIcon, MapPin, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ContactForm from './ContactForm';
import TempleAssistance from '../components/TempleAssistance';
import { HOMESTAY_URL } from '../lib/murals';

export const metadata = {
  title: 'Book Your Event | Pranavam Events Guruvayur',
  description:
    'Book Choroonu celebrations, classical stage shows, Sadhya feasts, and Guruvayur weddings with Pranavam Events in North Nada.',
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="PLAN WITH PRANAVAM EVENTS"
        title={
          <>
            Tell us about
            <br />
            <em>your celebration.</em>
          </>
        }
        intro="Choroonu (ചോറൂണ് · சோறூணு · అన్నప్రాశన), stage programs, Sadhya feasts, or weddings in Guruvayur. Our family team is here in four languages."
        image="/guruvayur-temple.jpg"
        imageAlt="Guruvayur temple courtyard"
      />
      <section className="contact-page section-wrap">
        <div className="contact-info">
          <div className="eyebrow eyebrow-olive">
            <i /> COME SAY NAMASKARAM
          </div>
          <h2>
            Pranavam Events
            <br />
            <em>Guruvayur</em>
          </h2>
          <p style={{ color: 'var(--jaggery-soft)' }}>
            Perumpilavil Road, North Nada
            <br />
            Guruvayur, Kerala 680101
          </p>

          <a className="contact-info-row" href="tel:+919961490035">
            <Phone size={19} />
            <span>
              <small>CALL OR WHATSAPP</small>
              <b>+91 99614 90035</b>
            </span>
            <ArrowUpRight size={15} />
          </a>

          <a className="contact-info-row" href="mailto:cheruthayoorunnikrishnan@gmail.com">
            <span className="contact-info-icon" style={{ fontSize: 18, fontWeight: 700 }}>
              @
            </span>
            <span>
              <small>EMAIL US</small>
              <b>cheruthayoorunnikrishnan@gmail.com</b>
            </span>
            <ArrowUpRight size={15} />
          </a>

          <div className="contact-info-row">
            <Clock3 size={19} />
            <span>
              <small>LANGUAGES WE SPEAK</small>
              <b>Malayalam · Tamil · Telugu · English</b>
            </span>
          </div>

          <a
            className="map-card"
            href="https://maps.app.goo.gl/hokNZCzmRWJmoHtv5"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={19} />
            <span>
              <small>FIND US NEAR NORTH NADA</small>
              <b>Open Pranavam in Google Maps</b>
            </span>
            <ArrowUpRight size={15} />
          </a>

          <div className="homestay-booking-box">
            <div className="homestay-booking-logo">
              <span className="logo-badge-inner">
                <Image
                  src="/pranavam-homestay-logo.png"
                  alt="Pranavam Home Stay logo"
                  fill
                  unoptimized
                  sizes="60px"
                />
              </span>
            </div>
            <span className="eyebrow eyebrow-leaf">
              <i /> STAY AT OUR SISTER PROPERTY
            </span>
            <h3>Need rooms for your family?</h3>
            <p>
              Book our 4-bedroom heritage apartment at Pranavam Cheruthayoor Mana in North Nada,
              right beside Guruvayur Temple.
            </p>
            <a className="btn btn-kasavu" href={HOMESTAY_URL} target="_blank" rel="noreferrer">
              <HomeIcon size={16} /> Book Pranavam Homestay <ArrowUpRight size={15} />
            </a>
          </div>

          <p className="contact-small">
            Located about 1.4 km from Guruvayur Railway Station.
          </p>
        </div>

        <div className="contact-form-card">
          <div className="eyebrow eyebrow-hibiscus">
            <i /> QUICK WHATSAPP BOOKING
          </div>
          <h2>Plan your Choroonu or Event.</h2>
          <ContactForm />
        </div>
      </section>

      <TempleAssistance />

      <section className="temple-contact-note">
        <div className="eyebrow eyebrow-light">
          <i /> TEMPLE SERVICES NOTE
        </div>
        <p>
          For official temple Choroonu tokens, Annadanam, darshan timings, and temple offerings,
          please confirm directly with Guruvayur Devaswom. Pranavam Events handles all surrounding
          event coordination, venues, Sadhya feasts, stage programs, decor, photography, and family
          hospitality.
        </p>
        <a href="https://guruvayurdevaswom.in/" target="_blank" rel="noreferrer">
          Visit Guruvayur Devaswom <ArrowUpRight size={14} />
        </a>
      </section>
    </>
  );
}
