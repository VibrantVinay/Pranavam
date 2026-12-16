import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ContactForm from './ContactForm';

export const metadata = { title: 'Contact & Directions | Pranavam Homestay Guruvayur', description: 'Contact Pranavam Cheruthayoor Mana about your stay near Guruvayur Temple.' };

export default function ContactPage() {
  return <>
    <PageBanner eyebrow="WE WOULD LOVE TO HEAR FROM YOU" title={<>Tell us about<br/><em>your visit.</em></>} intro="Ask about a stay, a family pilgrimage, or the practical details that help you travel with ease."/>
    <section className="contact-page section-wrap"><div className="contact-info"><div className="eyebrow eyebrow-olive"><i/> COME SAY NAMASKARAM</div><h2>Pranavam<br/><em>Cheruthayoor Mana</em></h2><p>Perumpilavil Road, North Nada<br/>Guruvayur, Kerala 680101</p><a className="contact-info-row" href="tel:+919961490035"><Phone/><span><small>CALL US</small><b>+91 99614 90035</b></span><ArrowUpRight size={14}/></a><a className="contact-info-row" href="mailto:cheruthayoorunnikrishnan@gmail.com"><span className="contact-info-icon">@</span><span><small>EMAIL US</small><b>cheruthayoorunnikrishnan@gmail.com</b></span><ArrowUpRight size={14}/></a><div className="contact-info-row"><Clock3/><span><small>ARRIVAL</small><b>Check-in from 3:00 PM</b></span></div><a className="map-card" href="https://maps.app.goo.gl/hokNZCzmRWJmoHtv5" target="_blank" rel="noreferrer"><span className="map-card-icon"><MapPin/></span><span><small>FIND YOUR WAY</small><b>Open Pranavam in Maps</b></span><ArrowUpRight size={15}/></a><p className="contact-small">The current property listing notes Guruvayur Railway Station about 1.4 km away. Please check your route and travel time on the day.</p></div><div className="contact-form-card"><div className="eyebrow eyebrow-olive"><i/> SEND A NOTE</div><h2>Start a conversation.</h2><ContactForm/></div></section>
    <section className="temple-contact-note"><div className="eyebrow eyebrow-light"><i/> TEMPLE SERVICES</div><p>For choroonu bookings, Annadanam, darshan, and temple timings, please contact Guruvayur Devaswom directly. Pranavam is an independent homestay.</p><a href="https://guruvayurdevaswom.in/" target="_blank" rel="noreferrer">Guruvayur Devaswom <ArrowUpRight size={14}/></a></section>
  </>;
}
