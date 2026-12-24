import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import MuralScroll from '../components/MuralScroll';

export const metadata = {
  title: 'Our Story | Pranavam Events · Cheruthayoor Mana',
  description:
    'Meet the family team behind Pranavam Events Guruvayur, rooted in Pranavam Cheruthayoor Mana near North Nada.',
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="OUR STORY & HERITAGE"
        title={
          <>
            Old Kerala warmth.
            <br />
            <em>Thoughtful events.</em>
          </>
        }
        intro="Pranavam Events grows out of Pranavam Cheruthayoor Mana — a restored heritage family home in North Nada, Guruvayur, welcoming pilgrims and celebrating family milestones."
        image="/guruvayur-temple.jpg"
        imageAlt="Guruvayur Temple in Kerala"
      />

      <section className="story-section section-wrap">
        <div className="story-art">
          <div
            className="mural-art mural-art-story"
            role="img"
            aria-label="Kerala mural of Lord Ganesha among lotus flowers"
          />
        </div>
        <div className="story-copy">
          <div className="eyebrow eyebrow-olive">
            <i /> BORN IN CHERUTHAYOOR MANA
          </div>
          <h2>
            Carrying a heritage
            <br />
            <em>with humility &amp; joy.</em>
          </h2>
          <p style={{ color: 'var(--jaggery-soft)' }}>
            Our family belongs to one of the thirteen hereditary families associated with Guruvayur
            Temple’s traditional Keezhshanthi service. Generations of hospitality shaped how we care
            for every guest who arrives for a baby’s Choroonu, a cultural stage gathering, or a
            temple wedding.
          </p>
          <p style={{ color: 'var(--jaggery-soft)' }}>
            Pranavam Events is an independent family event management team — not part of temple
            administration. We handle all the joyful arrangements around your temple darshan in
            Malayalam, Tamil, Telugu, and English.
          </p>
          <Link className="inline-link" href="/celebrations">
            Explore Choroonu Planning <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="values-section">
        <div className="section-wrap">
          <div className="eyebrow eyebrow-light">
            <i /> THE PRANAVAM PROMISE
          </div>
          <h2>
            Tradition, wrapped in
            <br />
            <em>personal care.</em>
          </h2>
          <div className="values-grid">
            <article>
              <Heart size={26} />
              <h3>Atithi Devo Bhava</h3>
              <p>
                Every baby, parent, and grandparent is welcomed as our own family — with calm
                timing, honest pricing, and warm smiles.
              </p>
            </article>
            <article>
              <Sparkles size={26} />
              <h3>Choroonu First</h3>
              <p>
                While we manage weddings and grand stage shows, a child’s first-rice blessing is
                always our dearest specialty.
              </p>
            </article>
            <article>
              <span className="value-symbol" style={{ fontSize: 28 }}>
                ✿
              </span>
              <h3>Rooted in North Nada</h3>
              <p>
                Right beside Guruvayur Temple and our sister homestay, Pranavam Cheruthayoor Mana —
                keeping travel effortless for families.
              </p>
            </article>
          </div>
        </div>
        <MuralScroll className="values-mural" speed={-0.05}>
          <span>❋</span>
        </MuralScroll>
      </section>

      <section className="recognition section-wrap">
        <div className="recognition-seal">
          <span>KERALA</span>
          <b>✽</b>
          <small>
            TOURISM
            <br />
            SILVER HOUSE
          </small>
        </div>
        <div>
          <div className="eyebrow eyebrow-olive">
            <i /> SISTER HOMESTAY RECOGNITION
          </div>
          <h2>Stay with our family at Pranavam Homestay.</h2>
          <p style={{ color: 'var(--jaggery-soft)' }}>
            Our sister heritage property, Pranavam Homestay, is recognised as a Silver House by the
            Department of Tourism, Government of Kerala — making it easy for event guests to rest
            just minutes from the temple.
          </p>
          <a
            className="inline-link"
            href="https://www.pranavamhomestay.in"
            target="_blank"
            rel="noreferrer"
          >
            Visit pranavamhomestay.in <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
    </>
  );
}
