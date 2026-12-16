'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

const links = [
  { href: '/about', label: 'Our story' },
  { href: '/stay', label: 'The home' },
  { href: '/celebrations', label: 'Choroonu & celebrations' },
  { href: '/food', label: 'Temple food' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="top-ribbon"><span>KERALA HOSPITALITY, HELD CLOSE</span><span>GURUVAYUR · KERALA</span></div>
    <header className="site-header">
      <Link className="logo-lockup" href="/" aria-label="Pranavam homestay home" onClick={() => setOpen(false)}>
        <svg className="logo-emblem" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25"/><path d="M28 10c5 6 6 11 0 16-6-5-5-10 0-16ZM28 30c8-8 17-7 18 0-2 8-10 10-18 6-8 4-16 2-18-6 1-7 10-8 18 0Z"/><path d="M28 22v23m-7-4c4 0 6 2 7 5 1-3 3-5 7-5"/><circle cx="28" cy="28" r="2"/></svg>
        <span className="logo-type">pranavam<small>CHERUTHAYOOR MANA</small></span>
      </Link>
      <nav className={open ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link className="nav-mobile-contact" href="/contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={15}/></Link></nav>
      <div className="header-actions"><Link className="header-contact" href="/contact">Plan your stay <ArrowUpRight size={15}/></Link><button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Link className="logo-lockup logo-footer" href="/"><svg className="logo-emblem" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25"/><path d="M28 10c5 6 6 11 0 16-6-5-5-10 0-16ZM28 30c8-8 17-7 18 0-2 8-10 10-18 6-8 4-16 2-18-6 1-7 10-8 18 0Z"/><path d="M28 22v23m-7-4c4 0 6 2 7 5 1-3 3-5 7-5"/><circle cx="28" cy="28" r="2"/></svg><span className="logo-type">pranavam<small>CHERUTHAYOOR MANA</small></span></Link><p>A heritage home near Guruvayur Temple, made for family, faith, and coming together.</p></div><div className="footer-column"><h3>Explore</h3><Link href="/about">Our story</Link><Link href="/stay">The home</Link><Link href="/celebrations">Choroonu guide</Link><Link href="/food">Temple food</Link></div><div className="footer-column"><h3>Find us</h3><span>North Nada, Guruvayur</span><a href="tel:+919961490035">+91 99614 90035</a><a href="mailto:cheruthayoorunnikrishnan@gmail.com">Send an email</a><a href="https://maps.app.goo.gl/hokNZCzmRWJmoHtv5" target="_blank" rel="noreferrer">Open maps <ArrowUpRight size={12}/></a></div><div className="footer-column"><h3>Information</h3><Link href="/terms">Terms of service</Link><Link href="/privacy">Privacy policy</Link><Link href="/contact">Contact & directions</Link><a href="https://www.pranavamhomestay.in" target="_blank" rel="noreferrer">Official homestay site <ArrowUpRight size={12}/></a></div></div><div className="footer-base"><span>© {new Date().getFullYear()} Pranavam Cheruthayoor Mana</span><span>Kindly confirm temple services directly with Guruvayur Devaswom.</span><a href="#top">Back to top <ChevronDown size={13}/></a></div></footer>;
}
