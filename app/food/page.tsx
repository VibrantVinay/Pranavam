import Link from 'next/link';
import { ArrowUpRight, Leaf, Utensils } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import MuralScroll from '../components/MuralScroll';
import SadhyaLeaf from '../components/SadhyaLeaf';

export const metadata = {
  title: 'Sadhya & Palada Payasam | Pranavam Events Guruvayur',
  description:
    'Explore authentic banana-leaf Kerala Sadhya feasts and creamy Palada Payasam curated for Choroonu and Guruvayur weddings.',
};

export default function FoodPage() {
  return (
    <>
      <PageBanner
        eyebrow="FEASTS, FAITH & CREAMY PAYASAM"
        title={
          <>
            A Sadhya that feels
            <br />
            <em>like a warm hug.</em>
          </>
        }
        intro="From baby’s first sweet taste of rice and payasam to a 26-item banana-leaf feast for 250 guests, every meal we curate honours Kerala’s finest culinary warmth."
        image="/guruvayur-temple.jpg"
        imageAlt="Guruvayur Temple in Kerala"
      />

      <SadhyaLeaf />

      <section className="food-cards section-wrap">
        <article className="food-card food-card-green">
          <div className="eyebrow eyebrow-light">
            <i /> FOR THE LITTLE ONE & FAMILY
          </div>
          <h2 style={{ marginTop: 18 }}>
            Choroonu
            <br />
            <em>First-Rice Feast</em>
          </h2>
          <p>
            After the sacred temple blessing, gather your loved ones for a joyful plantain-leaf
            Sadhya crowned with velvety Palada Payasam, crunchy golden pappadam, and fragrant ghee
            parippu.
          </p>
          <div className="food-facts">
            <div>
              <b>Palada</b>
              <span>Creamy slow-cooked milk &amp; ada payasam</span>
            </div>
            <div>
              <b>26 Dishes</b>
              <span>Traditional pure vegetarian Sadhya</span>
            </div>
            <div>
              <b>Fresh Leaf</b>
              <span>Served warmly with Kerala hospitality</span>
            </div>
          </div>
          <p className="food-caveat">
            Custom mild, low-spice, or elder-friendly dishes are always available on request.
          </p>
        </article>

        <article className="food-card food-card-sand">
          <div className="eyebrow eyebrow-olive">
            <i /> FOR TEMPLE VISITORS
          </div>
          <h2 style={{ marginTop: 18 }}>
            Prasada Oottu
            <br />
            <em>Annadanam</em>
          </h2>
          <p>
            Guruvayur Temple also runs its own devotional community meal called Prasada Oottu
            (Annadanam). It is organized independently by Guruvayur Devaswom and is separate from
            private Choroonu &amp; wedding feasts arranged by Pranavam Events.
          </p>
          <div className="food-highlight">
            <Leaf size={20} />
            <span>
              <b style={{ display: 'block', marginBottom: 4 }}>Pure Sattvic Tradition</b>
              <small style={{ color: 'var(--muted)' }}>
                Confirm everyday Annadanam timings and special festival notices directly with the
                Devaswom before travel.
              </small>
            </span>
          </div>
          <div className="food-highlight">
            <Utensils size={20} />
            <span>
              <b style={{ display: 'block', marginBottom: 4 }}>Private Sadhya Bookings</b>
              <small style={{ color: 'var(--muted)' }}>
                For private family lunches and wedding feasts from 25 to 250+ guests, message
                Pranavam Events on WhatsApp.
              </small>
            </span>
          </div>
        </article>
      </section>

      <section className="food-guide">
        <div className="section-wrap food-guide-grid">
          <div>
            <div className="eyebrow eyebrow-light">
              <i /> PLAN YOUR FEAST
            </div>
            <h2>
              Before you sit down
              <br />
              <em>to the leaf.</em>
            </h2>
            <p style={{ color: 'rgba(255,247,232,0.85)', maxWidth: 480 }}>
              Tell us your preferred payasam varieties (Palada, Ada Pradhaman, Parippu, or Chakka
              Pradhaman), guest count, and seating time after temple darshan.
            </p>
            <Link className="btn btn-kasavu" href="/contact" style={{ marginTop: 14 }}>
              Customize Your Menu <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="food-checklist">
            <div>
              <span>01</span>
              <p>Choose classic 18-dish or grand 26-dish Kerala Sadhya.</p>
            </div>
            <div>
              <span>02</span>
              <p>Add extra creamy Palada Payasam or Ada Pradhaman servings.</p>
            </div>
            <div>
              <span>03</span>
              <p>Request spice-free portions or infant/toddler-friendly bowls.</p>
            </div>
            <div>
              <span>04</span>
              <p>Coordinate welcome drinks (tender coconut, buttermilk) on arrival.</p>
            </div>
          </div>
        </div>
        <MuralScroll className="food-mural" speed={0.07}>
          <span>❋</span>
        </MuralScroll>
      </section>
    </>
  );
}
