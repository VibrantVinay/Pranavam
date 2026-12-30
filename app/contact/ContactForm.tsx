'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';

const addonOptions = [
  'Choroonu Celebration',
  'Saptaha Vayana (7-Day Reading)',
  'Sadhya & Palada Payasam',
  'Classical Concert / Stage Program',
  'Floral & Vilakku Decor',
  'Photo & Video',
  'Wedding (Kalyanam)',
  'Homestay Rooms (Pranavam Mana)',
];

export default function ContactForm() {
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<string[]>([
    'Choroonu Celebration',
    'Sadhya & Palada Payasam',
  ]);

  function toggleAddon(label: string) {
    setSelected((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  }

  function sendWhatsApp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const message = [
      '*Pranavam Events Guruvayur · Event Enquiry*',
      '',
      `Name: ${values.get('name')}`,
      `Phone: ${values.get('phone')}`,
      `Preferred Language: ${values.get('language')}`,
      `Primary Event: ${values.get('eventType')}`,
      `Preferred Date: ${values.get('eventDate')}`,
      `Estimated Guests: ${values.get('guests')}`,
      `Services Needed: ${selected.length ? selected.join(', ') : 'Please advise'}`,
      '',
      `Notes: ${values.get('message') || 'Please share available packages and rates.'}`,
      '',
      'Kindly confirm availability and details.',
    ].join('\n');

    window.open(
      `https://wa.me/919961490035?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setReady(true);
  }

  return (
    <form className="enquiry-form" onSubmit={sendWhatsApp}>
      <div className="form-split">
        <label>
          Your name
          <input name="name" autoComplete="name" required placeholder="Full name" />
        </label>
        <label>
          Phone / WhatsApp
          <input name="phone" type="tel" autoComplete="tel" required placeholder="+91 99614 00000" />
        </label>
      </div>

      <div className="form-split">
        <label>
          Primary celebration
          <select name="eventType" defaultValue="Choroonu (Annaprasham)">
            <option>Choroonu (Annaprasham)</option>
            <option>Saptaha Vayana (7-Day Private Reading)</option>
            <option>Classical Concert / Stage Program</option>
            <option>Guruvayur Wedding (Kalyanam)</option>
            <option>Sadhya Feast / Catering</option>
            <option>Namakaranam / Noolukettu</option>
            <option>Family Pilgrimage &amp; Stay</option>
          </select>
        </label>
        <label>
          Preferred language
          <select name="language" defaultValue="English">
            <option>English</option>
            <option>മലയാളം (Malayalam)</option>
            <option>தமிழ் (Tamil)</option>
            <option>తెలుగు (Telugu)</option>
          </select>
        </label>
      </div>

      <div className="form-split">
        <label>
          Event date
          <input name="eventDate" type="date" required />
        </label>
        <label>
          Estimated guests
          <select name="guests" defaultValue="Flexible / To be discussed">
            <option>Flexible / To be discussed</option>
            <option>Up to 25 guests</option>
            <option>25–50 guests</option>
            <option>50–100 guests</option>
            <option>100–200 guests</option>
            <option>200+ guests</option>
          </select>
        </label>
      </div>

      <label>
        What can we arrange for you?
        <div className="service-checks">
          {addonOptions.map((item) => (
            <label key={item} className="service-check-chip">
              <input
                type="checkbox"
                checked={selected.includes(item)}
                onChange={() => toggleAddon(item)}
              />
              {item}
            </label>
          ))}
        </div>
      </label>

      <label>
        Tell us about your day
        <textarea
          name="message"
          rows={3}
          placeholder="Baby’s name, temple timing preference, stage program wishes, or homestay needs..."
        />
      </label>

      <div className="reservation-actions">
        <button type="submit" className="btn whatsapp-button">
          <MessageCircle size={17} /> Send Enquiry on WhatsApp <ArrowUpRight size={15} />
        </button>
      </div>

      <p className="form-disclaimer">
        WhatsApp opens with your event details ready to send to Pranavam Events at +91 99614 90035. We reply personally in English, Malayalam, Tamil, or Telugu.
      </p>
      {ready && (
        <p className="form-success">
          <Check size={16} /> Your WhatsApp enquiry is ready to send!
        </p>
      )}
    </form>
  );
}
