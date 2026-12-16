'use client';

import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

export default function ContactForm() {
  const [ready, setReady] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Pranavam enquiry: ${form.get('reason')}`);
    const body = encodeURIComponent(`Hello Pranavam,\n\nName: ${form.get('name')}\nPhone: ${form.get('phone')}\nEmail: ${form.get('email')}\nDates: ${form.get('dates')}\nGuests: ${form.get('guests')}\nReason for visit: ${form.get('reason')}\n\nMessage:\n${form.get('message')}\n`);
    window.location.href = `mailto:cheruthayoorunnikrishnan@gmail.com?subject=${subject}&body=${body}`;
    setReady(true);
  }
  return <form className="enquiry-form" onSubmit={submit}>
    <label>Your name<input name="name" autoComplete="name" required placeholder="Name"/></label>
    <div className="form-split"><label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="+91"/></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label></div>
    <div className="form-split"><label>Approximate dates<input name="dates" placeholder="Month or dates"/></label><label>Number of guests<select name="guests" defaultValue=""><option value="" disabled>Select guests</option><option>1 to 4</option><option>5 to 8</option><option>9 to 15</option><option>More than 15</option></select></label></div>
    <label>How can we help?<select name="reason" defaultValue="Stay enquiry"><option>Stay enquiry</option><option>Choroonu visit</option><option>Family pilgrimage</option><option>Large family group</option><option>Other question</option></select></label>
    <label>Your message<textarea name="message" rows={4} placeholder="Tell us what would make your visit easier."/></label>
    <button type="submit" className="btn btn-green">Prepare an email <ArrowUpRight size={15}/></button>
    <p className="form-disclaimer">This opens your email app with the details filled in. Nothing is sent until you choose to send it.</p>
    {ready && <p className="form-success"><Check size={15}/> Your email draft is ready.</p>}
  </form>;
}
