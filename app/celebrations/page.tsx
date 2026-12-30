import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Baby, CalendarDays, Check, HeartHandshake, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import MuralScroll from '../components/MuralScroll';
import TempleAssistance from '../components/TempleAssistance';

export const metadata = {
  title: 'Choroonu (Annaprasham) Event Management | Pranavam Events Guruvayur',
  description:
    'Complete family event management for Choroonu (ചോറൂണ് · சோறூணு · అన్నప్రాశన) in Guruvayur: venues, Sadhya, Palada Payasam, floral decor, photography, and stage shows.',
};

export default function CelebrationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="#1 SPECIALTY · ചോറൂണ് · சோறூணு · అన్నప్రాశన"
        title={
          <>
            A baby’s first taste.
            <br />
            <em>Celebrated in gold.</em>
          </>
        }
        intro="More than weddings, Choroonu is the heart of Pranavam Events. We orchestrate every warm detail around your child’s Guruvayur temple blessing so three generations simply smile."
        image="/guruvayur-temple.jpg"
        imageAlt="Guruvayur Temple courtyard"
      />

      <section className="guide-intro section-wrap">
        <div>
          <div className="eyebrow eyebrow-hibiscus">
            <i /> THE SACRED MILESTONE
          </div>
          <h2>
            What makes Guruvayur
            <br />
            <em>Choroonu timeless?</em>
          </h2>
        </div>
        <div className="guide-body">
          <p>
            Choroonu (Annaprasham) celebrates a baby’s very first taste of solid food: tender rice
            and sweet payasam offered before Guruvayurappan. Families travel from Kerala, Tamil Nadu,
            Andhra, Telangana, and around the globe for this single luminous morning.
          </p>
          <p>
            While Guruvayur Devaswom performs the sacred temple ritual, Pranavam Events manages
            everything around it: floral halls, brass nilavilakku welcoming setups, seating for
            grandparents, candid heirloom photography, classical background music, a grand banana
            leaf Sadhya feast with Palada Payasam, and comfortable homestay suites nearby.
          </p>
          <Link className="text-link-dark" href="/contact">
            Reserve your Choroonu date <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="steps-section">
        <div className="section-wrap">
          <div className="eyebrow eyebrow-light">
            <i /> EFFORTLESS PLANNING
          </div>
          <h2>
            Three joyful steps
            <br />
            <em>to a serene celebration.</em>
          </h2>
          <div className="steps-grid">
            <article>
              <span className="step-icon">
                <CalendarDays size={26} />
              </span>
              <small>01 / LOCK YOUR TEMPLE MORNING</small>
              <h3>Confirm the auspicious date</h3>
              <p>
                Check available Choroonu token timings directly with Guruvayur Devaswom, then share
                your date and guest count with Pranavam Events on WhatsApp.
              </p>
              <a href="https://guruvayurdevaswom.in/" target="_blank" rel="noreferrer">
                Guruvayur Devaswom <ArrowUpRight size={13} />
              </a>
            </article>
            <article>
              <span className="step-icon">
                <Baby size={26} />
              </span>
              <small>02 / TAILOR THE CELEBRATION</small>
              <h3>Choose decor, feast & music</h3>
              <p>
                Pick your banana-leaf Sadhya menu with creamy Palada Payasam, jasmine & brass
                vilakku styling, classical Nadaswaram or stage shows, and family photography.
              </p>
              <span className="step-note">
                <Check size={14} /> Support in Malayalam, Tamil, Telugu & English.
              </span>
            </article>
            <article>
              <span className="step-icon">
                <HeartHandshake size={26} />
              </span>
              <small>03 / ARRIVE & TREASURE</small>
              <h3>Celebrate with zero stress</h3>
              <p>
                Walk straight from darshan into a welcoming, air-conditioned venue filled with the
                scent of fresh jasmine, warm lamps, and steaming Sadhya.
              </p>
              <Link href="/stay">
                See Pranavam Homestay <ArrowRight size={14} />
              </Link>
            </article>
          </div>
        </div>
        <MuralScroll className="steps-mural" speed={-0.06}>
          <span>❁</span>
        </MuralScroll>
      </section>

      <section className="family-note section-wrap">
        <div className="family-note-art">
          <div className="mural-art" role="img" aria-label="Bespoke Kerala mural of Choroonu ceremony" />
          <span>CHOROONU · FIRST RICE</span>
        </div>
        <div className="family-note-copy">
          <div className="eyebrow eyebrow-olive">
            <i /> FROM INTIMATE TO GRAND
          </div>
          <h2>For the baby, the grandparents, and everyone who came along.</h2>
          <p>
            Whether you are hosting 20 close relatives or a joyful 250-guest feast with classical
            stage performances, we coordinate separate halls, catering teams, seating, parking, and
            accommodation seamlessly.
          </p>
          <div className="group-callout">
            <span>EVENT & FEAST CAPACITY</span>
            <b>20 to 250+ Guests</b>
            <small>
              Dedicated event halls, Sadhya catering, stage lighting & optional Pranavam Homestay
              stays coordinated per your guest list.
            </small>
          </div>
          <Link className="btn btn-leaf" href="/contact">
            <Sparkles size={16} /> Plan Your Choroonu Now
          </Link>
        </div>
      </section>

      <TempleAssistance />

      <section className="faq-section section-wrap">
        <div className="faq-heading">
          <div className="eyebrow eyebrow-olive">
            <i /> GOOD TO KNOW
          </div>
          <h2>Common questions from families.</h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>
              Does Pranavam Events conduct the temple ritual itself? <span>+</span>
            </summary>
            <p>
              No. The sacred ritual inside Guruvayur Temple is conducted exclusively by Guruvayur
              Devaswom. Pranavam Events coordinates everything before and after: venues, Sadhya
              feasts, floral decor, photography, classical stage programs, and family stays.
            </p>
          </details>
          <details>
            <summary>
              Do you assist Tamil and Telugu speaking families? <span>+</span>
            </summary>
            <p>
              Yes! Many families visit Guruvayur from Tamil Nadu, Andhra Pradesh, and Telangana. Our
              team happily coordinates in Malayalam, Tamil, Telugu, and English.
            </p>
          </details>
          <details>
            <summary>
              Can we add a classical stage program or Chenda Melam? <span>+</span>
            </summary>
            <p>
              Absolutely, from soothing Carnatic vocals and Mohiniyattam recitals to vibrant
              Chenda Melam welcomes, sound systems, and floral stage backdrops.
            </p>
          </details>
          <details>
            <summary>
              What food is served in your Choroonu Sadhya? <span>+</span>
            </summary>
            <p>
              Explore our <Link href="/food">Sadhya &amp; Payasam guide</Link> to see the authentic
              banana-leaf spread topped with slow-simmered creamy Palada Payasam.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
