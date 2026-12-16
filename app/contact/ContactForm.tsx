'use client';

import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

export default function ContactForm() {
  const [ready, setReady] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Pranavam enquiry: ${form.get('reason')}`);
    const body = encodeURIComponent(`Hello Pranavam,\n\nName: ${form.get('name')}\nPhone: ${form.get('phone')}\nEmail: ${form.get('email')}\nCheck-in: ${form.get('checkin')}\nCheck-out: ${form.get('checkout')}\nGuests: ${form.get('guests')}\nReason for visit: ${form.get('reason')}\n\nMessage:\n${form.get('message')}\n`);
    window.location.href = `mailto:cheruthayoorunnikrishnan@gmail.com?subject=${subject}&body=${body}`;
    setReady(true);
  }
  function sendWhatsApp() {
    const form = document.querySelector<HTMLFormElement>('.enquiry-form');
    if (!form || !form.reportValidity()) return;
    const values = new FormData(form);
    const message = [
      '*Pranavam Homestay · Reservation Request*',
      '',
      `Name: ${values.get('name')}`,
      `Phone: ${values.get('phone')}`,
      `Email: ${values.get('email')}`,
      `Check-in: ${values.get('checkin')}`,
      `Check-out: ${values.get('checkout')}`,
      `Guests: ${values.get('guests')}`,
      `Visit: ${values.get('reason')}`,
      '',
      `Message: ${values.get('message') || 'Please share availability and rates.'}`,
      '',
      'Please confirm availability, rates, and booking terms.'
    ].join('\n');
    window.open(`https://wa.me/919961490035?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setReady(true);
  }
  return <form className="enquiry-form" onSubmit={submit}>
    <label>Your name<input name="name" autoComplete="name" required placeholder="Name"/></label>
    <div className="form-split"><label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="+91"/></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label></div>
    <div className="form-split"><label>Check-in<input name="checkin" type="date" required/></label><label>Check-out<input name="checkout" type="date" required/></label></div>
    <label>Number of guests<select name="guests" defaultValue=""><option value="" disabled>Select guests</option>{Array.from({length:15},(_,i)=><option key={i+1}>{i+1} {i===0?'guest':'guests'}</option>)}<option>More than 15 guests</option></select></label>
    <label>How can we help?<select name="reason" defaultValue="Stay enquiry"><option>Stay enquiry</option><option>Choroonu visit</option><option>Family pilgrimage</option><option>Large family group</option><option>Other question</option></select></label>
    <label>Your message<textarea name="message" rows={4} placeholder="Tell us what would make your visit easier."/></label>
    <div className="reservation-actions"><button type="button" className="btn whatsapp-button" onClick={sendWhatsApp}>Send reservation request on WhatsApp <ArrowUpRight size={15}/></button><button type="submit" className="btn btn-green">Prepare an email <ArrowUpRight size={15}/></button></div>
    <p className="form-disclaimer">WhatsApp opens with your request filled in. Review it and tap Send to contact Pranavam at +91 99614 90035. This is a reservation enquiry, not a confirmed booking.</p>
    {ready && <p className="form-success"><Check size={15}/> Your message is ready to send.</p>}
  </form>;
}
