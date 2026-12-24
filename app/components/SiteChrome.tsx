'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { LANG_META, useLang } from '../lib/i18n';

function PranavamEmblem() {
  return (
    <svg className="logo-emblem" viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r="25" />
      <path d="M28 10c5 6 6 11 0 16-6-5-5-10 0-16ZM28 30c8-8 17-7 18 0-2 8-10 10-18 6-8 4-16 2-18-6 1-7 10-8 18 0Z" />
      <path d="M28 22v23m-7-4c4 0 6 2 7 5 1-3 3-5 7-5" />
      <circle cx="28" cy="28" r="2" />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, t } = useLang();

  const links = [
    { href: '/celebrations', label: t.nav.choroonu },
    { href: '/#events', label: t.nav.events },
    { href: '/food', label: t.nav.sadhya },
    { href: '/#murals', label: t.nav.murals },
    { href: '/about', label: t.nav.about },
    { href: '/stay', label: t.nav.stay },
  ];

  return (
    <>
      <div className="top-ribbon">
        <span>{t.ribbonTag}</span>
        <div className="ribbon-greetings" aria-label="Welcome in four languages">
          <span>സ്വാഗതം</span>
          <span>நல்வரவு</span>
          <span>స్వాగతం</span>
          <span>Welcome</span>
        </div>
        <span>{t.ribbonLocation}</span>
      </div>

      <header className="site-header">
        <Link
          className="logo-lockup"
          href="/"
          aria-label="Pranavam Events Guruvayur home"
          onClick={() => setOpen(false)}
        >
          <PranavamEmblem />
          <span className="logo-type">
            pranavam
            <small>{t.brandSub}</small>
          </span>
        </Link>

        <nav className={open ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? 'nav-active' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link className="nav-mobile-contact" href="/contact" onClick={() => setOpen(false)}>
            {t.nav.bookBtn} <ArrowUpRight size={15} />
          </Link>
        </nav>

        <div className="header-actions">
          <div className="lang-switcher" role="group" aria-label="Choose language">
            {LANG_META.map((item) => (
              <button
                key={item.code}
                type="button"
                className={lang === item.code ? 'lang-pill active' : 'lang-pill'}
                onClick={() => setLang(item.code)}
                title={item.label}
                aria-pressed={lang === item.code}
              >
                {item.short}
              </button>
            ))}
          </div>

          <Link className="header-contact" href="/contact">
            {t.nav.bookBtn} <ArrowUpRight size={14} />
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="logo-lockup logo-footer" href="/">
            <PranavamEmblem />
            <span className="logo-type">
              pranavam
              <small>{t.brandSub}</small>
            </span>
          </Link>
          <p>{t.footer.tagline}</p>
        </div>

        <div className="footer-column">
          <h3>{t.footer.explore}</h3>
          <Link href="/celebrations">{t.nav.choroonu}</Link>
          <Link href="/food">{t.nav.sadhya}</Link>
          <Link href="/about">{t.nav.about}</Link>
          <Link href="/stay">{t.footer.homestay}</Link>
        </div>

        <div className="footer-column">
          <h3>{t.footer.contact}</h3>
          <span>North Nada, Guruvayur</span>
          <a href="tel:+919961490035">+91 99614 90035</a>
          <a href="https://wa.me/919961490035" target="_blank" rel="noreferrer">
            WhatsApp Us <ArrowUpRight size={12} />
          </a>
          <a href="mailto:cheruthayoorunnikrishnan@gmail.com">cheruthayoorunnikrishnan@gmail.com</a>
          <a href="https://maps.app.goo.gl/hokNZCzmRWJmoHtv5" target="_blank" rel="noreferrer">
            Open Google Maps <ArrowUpRight size={12} />
          </a>
        </div>

        <div className="footer-column">
          <h3>{t.footer.info}</h3>
          <Link href="/contact">{t.nav.bookBtn}</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <a href="https://www.pranavamhomestay.in" target="_blank" rel="noreferrer">
            {t.footer.homestay} <ArrowUpRight size={12} />
          </a>
        </div>
      </div>

      <div className="footer-base">
        <span>
          © {new Date().getFullYear()} {t.footer.rights}
        </span>
        <span>{t.footer.note}</span>
        <a href="#top">
          {t.footer.backToTop} <ChevronDown size={13} />
        </a>
      </div>
    </footer>
  );
}
