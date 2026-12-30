'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'ml' | 'ta' | 'te';

export const LANG_META: { code: Lang; short: string; label: string; nativeGreeting: string }[] = [
  { code: 'en', short: 'EN', label: 'English', nativeGreeting: 'Welcome to Guruvayur' },
  { code: 'ml', short: 'മല', label: 'മലയാളം', nativeGreeting: 'ഗുരുവായൂരിലേക്ക് സ്വാഗതം' },
  { code: 'ta', short: 'த', label: 'தமிழ்', nativeGreeting: 'குருவாயூருக்கு நல்வரவு' },
  { code: 'te', short: 'తె', label: 'తెలుగు', nativeGreeting: 'గురువాయూరుకు స్వాగతం' },
];

export interface Dictionary {
  ribbonTag: string;
  ribbonLocation: string;
  brandSub: string;
  nav: {
    choroonu: string;
    events: string;
    sadhya: string;
    murals: string;
    about: string;
    stay: string;
    bookBtn: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleEm: string;
    multilingualLine: string;
    desc: string;
    primaryCta: string;
    secondaryCta: string;
    location: string;
    stampMain: string;
    stampSub: string;
    badgeChoroonu: string;
    badgeRating: string;
  };
  ticker: string[];
  choroonuSpotlight: {
    eyebrow: string;
    title: string;
    titleEm: string;
    subtitleMulti: string;
    lead: string;
    body: string;
    highlights: { title: string; desc: string }[];
    primaryCta: string;
    secondaryCta: string;
    muralLabel: string;
    muralTitle: string;
  };
  services: {
    eyebrow: string;
    title: string;
    titleEm: string;
    subtitle: string;
    priorityTag: string;
    items: {
      num: string;
      tag: string;
      title: string;
      multiTitle: string;
      desc: string;
      cta: string;
      href: string;
      featured?: boolean;
    }[];
  };
  sadhya: {
    eyebrow: string;
    title: string;
    titleEm: string;
    subtitle: string;
    hint: string;
    muralLabel: string;
    muralTitle: string;
    cta: string;
    items: {
      id: string;
      name: string;
      local: string;
      color: string;
      tag: string;
      desc: string;
    }[];
  };
  murals: {
    eyebrow: string;
    title: string;
    titleEm: string;
    subtitle: string;
    tapHint: string;
  };
  whyUs: {
    eyebrow: string;
    title: string;
    titleEm: string;
    desc: string;
    stats: { value: string; label: string }[];
    cta: string;
    homestayCta: string;
  };
  bookingBanner: {
    eyebrow: string;
    title: string;
    titleEm: string;
    desc: string;
    cta: string;
  };
  footer: {
    tagline: string;
    explore: string;
    contact: string;
    info: string;
    note: string;
    rights: string;
    homestay: string;
    backToTop: string;
  };
}

const dict: Record<Lang, Dictionary> = {
  en: {
    ribbonTag: 'EVENT MANAGEMENT · GURUVAYUR',
    ribbonLocation: 'NORTH NADA · KERALA',
    brandSub: 'EVENTS · GURUVAYUR',
    nav: {
      choroonu: 'Choroonu',
      events: 'Events',
      sadhya: 'Sadhya',
      murals: 'Murals',
      about: 'About',
      stay: 'Stay',
      bookBtn: 'Book Event',
    },
    hero: {
      eyebrow: 'GURUVAYUR EVENT MANAGEMENT · KEEZHSHANTHI FAMILY',
      titleLine1: 'Blessed beginnings.',
      titleEm: 'Joyfully orchestrated.',
      multilingualLine: 'ചോറൂണ് · சோறூணு · అన్నప్రాశన · Choroonu',
      desc: 'From Choroonu ceremonies and private 7-day Saptaha Vayana readings to classical concerts, Sadhya feasts, and Guruvayur weddings, our Keezhshanthi family team warmly takes care of every detail.',
      primaryCta: 'Plan Your Choroonu',
      secondaryCta: 'Explore All Events',
      location: 'Perumpilavil Road, North Nada, Guruvayur, Kerala',
      stampMain: 'സ്വാഗതം',
      stampSub: 'WELCOME HOME',
      badgeChoroonu: 'Guruvayur Blessing',
      badgeRating: '13 Hereditary Keezhshanthi Families',
    },
    ticker: [
      'CHOROONU · ചോറൂണ് · சோறூணு · అన్నప్రాశన',
      '7-DAY PRIVATE SAPTAHA VAYANA (BHAGAVATHAM & NARAYANEEYAM)',
      'CONCERTS, DANCE & CHENDA MELAM',
      'PALADA PAYASAM SADHYA FEASTS',
      'GURUVAYUR TEMPLE WEDDINGS',
    ],
    choroonuSpotlight: {
      eyebrow: 'OUR SIGNATURE SPECIALTY · #1 FOCUS',
      title: 'A baby’s first taste.',
      titleEm: 'A memory bathed in gold.',
      subtitleMulti: 'ചോറൂണ് · சோறூணு · అన్నప్రాశన (Annaprasham)',
      lead: 'More than weddings, Choroonu is closest to our heart. Every day, families arrive in Guruvayur for their little one’s sacred first-rice blessing, and we handle every sweet detail around the temple visit.',
      body: 'While Guruvayur Devaswom conducts the temple ritual itself, Pranavam Events takes care of everything before and after: floral venues, traditional brass nilavilakku styling, baby-friendly family seating, heirloom photography, grand banana-leaf Sadhya, creamy Palada Payasam, and cozy homestay rest at Pranavam Cheruthayoor Mana.',
      highlights: [
        { title: 'Temple Darshan Coordination', desc: 'Smooth timing guidance, pickup tips & family comfort near North Nada.' },
        { title: 'Creamy Choroonu Sadhya', desc: 'Fresh banana-leaf feast with Palada Payasam & baby-safe hospitality.' },
        { title: 'Jasmine & Brass Decor', desc: 'Kasavu drapery, glowing vilakku lamps & lotus uruli welcoming setups.' },
        { title: 'Heirloom Photo & Video', desc: 'Warm candid storytelling that captures every smile across three generations.' },
      ],
      primaryCta: 'Book Choroonu on WhatsApp',
      secondaryCta: 'Full Choroonu Guide',
      muralLabel: 'GURUVAYUR TRADITION',
      muralTitle: 'Choroonu · First Rice Blessing',
    },
    services: {
      eyebrow: 'CRAFTED EVENTS IN GURUVAYUR',
      title: 'Every celebration,',
      titleEm: 'wrapped in warmth.',
      subtitle: 'Whether you are travelling from Chennai, Hyderabad, Kochi, or overseas for Guruvayur darshan, our local family team handles venues, feasts, decor, and stage programs seamlessly.',
      priorityTag: 'MOST LOVED · #1 PRIORITY',
      items: [
        {
          num: '01',
          tag: 'SIGNATURE CEREMONY',
          title: 'Choroonu (Annaprasham)',
          multiTitle: 'ചോറൂണ് · சோறூணு · అన్నప్రాశన',
          desc: 'Complete family planning around your baby’s Guruvayur first-rice ritual: hall, decor, Sadhya feast, photography, and guest care.',
          cta: 'Plan Choroonu',
          href: '/celebrations',
          featured: true,
        },
        {
          num: '02',
          tag: 'SPECIAL 7-DAY PROGRAM',
          title: 'Saptaha Vayana',
          multiTitle: 'സപ്താഹ വായന · Bhagavatham & Narayaneeyam',
          desc: 'Host a serene 7 to 8 day private reading for your invited guests in a comfortable auditorium, with 4-time daily meals, stay arrangements, and temple darshan support.',
          cta: 'Explore Saptaha Vayana',
          href: '/events#saptaha',
          featured: true,
        },
        {
          num: '03',
          tag: 'LIVE CONCERTS & ART',
          title: 'Stage Programs & Concerts',
          multiTitle: 'Carnatic Concerts · Dance · Chenda Melam',
          desc: 'Full coordination for classical music concerts, bhajans, Mohiniyattam, Bharatanatyam, Kathakali, Chenda Melam, Panchavadyam, floral stage design, pro sound, and lighting.',
          cta: 'Explore Stage Shows',
          href: '/events#stage',
        },
        {
          num: '04',
          tag: 'TRADITIONAL KALYANAM',
          title: 'Guruvayur Weddings',
          multiTitle: 'കല്യാണം · திருமணம் · వివాహం',
          desc: 'Kasavu-and-jasmine mandapam styling, Thalappoli welcome, Nadaswaram, guest transport, homestay coordination, and grand Kalyana Sadhya.',
          cta: 'Explore Weddings',
          href: '/events#weddings',
        },
      ],
    },
    sadhya: {
      eyebrow: 'A TASTE OF KERALA HOSPITALITY',
      title: 'The creamy Sadhya,',
      titleEm: 'served on emerald leaf.',
      subtitle: 'No Choroonu or Guruvayur celebration is complete without the joyful ritual of sitting together over a fresh plantain leaf and velvet-rich Palada Payasam. Tap any delicacy to explore.',
      hint: 'Tap a dish below to taste its story',
      muralLabel: 'TRADITIONAL KERALA FEAST',
      muralTitle: 'Grand Sadhya & Palada Payasam',
      cta: 'Customize Your Sadhya Menu',
      items: [
        { id: 'palada', name: 'Palada Payasam', local: 'പാലട പ്രഥമൻ', color: '#F5E4C8', tag: 'SIGNATURE SWEET', desc: 'Slow-simmered tender milk & rice ada reduced for hours until blush-ivory, silky, and irresistibly creamy with toasted cashews.' },
        { id: 'rice', name: 'Matta Rice & Parippu', local: 'ചോറും പരിപ്പും നെയ്യും', color: '#FFF7E4', tag: 'HEART OF THE LEAF', desc: 'Steaming Kerala rice kissed with golden moong dal and fragrant melted cow ghee, the auspicious anchor of every Sadhya.' },
        { id: 'sambar', name: 'Temple Sambar', local: 'സാമ്പാർ', color: '#C8662E', tag: 'WARM SPICE', desc: 'Roasted coriander, shallots, drumsticks, and country vegetables simmered in tangy tamarind comfort.' },
        { id: 'avial', name: 'Creamy Avial', local: 'അവിയൽ', color: '#DFCA6E', tag: 'COCONUT VELVET', desc: 'Seven heirloom vegetables folded into freshly ground coconut, cumin, green chilli, curd, and raw coconut oil.' },
        { id: 'thoran', name: 'Cabbage & Bean Thoran', local: 'തോരൻ', color: '#6E9A4E', tag: 'FRESH CRUNCH', desc: 'Crisp garden greens lightly tossed with snowy grated coconut, curry leaves, and mustard crackle.' },
        { id: 'injipuli', name: 'Inji Puli', local: 'ഇഞ്ചി പുളി', color: '#5A2B1D', tag: 'SWEET & TANGY', desc: 'Caramelized ginger, jaggery, and aged tamarind relish: rich, glossy, and deeply aromatic.' },
        { id: 'pappadam', name: 'Golden Pappadam', local: 'പപ്പടം', color: '#E8B85C', tag: 'CRISPY JOY', desc: 'Hand-rolled black-gram crisps puffed to buttery golden clouds, ready to crumble over rice and payasam.' },
        { id: 'chips', name: 'Upperi & Sharkara', local: 'ഉപ്പേരി', color: '#D99A2E', tag: 'FESTIVE BITE', desc: 'Paper-thin Nendran banana chips fried in pure coconut oil alongside jaggery-coated ginger-kissed bites.' },
        { id: 'pazham', name: 'Poovan Pazham', local: 'പൂവൻ പഴം', color: '#F0CF52', tag: 'FINAL BLESSING', desc: 'Sun-ripened small sweet Kerala plantain paired traditionally with creamy payasam and crushed pappadam.' },
      ],
    },
    murals: {
      eyebrow: 'GURUVAYUR TRADITIONS & STORIES',
      title: 'Celebrating faith,',
      titleEm: 'food, music & family.',
      subtitle: 'Tap any illustration below to read its story and how it connects to Choroonu, Saptaha Vayana, concerts, Sadhya feasts, and weddings.',
      tapHint: 'Tap any card to read more',
    },
    whyUs: {
      eyebrow: 'KEEZHSHANTHI FAMILY HERITAGE',
      title: 'A family team',
      titleEm: 'you can lean on.',
      desc: 'We belong to one of the 13 hereditary Keezhshanthi families traditionally associated with Guruvayur Temple. That heritage guides how warmly we care for every family visiting for Choroonu, Saptaha Vayana, weddings, or darshan.',
      stats: [
        { value: '13', label: 'Keezhshanthi Lineage' },
        { value: '7 Days', label: 'Saptaha Vayana' },
        { value: '4', label: 'Languages' },
        { value: '1.4 km', label: 'From Railway Station' },
      ],
      cta: 'Meet Our Story',
      homestayCta: 'Visit Pranavam Homestay',
    },
    bookingBanner: {
      eyebrow: 'LET’S PLAN TOGETHER',
      title: 'Coming to Guruvayur?',
      titleEm: 'We’ll save your seat at the leaf.',
      desc: 'Share your Choroonu date, stage program idea, or wedding plans. Our family team replies personally on WhatsApp in English, Malayalam, Tamil, or Telugu.',
      cta: 'Start Planning on WhatsApp',
    },
    footer: {
      tagline: 'Guruvayur’s heartfelt event management team for Choroonu, classical stage programs, traditional Sadhya feasts, and weddings, born from Pranavam Cheruthayoor Mana.',
      explore: 'Celebrations',
      contact: 'Find Pranavam',
      info: 'Information',
      note: 'Temple rituals & Annadanam are managed independently by Guruvayur Devaswom.',
      rights: 'Pranavam Events · Cheruthayoor Mana, Guruvayur',
      homestay: 'Pranavam Homestay',
      backToTop: 'Back to top',
    },
  },
  ml: {
    ribbonTag: 'ഇവന്റ് മാനേജ്‌മെന്റ് · ഗുരുവായൂർ',
    ribbonLocation: 'വടക്കേ നട · കേരളം',
    brandSub: 'ഇവന്റ്‌സ് · ഗുരുവായൂർ',
    nav: {
      choroonu: 'ചോറൂണ്',
      events: 'ചടങ്ങുകൾ',
      sadhya: 'സദ്യ',
      murals: 'കഥകൾ',
      about: 'ഞങ്ങളെക്കുറിച്ച്',
      stay: 'താമസം',
      bookBtn: 'ബുക്ക് ചെയ്യൂ',
    },
    hero: {
      eyebrow: 'ഗുരുവായൂർ ഇവന്റ് മാനേജ്‌മെന്റ് · കീഴ്ശാന്തി കുടുംബം',
      titleLine1: 'അനുഗ്രഹമുള്ള തുടക്കം.',
      titleEm: 'ഹൃദയം നിറഞ്ഞ ആഘോഷം.',
      multilingualLine: 'ചോറൂണ് · சோறூணு · అన్నప్రాశన · Choroonu',
      desc: 'കുഞ്ഞിന്റെ ചോറൂണ് ചടങ്ങുകൾക്കും, 7 ദിവസത്തെ സപ്താഹ വായനയ്ക്കും, ക്ലാസിക്കൽ കച്ചേരികൾക്കും, സദ്യയ്ക്കും, ഗുരുവായൂർ കല്യാണങ്ങൾക്കും ഞങ്ങളുടെ കീഴ്ശാന്തി കുടുംബം നിങ്ങളുടെ കുടുംബത്തോടൊപ്പം.',
      primaryCta: 'ചോറൂണ് പ്ലാൻ ചെയ്യൂ',
      secondaryCta: 'എല്ലാ സേവനങ്ങളും',
      location: 'പെരുമ്പിലാവിൽ റോഡ്, വടക്കേ നട, ഗുരുവായൂർ',
      stampMain: 'സ്വാഗതം',
      stampSub: 'പ്രണവം ഇവന്റ്‌സ്',
      badgeChoroonu: 'ചോറൂണ് സ്പെഷ്യലിസ്റ്റുകൾ',
      badgeRating: 'കുടുംബ സംരംഭം · ഗുരുവായൂർ',
    },
    ticker: [
      'ചോറൂണ് · CHOROONU · சோறூணு · అన్నప్రాశన',
      'പാലട പായസം ചേർന്ന ഗംഭീര സദ്യ',
      'സ്റ്റേജ് പ്രോഗ്രാമുകൾ & ചെണ്ടമേളം',
      'ഗുരുവായൂർ കല്യാണ ഒരുക്കങ്ങൾ',
      '25 മുതൽ 250+ അതിഥികൾ വരെ',
    ],
    choroonuSpotlight: {
      eyebrow: 'ഞങ്ങളുടെ പ്രധാന ശ്രദ്ധ · #1 സേവനം',
      title: 'കുഞ്ഞിന്റെ ആദ്യ ചോറുരുള.',
      titleEm: 'എന്നും ഓർമ്മിക്കാനുള്ള ദിനം.',
      subtitleMulti: 'ചോറൂണ് · Choroonu · Annaprasham',
      lead: 'കല്യാണത്തേക്കാൾ അധികമായി ഞങ്ങൾ പ്രാധാന്യം നൽകുന്നത് കുഞ്ഞുങ്ങളുടെ ചോറൂണ് ആഘോഷങ്ങൾക്കാണ്. ഗുരുവായൂർ ദർശനത്തിനായി എത്തുന്ന കുടുംബങ്ങൾക്ക് എല്ലാ ഒരുക്കങ്ങളും സ്നേഹത്തോടെ ചെയ്തുതരുന്നു.',
      body: 'ക്ഷേത്രത്തിലെ ചോറൂണ് ചടങ്ങ് ദേവസ്വം നടത്തുന്നു; അതിന് മുൻപും ശേഷവുമുള്ള ഹാൾ, അലങ്കാരം, നിലവിളക്ക്-മുല്ലപ്പൂ ഒരുക്കങ്ങൾ, ഫോട്ടോഗ്രാഫി, വാഴയിലയിലെ സദ്യ, പാലട പായസം, പ്രണവം ഹോംസ്റ്റേ താമസം എന്നിവയെല്ലാം ഞങ്ങൾ ഭംഗിയായി ഒരുക്കുന്നു.',
      highlights: [
        { title: 'ക്ഷേത്ര ദർശന സഹായം', desc: 'വടക്കേ നടയ്‌ക്കടുത്തുള്ള സമയക്രമവും കുടുംബ സൗകര്യങ്ങളും.' },
        { title: 'ചോറൂണ് സദ്യ & പാലട', desc: 'വാഴയിലയിൽ തനത് കേരള സദ്യയും രുചികരമായ പാലട പായസവും.' },
        { title: 'മുല്ലപ്പൂ & വിളക്ക് അലങ്കാരം', desc: 'കസവും താമരയും നിലവിളക്കും ചേർന്ന പാരമ്പര്യ അലങ്കാരം.' },
        { title: 'ഫോട്ടോ & വീഡിയോ', desc: 'കുടുംബത്തിലെ ഓരോ പുഞ്ചിരിയും മനോഹരമായി പകർത്താം.' },
      ],
      primaryCta: 'വാട്‌സ്ആപ്പിൽ ചോറൂണ് ബുക്ക് ചെയ്യൂ',
      secondaryCta: 'ചോറൂണ് ഗൈഡ് കാണൂ',
      muralLabel: 'ഗുരുവായൂർ പാരമ്പര്യം',
      muralTitle: 'ചോറൂണ് · ആദ്യ ചോറുരുള',
    },
    services: {
      eyebrow: 'ഗുരുവായൂരിലെ ഇവന്റ് സേവനങ്ങൾ',
      title: 'ഓരോ ആഘോഷവും,',
      titleEm: 'സന്തോഷത്തിന്റെ നിമിഷം.',
      subtitle: 'കേരളത്തിൽ നിന്നോ തമിഴ്‌നാട്ടിൽ നിന്നോ തെലങ്കാനയിൽ നിന്നോ വിദേശത്തു നിന്നോ എത്തുന്ന കുടുംബങ്ങൾക്ക് വിശ്വസിച്ച് ഏൽപ്പിക്കാം.',
      priorityTag: 'ഏറ്റവും പ്രധാനപ്പെട്ട സേവനം',
      items: [
        { num: '01', tag: 'പ്രധാന ചടങ്ങ്', title: 'ചോറൂണ് (അന്നപ്രാശം)', multiTitle: 'Choroonu · சோறூணு · అన్నప్రాశన', desc: 'ഹാൾ, അലങ്കാരം, സദ്യ, ഫോട്ടോഗ്രാഫി, താമസം എന്നിവ ഉൾപ്പെടെ കുഞ്ഞിന്റെ ചോറൂണ് ദിനത്തിനായുള്ള സമ്പൂർണ്ണ ഒരുക്കങ്ങൾ.', cta: 'ചോറൂണ് കാണൂ', href: '/celebrations', featured: true },
        { num: '02', tag: 'പ്രത്യേക 7 ദിവസ പരിപാടി', title: 'സപ്താഹ വായന', multiTitle: 'Bhagavatham & Narayaneeyam Saptaham', desc: 'ക്ഷണിക്കപ്പെട്ട അതിഥികൾക്കായി സ്വകാര്യ ഓഡിറ്റോറിയത്തിൽ 7-8 ദിവസത്തെ സപ്താഹ വായന, 4 നേരം ഭക്ഷണം, താമസം, ദർശന സഹായം.', cta: 'കൂടുതൽ അറിയൂ', href: '/events#saptaha', featured: true },
        { num: '03', tag: 'കച്ചേരിയും കലയും', title: 'സ്റ്റേജ് പ്രോഗ്രാമുകൾ & കച്ചേരികൾ', multiTitle: 'Concerts · Classical Dance · Chenda Melam', desc: 'കർണാടക സംഗീത കച്ചേരി, ഭജന, മോഹിനിയാട്ടം, ഭരതനാട്യം, ചെണ്ടമേളം, പഞ്ചവാദ്യം, സൗണ്ട്, ലൈറ്റിംഗ് & സ്റ്റേജ് അലങ്കാരം.', cta: 'വിവരങ്ങൾ അറിയൂ', href: '/events#stage' },
        { num: '04', tag: 'പാരമ്പര്യ വിവാഹം', title: 'ഗുരുവായൂർ കല്യാണം', multiTitle: 'Traditional Temple Weddings', desc: 'കസവ് മണ്ഡപം, താലപ്പൊലി, നാദസ്വരം, അതിഥി സ്വീകരണം, കല്യാണ സദ്യ എന്നിവ ഒരു കുടക്കീഴിൽ.', cta: 'കല്യാണ വിവരങ്ങൾ', href: '/events#weddings' },
      ],
    },
    sadhya: {
      eyebrow: 'കേരളീയ ആതിഥ്യത്തിന്റെ രുചി',
      title: 'സ്വാദിഷ്ടമായ സദ്യ,',
      titleEm: 'തളിരിലയിൽ സ്നേഹത്തോടെ.',
      subtitle: 'ചോറൂണും കല്യാണവും പൂർണ്ണമാകുന്നത് നല്ല ചൂടുള്ള പാലട പായസവും വാഴയിലയിലെ സദ്യയും കൊണ്ടാണ്.',
      hint: 'വിഭവങ്ങളെക്കുറിച്ച് അറിയാൻ ക്ലിക്ക് ചെയ്യൂ',
      muralLabel: 'കേരള സദ്യ',
      muralTitle: 'കേരള സദ്യയും പാലട പായസവും',
      cta: 'സദ്യ മെനു സംസാരിക്കൂ',
      items: dictFallbackItems('en'),
    },
    murals: {
      eyebrow: 'ഗുരുവായൂർ ചുവർചിത്ര പാരമ്പര്യം',
      title: 'സ്വർണ്ണവും പച്ചപ്പും ചേർന്ന',
      titleEm: 'കലാവിസ്മയം.',
      subtitle: 'ചോറൂണ്, സദ്യ, നൃത്തം, സംഗീതം, ഭക്തി എന്നിവയെ പ്രമേയമാക്കിയ മനോഹരമായ കേരള ചുവർചിത്രങ്ങൾ.',
      tapHint: 'വലുതാക്കി കാണാൻ ചിത്രത്തിൽ ക്ലിക്ക് ചെയ്യൂ',
    },
    whyUs: {
      eyebrow: 'ഗുരുവായൂർ കീഴ്ശാന്തി പാരമ്പര്യം',
      title: 'വിശ്വസിക്കാവുന്ന',
      titleEm: 'ഒരു കുടുംബ ടീം.',
      desc: 'ഗുരുവായൂർ ക്ഷേത്രത്തിലെ 13 പാരമ്പര്യ കീഴ്ശാന്തി കുടുംബങ്ങളിൽ ഒന്നാണ് ഞങ്ങളുടേത്. ചോറൂണ്, സപ്താഹ വായന, കല്യാണം എന്നിവയ്ക്കായി എത്തുന്ന ഓരോ കുടുംബത്തെയും സ്നേഹത്തോടെ ഞങ്ങൾ വരവേൽക്കുന്നു.',
      stats: [
        { value: '4', label: 'ഭാഷകൾ' },
        { value: '250+', label: 'അതിഥികൾ വരെ' },
        { value: '#1', label: 'ചോറൂണ് ശ്രദ്ധ' },
        { value: '1.4 km', label: 'റെയിൽവേ സ്റ്റേഷൻ' },
      ],
      cta: 'ഞങ്ങളുടെ കഥ',
      homestayCta: 'പ്രണവം ഹോംസ്റ്റേ',
    },
    bookingBanner: {
      eyebrow: 'ഒരുമിച്ച് പ്ലാൻ ചെയ്യാം',
      title: 'ഗുരുവായൂരിലേക്ക് വരുന്നോ?',
      titleEm: 'എല്ലാം ഞങ്ങൾക്ക് വിട്ടോളൂ.',
      desc: 'ചോറൂണ് തീയതിയോ, സ്റ്റേജ് പ്രോഗ്രാമോ, കല്യാണ ഒരുക്കങ്ങളോ വാട്‌സ്ആപ്പിൽ പങ്കുവെക്കൂ.',
      cta: 'വാട്‌സ്ആപ്പിൽ ബന്ധപ്പെടൂ',
    },
    footer: {
      tagline: 'ചോറൂണ്, സ്റ്റേജ് പ്രോഗ്രാമുകൾ, സദ്യ, ഗുരുവായൂർ കല്യാണങ്ങൾ എന്നിവയ്ക്കായുള്ള പ്രണവം ഇവന്റ് മാനേജ്‌മെന്റ്.',
      explore: 'സേവനങ്ങൾ',
      contact: 'ബന്ധപ്പെടാൻ',
      info: 'വിവരങ്ങൾ',
      note: 'ക്ഷേത്ര ചടങ്ങുകളും അന്നദാനവും ഗുരുവായൂർ ദേവസ്വം നേരിട്ടാണ് നടത്തുന്നത്.',
      rights: 'പ്രണവം ഇവന്റ്‌സ് · ഗുരുവായൂർ',
      homestay: 'പ്രണവം ഹോംസ്റ്റേ',
      backToTop: 'മുകളിലേക്ക്',
    },
  },
  ta: {
    ribbonTag: 'நிகழ்வு மேலாண்மை · குருவாயூர்',
    ribbonLocation: 'வடக்கு நடை · கேரளா',
    brandSub: 'ஈவெண்ட்ஸ் · குருவாயூர்',
    nav: {
      choroonu: 'சோறூணு',
      events: 'நிகழ்வுகள்',
      sadhya: 'சத்யா',
      murals: 'ஓவியங்கள்',
      about: 'எங்களைப்பற்றி',
      stay: 'தங்குமிடம்',
      bookBtn: 'முன்பதிவு',
    },
    hero: {
      eyebrow: 'குருவாயூரின் நம்பிக்கையான நிகழ்வு மேலாண்மை குழு',
      titleLine1: 'அருள் நிறைந்த தொடக்கம்.',
      titleEm: 'மகிழ்ச்சியான கொண்டாட்டம்.',
      multilingualLine: 'சோறூணு · ചോറൂണ് · అన్నప్రాశన · Choroonu',
      desc: 'குழந்தைகளின் சோறூணு (அன்னபிராசனம்), இசை-நடன மேடை நிகழ்ச்சிகள், அறுசுவை கேரள சத்யா விருந்து மற்றும் குருவாயூர் திருமணங்களை அன்போடும் அழகோடும் நடத்தித்தருகிறோம்.',
      primaryCta: 'சோறூணு திட்டமிடுங்கள்',
      secondaryCta: 'அனைத்து நிகழ்வுகளும்',
      location: 'பெரும்பிலாவில் சாலை, வடக்கு நடை, குருவாயூர்',
      stampMain: 'நல்வரவு',
      stampSub: 'பிரணவம் ஈவெண்ட்ஸ்',
      badgeChoroonu: 'சோறூணு நிபுணர்கள்',
      badgeRating: 'குடும்ப பாரம்பரியம் · குருவாயூர்',
    },
    ticker: [
      'சோறூணு · CHOROONU · ചോറൂണ് · అన్నప్రాశన',
      'பாலாடை பாயசத்துடன் கேரள சத்யா விருந்து',
      'மேடை நிகழ்ச்சிகள் & செண்டை மேளம்',
      'குருவாயூர் கோவில் திருமண ஏற்பாடுகள்',
      '25 முதல் 250+ விருந்தினர்கள் வரை',
    ],
    choroonuSpotlight: {
      eyebrow: 'எங்களின் முதன்மை சிறப்பு · #1 சேவை',
      title: 'குழந்தையின் முதல் சோறு.',
      titleEm: 'நெஞ்சில் நிலைக்கும் நினைவு.',
      subtitleMulti: 'சோறூணு · அன்னபிராசனம் · Choroonu',
      lead: 'திருமணங்களை விடவும் சோறூணு நிகழ்வுகளுக்கு நாங்கள் அதிக முக்கியத்துவம் அளிக்கிறோம். குருவாயூர் தரிசனத்திற்கு வரும் குடும்பங்களுக்கான அனைத்து ஏற்பாடுகளையும் செய்கிறோம்.',
      body: 'கோவில் சடங்கை குருவாயூர் தேவஸ்தானம் நடத்துகிறது. அதற்கு முன்னும் பின்னும் மண்டபம், மலர் அலங்காரம், குத்துவிளக்கு, புகைப்படம், வாழை இலை சத்யா, பாலாடை பாயசம், மற்றும் தங்குமிடம் அனைத்தையும் நாங்கள் ஏற்பாடு செய்கிறோம்.',
      highlights: [
        { title: 'தரிசன வழிகாட்டுதல்', desc: 'வடக்கு நடையில் குடும்பத்திற்கு ஏற்ற எளிய நேரத் திட்டமிடல்.' },
        { title: 'பாலாடை பாயச சத்யா', desc: 'வாழை இலையில் சுவையான கேரள விருந்து & விருந்தோம்பல்.' },
        { title: 'மல்லிகை & விளக்கு அலங்காரம்', desc: 'கசவு துணி, தாமரை உருளி, மங்களகரமான விளக்குகள்.' },
        { title: 'புகைப்படம் & வீடியோ', desc: 'மூன்று தலைமுறைகளின் மகிழ்ச்சியான தருணங்கள்.' },
      ],
      primaryCta: 'வாட்ஸ்அப்பில் முன்பதிவு செய்க',
      secondaryCta: 'சோறூணு வழிகாட்டி',
      muralLabel: 'பிரத்யேக கேரள சுவரோவியம்',
      muralTitle: 'சோறூணு · முதல் அன்னத்தின் ஆசி',
    },
    services: {
      eyebrow: 'குருவாயூர் நிகழ்வுச் சேவைகள்',
      title: 'ஒவ்வொரு விழாவும்,',
      titleEm: 'அன்பான நினைவு.',
      subtitle: 'தமிழ்நாடு, தெலங்கானா, கேரளா மற்றும் வெளிநாடுகளில் இருந்து வரும் பக்தர்களுக்கு முழுமையான நிகழ்வு ஏற்பாடுகள்.',
      priorityTag: 'முதன்மை சிறப்புச் சேவை',
      items: [
        { num: '01', tag: 'முக்கிய சடங்கு', title: 'சோறூணு (அன்னபிராசனம்)', multiTitle: 'Choroonu · ചോറൂണ് · అన్నప్రాశన', desc: 'குழந்தையின் முதல் அன்ன விழாவிற்கு மண்டபம், அலங்காரம், சத்யா விருந்து, புகைப்படம் மற்றும் குடும்பத் தங்குமிடம்.', cta: 'சோறூணு திட்டமிடுங்கள்', href: '/celebrations', featured: true },
        { num: '02', tag: 'கலை & இசை', title: 'மேடை நிகழ்ச்சிகள்', multiTitle: 'Stage Programs & Concerts', desc: 'பரதநாட்டியம், மோகினியாட்டம், கர்நாடக இசை, செண்டை மேளம், ஒலி-ஒளி அமைப்புகள் மற்றும் மேடை அலங்காரம்.', cta: 'விபரம் அறிய', href: '/contact' },
        { num: '03', tag: 'பாரம்பரிய திருமணம்', title: 'குருவாயூர் திருமணங்கள்', multiTitle: 'Kalyanam · Traditional Weddings', desc: 'மல்லிகை மணவறை, தாலப்பொலி வரவேற்பு, நாதஸ்வரம், விருந்தினர் கவனிப்பு மற்றும் கல்யாண சத்யா.', cta: 'திருமண ஏற்பாடு', href: '/contact' },
        { num: '04', tag: 'விருந்து & குடும்பம்', title: 'சத்யா & பிற விழாக்கள்', multiTitle: 'Sadhya & Family Gatherings', desc: 'பெயர்சூட்டு விழா, துலாபாரம் குடும்ப சந்திப்பு மற்றும் 26 வகை அறுசுவை கேரள சத்யா.', cta: 'சத்யா மெனு', href: '/food' },
      ],
    },
    sadhya: {
      eyebrow: 'கேரள விருந்தோம்பலின் சுவை',
      title: 'அறுசுவை சத்யா,',
      titleEm: 'வாழை இலையில் பரிவுடன்.',
      subtitle: 'மணமணக்கும் பாலாடை பாயசமும் பசுமையான வாழை இலை சத்யாவும் இல்லாமல் குருவாயூர் கொண்டாட்டம் முழுமையடையாது.',
      hint: 'உணவு வகைகளை அறிய கிளிக் செய்க',
      muralLabel: 'பிரத்யேக கேரள சுவரோவியம்',
      muralTitle: 'கேரள சத்யா & பாலாடை பாயசம்',
      cta: 'சத்யா விருந்து கேட்க',
      items: dictFallbackItems('en'),
    },
    murals: {
      eyebrow: 'குருவாயூர் சுவரோவிய கலை',
      title: 'வண்ணம், தங்கம், பசுமையில்',
      titleEm: 'கதை சொல்லும் ஓவியங்கள்.',
      subtitle: 'சோறூணு, விருந்து, இசை, நடனம் மற்றும் கோவில் ஆசியை பிரதிபலிக்கும் கேரள பாரம்பரிய ஓவியங்கள்.',
      tapHint: 'பெரிதாக பார்க்க கிளிக் செய்க',
    },
    whyUs: {
      eyebrow: 'குருவாயூர் பாரம்பரியம்',
      title: 'நம்பிக்கையான',
      titleEm: 'குடும்பக் குழு.',
      desc: 'குருவாயூர் கோவிலுடன் பாரம்பரிய தொடர்புடைய பிரணவம் செறுதயூர் மனையிலிருந்து வரும் நிகழ்வு மேலாண்மை குழு.',
      stats: [
        { value: '4', label: 'மொழிகள்' },
        { value: '250+', label: 'விருந்தினர்கள்' },
        { value: '#1', label: 'சோறூணு சிறப்பு' },
        { value: '1.4 km', label: 'ரயில் நிலையம்' },
      ],
      cta: 'எங்கள் கதை',
      homestayCta: 'பிரணவம் ஹோம்ஸ்டே',
    },
    bookingBanner: {
      eyebrow: 'இணைந்து திட்டமிடுவோம்',
      title: 'குருவாயூர் வருகிறீர்களா?',
      titleEm: 'அனைத்தையும் எங்களிடம் விடுங்கள்.',
      desc: 'உங்கள் சோறூணு, மேடை நிகழ்ச்சி அல்லது திருமணத் தேதியை வாட்ஸ்அப்பில் பகிருங்கள்.',
      cta: 'வாட்ஸ்அப்பில் பேசுங்கள்',
    },
    footer: {
      tagline: 'சோறூணு, மேடை நிகழ்ச்சிகள், சத்யா விருந்து மற்றும் திருமணங்களுக்கான குருவாயூர் பிரணவம் ஈவெண்ட்ஸ்.',
      explore: 'சேவைகள்',
      contact: 'தொடர்பு',
      info: 'தகவல்',
      note: 'கோவில் சடங்குகள் குருவாயூர் தேவஸ்தானத்தால் நடத்தப்படுகின்றன.',
      rights: 'பிரணவம் ஈவெண்ட்ஸ் · குருவாயூர்',
      homestay: 'பிரணவம் ஹோம்ஸ்டே',
      backToTop: 'மேலே செல்ல',
    },
  },
  te: {
    ribbonTag: 'ఈవెంట్ మేనేజ్‌మెంట్ · గురువాయూర్',
    ribbonLocation: 'ఉత్తర నడ · కేరళ',
    brandSub: 'ఈవెంట్స్ · గురువాయూర్',
    nav: {
      choroonu: 'అన్నప్రాశన',
      events: 'వేడుకలు',
      sadhya: 'సద్య',
      murals: 'చిత్రాలు',
      about: 'మా గురించి',
      stay: 'వసతి',
      bookBtn: 'బుక్ చేయండి',
    },
    hero: {
      eyebrow: 'గురువాయూరులో నమ్మకమైన ఈవెంట్ మేనేజ్‌మెంట్ బృందం',
      titleLine1: 'ఆశీర్వదించిన ఆరంభం.',
      titleEm: 'ఆనందకరమైన వేడుక.',
      multilingualLine: 'అన్నప్రాశన · ചോറൂണ് · சோறூணு · Choroonu',
      desc: 'చిన్నారి అన్నప్రాశన (చోరూణ్), శాస్త్రీయ వేదిక కార్యక్రమాలు, సంప్రదాయ కేరళ సద్య విందు మరియు గురువాయూర్ వివాహాలను ఆత్మీయంగా నిర్వహిస్తాము.',
      primaryCta: 'అన్నప్రాశన ప్లాన్ చేయండి',
      secondaryCta: 'అన్ని సేవలు',
      location: 'పెరుంపిలావిల్ రోడ్, ఉత్తర నడ, గురువాయూర్',
      stampMain: 'స్వాగతం',
      stampSub: 'ప్రణవం ఈవెంట్స్',
      badgeChoroonu: 'అన్నప్రాశన నిపుణులు',
      badgeRating: 'కుటుంబ సంప్రదాయం · గురువాయూర్',
    },
    ticker: [
      'అన్నప్రాశన · CHOROONU · ചോറൂണ് · சோறூணு',
      'పాలడ పాయసంతో కేరళ సద్య విందు',
      'శాస్త్రీయ వేదిక కార్యక్రమాలు & చెండ మేళం',
      'గురువాయూర్ దేవాలయ వివాహాలు',
      '25 నుండి 250+ అతిథుల వరకు',
    ],
    choroonuSpotlight: {
      eyebrow: 'మా ప్రధాన ప్రత్యేకత · #1 సేవ',
      title: 'చిన్నారి తొలి అన్నం.',
      titleEm: 'మరువలేని మధుర క్షణం.',
      subtitleMulti: 'అన్నప్రాశన · చోరూణ్ · Choroonu',
      lead: 'వివాహాల కంటే కూడా అన్నప్రాశన (చోరూణ్) వేడుకలకు మేము అత్యంత ప్రాధాన్యత ఇస్తాము. గురువాయూర్ దర్శనానికి వచ్చే కుటుంబాల కోసం ప్రతి ఏర్పాటూ చేస్తాము.',
      body: 'ఆలయ పూజా కార్యక్రమాన్ని గురువాయూర్ దేవస్థానం నిర్వహిస్తుంది. వేదిక, మల్లెపూల అలంకరణ, దీపారాధన, ఫోటోగ్రఫీ, అరటి ఆకు సద్య విందు, పాలడ పాయసం మరియు వసతి ఏర్పాట్లను మేము చూసుకుంటాము.',
      highlights: [
        { title: 'దర్శన సహాయం', desc: 'ఉత్తర నడ వద్ద కుటుంబానికి అనుకూలమైన సమయ ప్రణాళిక.' },
        { title: 'అన్నప్రాశన సద్య', desc: 'అరటి ఆకుపై పాలడ పాయసంతో కేరళ సంప్రదాయ విందు.' },
        { title: 'మల్లెపూలు & దీపాలు', desc: 'కసవు వస్త్రాలు, తామర పువ్వులు, ఇత్తడి దీపాల అలంకరణ.' },
        { title: 'ఫోటో & వీడియో', desc: 'కుటుంబంలోని ప్రతి చిరునవ్వును అందంగా బంధిస్తాము.' },
      ],
      primaryCta: 'వాట్సాప్‌లో బుక్ చేయండి',
      secondaryCta: 'అన్నప్రాశన గైడ్',
      muralLabel: 'ప్రత్యేక కేరళ మ్యూరల్ చిత్రం',
      muralTitle: 'అన్నప్రాశన · తొలి అన్నం ఆశీస్సు',
    },
    services: {
      eyebrow: 'గురువాయూర్ ఈవెంట్ సేవలు',
      title: 'ప్రతి వేడుక,',
      titleEm: 'ఆప్యాయతల పండుగ.',
      subtitle: 'తెలుగు, తమిళ, మలయాళ కుటుంబాలందరికీ గురువాయూర్‌లో నమ్మకమైన, ఆత్మీయమైన వేడుక ఏర్పాట్లు.',
      priorityTag: 'ప్రధాన ప్రత్యేక సేవ',
      items: [
        { num: '01', tag: 'ప్రధాన వేడుక', title: 'అన్నప్రాశన (చోరూణ్)', multiTitle: 'Choroonu · ചോറൂണ് · சோறூணு', desc: 'చిన్నారి తొలి అన్న వేడుక కోసం హాలు, అలంకరణ, సద్య విందు, ఫోటోగ్రఫీ మరియు కుటుంబ వసతి.', cta: 'ప్లాన్ చేయండి', href: '/celebrations', featured: true },
        { num: '02', tag: 'కళ & సంగీతం', title: 'వేదిక కార్యక్రమాలు', multiTitle: 'Stage Programs & Cultural Shows', desc: 'మోహినీయాట్టం, భరతనాట్యం, కర్ణాటక సంగీతం, చెండ మేళం, సౌండ్, లైటింగ్ & వేదిక అలంకరణ.', cta: 'వివరాలు చూడండి', href: '/contact' },
        { num: '03', tag: 'సంప్రదాయ కళ్యాణం', title: 'గురువాయూర్ వివాహాలు', multiTitle: 'Kalyanam · Traditional Weddings', desc: 'కసవు మల్లె మండపం, తాలప్పొలి స్వాగతం, నాదస్వరం, అతిథి మర్యాదలు మరియు కళ్యాణ సద్య.', cta: 'వివాహ వివరాలు', href: '/contact' },
        { num: '04', tag: 'విందు & కుటుంబం', title: 'సద్య & ఇతర వేడుకలు', multiTitle: 'Sadhya & Family Gatherings', desc: 'నామకరణం, తులాభారం కుటుంబ కలయికలు మరియు 26 రకాల రుచికరమైన కేరళ సద్య విందు.', cta: 'సద్య మెనూ', href: '/food' },
      ],
    },
    sadhya: {
      eyebrow: 'కేరళ ఆతిథ్యపు రుచి',
      title: 'రుచికరమైన సద్య,',
      titleEm: 'పచ్చని అరటి ఆకుపై.',
      subtitle: 'చల్లని క్రీమీ పాలడ పాయసం మరియు అరటి ఆకు సద్య విందు లేకుండా ఏ గురువాయూర్ వేడుకా పూర్తి కాదు.',
      hint: 'వివరాలు తెలుసుకోవడానికి వంటకంపై క్లిక్ చేయండి',
      muralLabel: 'ప్రత్యేక కేరళ మ్యూరల్ చిత్రం',
      muralTitle: 'కేరళ సద్య & పాలడ పాయసం',
      cta: 'సద్య మెనూ ఎంచుకోండి',
      items: dictFallbackItems('en'),
    },
    murals: {
      eyebrow: 'గురువాయూర్ దేవాలయ కళా సంప్రదాయం',
      title: 'బంగారం, పచ్చదనంతో',
      titleEm: 'అందమైన మ్యూరల్ చిత్రాలు.',
      subtitle: 'అన్నప్రాశన, సద్య విందు, నృత్యం, సంగీతం మరియు దైవ ఆశీస్సులను చూపే అద్భుతమైన కేరళ చిత్రాలు.',
      tapHint: 'పెద్దదిగా చూడటానికి చిత్రంపై క్లిక్ చేయండి',
    },
    whyUs: {
      eyebrow: 'గురువాయూర్ సంప్రదాయం',
      title: 'మీకు అండగా ఉండే',
      titleEm: 'కుటుంబ బృందం.',
      desc: 'గురువాయూర్ దేవాలయ సంప్రదాయంతో అనుబంధం ఉన్న ప్రణవం చెరుతయూర్ మన కుటుంబం ఆధ్వర్యంలో నడిచే ఈవెంట్ మేనేజ్‌మెంట్ బృందం.',
      stats: [
        { value: '4', label: 'భాషలు' },
        { value: '250+', label: 'అతిథులు' },
        { value: '#1', label: 'అన్నప్రాశన' },
        { value: '1.4 km', label: 'రైల్వే స్టేషన్' },
      ],
      cta: 'మా కథ',
      homestayCta: 'ప్రణవం హోమ్‌స్టే',
    },
    bookingBanner: {
      eyebrow: 'కలిసి ప్లాన్ చేద్దాం',
      title: 'గురువాయూర్ వస్తున్నారా?',
      titleEm: 'అన్ని ఏర్పాట్లు మాకు వదిలేయండి.',
      desc: 'మీ అన్నప్రాశన తేదీ, వేదిక కార్యక్రమం లేదా వివాహ వివరాలను వాట్సాప్‌లో పంపండి.',
      cta: 'వాట్సాప్‌లో మాట్లాడండి',
    },
    footer: {
      tagline: 'అన్నప్రాశన, వేదిక కార్యక్రమాలు, సద్య విందు మరియు వివాహాల కోసం గురువాయూర్ ప్రణవం ఈవెంట్స్.',
      explore: 'సేవలు',
      contact: 'సంప్రదించండి',
      info: 'సమాచారం',
      note: 'ఆలయ పూజలు మరియు అన్నదానం గురువాయూర్ దేవస్థానం ద్వారా నిర్వహించబడతాయి.',
      rights: 'ప్రణవం ఈవెంట్స్ · గురువాయూర్',
      homestay: 'ప్రణవం హోమ్‌స్టే',
      backToTop: 'పైకి వెళ్లండి',
    },
  },
};

function dictFallbackItems(lang: Lang) {
  return lang === 'en'
    ? [
        { id: 'palada', name: 'Palada Payasam', local: 'പാലട · பாயசம் · పాయసం', color: '#F5E4C8', tag: 'SIGNATURE SWEET', desc: 'Slow-simmered tender milk & rice ada reduced for hours until blush-ivory, silky, and irresistibly creamy with toasted cashews.' },
        { id: 'rice', name: 'Matta Rice & Parippu', local: 'ചോറ് · சாதம் · అన్నం', color: '#FFF7E4', tag: 'HEART OF THE LEAF', desc: 'Steaming Kerala rice kissed with golden moong dal and fragrant melted cow ghee, the auspicious anchor of every Sadhya.' },
        { id: 'sambar', name: 'Temple Sambar', local: 'സാമ്പാർ · சாம்பார் · సాంబార్', color: '#C8662E', tag: 'WARM SPICE', desc: 'Roasted coriander, shallots, drumsticks, and country vegetables simmered in tangy tamarind comfort.' },
        { id: 'avial', name: 'Creamy Avial', local: 'അവിയൽ · அவியல் · అవియల్', color: '#DFCA6E', tag: 'COCONUT VELVET', desc: 'Seven heirloom vegetables folded into freshly ground coconut, cumin, green chilli, curd, and raw coconut oil.' },
        { id: 'thoran', name: 'Cabbage & Bean Thoran', local: 'തോരൻ · பொரியல் · తోరన్', color: '#6E9A4E', tag: 'FRESH CRUNCH', desc: 'Crisp garden greens lightly tossed with snowy grated coconut, curry leaves, and mustard crackle.' },
        { id: 'injipuli', name: 'Inji Puli', local: 'ഇഞ്ചി പുളി · இஞ்சி · అల్లం', color: '#5A2B1D', tag: 'SWEET & TANGY', desc: 'Caramelized ginger, jaggery, and aged tamarind relish: rich, glossy, and deeply aromatic.' },
        { id: 'pappadam', name: 'Golden Pappadam', local: 'പപ്പടം · அப்பளம் · అప్పడం', color: '#E8B85C', tag: 'CRISPY JOY', desc: 'Hand-rolled black-gram crisps puffed to buttery golden clouds, ready to crumble over rice and payasam.' },
        { id: 'chips', name: 'Upperi & Sharkara', local: 'ഉപ്പേരി · சிப்ஸ் · చిప్స్', color: '#D99A2E', tag: 'FESTIVE BITE', desc: 'Paper-thin Nendran banana chips fried in pure coconut oil alongside jaggery-coated ginger-kissed bites.' },
        { id: 'pazham', name: 'Poovan Pazham', local: 'പൂവൻ പഴം · வாழை · అరటి', color: '#F0CF52', tag: 'FINAL BLESSING', desc: 'Sun-ripened small sweet Kerala plantain paired traditionally with creamy payasam and crushed pappadam.' },
      ]
    : [];
}

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dictionary;
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  t: dict.en,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('pranavam-lang') as Lang | null;
      if (saved && saved in dict) setLangState(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem('pranavam-lang', next);
    } catch {
      // ignore
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: dict[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
