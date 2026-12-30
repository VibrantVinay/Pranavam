'use client';

import { ArrowUpRight, HeartHandshake, MessageCircle } from 'lucide-react';
import { HOMESTAY_URL } from '../lib/murals';

export default function TempleAssistance({ compact = false }: { compact?: boolean }) {
  const waHref = `https://wa.me/919961490035?text=${encodeURIComponent(
    'Namaskaram! We would like guidance on Guruvayur Temple booking procedures (Choroonu / Marriage / Darshan).'
  )}`;

  return (
    <section className={compact ? 'temple-assist-inline' : 'section-wrap'} id="temple-assistance">
      <div className="temple-assist-card">
        <div className="temple-assist-icon" aria-hidden="true">
          <HeartHandshake size={26} />
        </div>
        <div className="temple-assist-body">
          <span className="eyebrow eyebrow-leaf">
            <i /> FREE COURTESY FOR OUR GUESTS
          </span>
          <h3>Guruvayur Temple Assistance</h3>
          <p className="temple-assist-q">
            Planning a wedding or Choroonu at Guruvayur Temple?
          </p>
          <p>
            Pranavam Homestay is happy to assist our guests with the temple booking procedures,
            including marriage and Choroonu bookings, subject to Devaswom rules and availability.
          </p>
          <p className="temple-assist-courtesy">
            We provide this assistance free of charge as a courtesy to our guests.
          </p>
          <div className="cta-cluster" style={{ marginTop: 18 }}>
            <a className="btn whatsapp-button" href={waHref} target="_blank" rel="noreferrer">
              <MessageCircle size={16} /> Ask on WhatsApp
            </a>
            <a className="inline-link" href={HOMESTAY_URL} target="_blank" rel="noreferrer">
              Book Pranavam Homestay <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
