export interface MuralEntry {
  id: string;
  src: string;
  alt: string;
  category: string;
  title: string;
  subtitle: string;
  isNew?: boolean;
  story: string;
  significance: string;
  relatedHref: string;
  relatedLabel: string;
  whatsappText: string;
}

export const HOMESTAY_URL = 'https://pranavamhomestay.in/';

export const MURALS: MuralEntry[] = [
  {
    id: 'krishna-flute',
    src: '/mural-saraswati.jpg',
    alt: 'Traditional Kerala mural of Lord Krishna playing the flute beside two peacocks under a flowering Kadamba tree',
    category: 'GURUVAYUR BLESSING',
    title: 'Krishna · The Forest Flute',
    subtitle: 'Inspired by Guruvayurappan’s timeless grace',
    story:
      'Painted in classic mineral vermilion, ivory, turmeric gold, and peacock indigo, this Guruvayur mural depicts Lord Krishna playing the bamboo flute beneath a blooming Kadamba tree flanked by two attentive peacocks.',
    significance:
      'Families bring their little ones to Guruvayur seeking Guruvayurappan’s joyful blessing for Choroonu, naming ceremonies, and weddings. This artwork sets the serene devotional tone for every celebration we host.',
    relatedHref: '/celebrations',
    relatedLabel: 'Explore Choroonu Planning',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to enquire about a Choroonu celebration in Guruvayur.',
  },
  {
    id: 'choroonu',
    src: '/mural-choroonu.jpg',
    alt: 'Bespoke Kerala mural of a mother in kasavu saree feeding her smiling baby during the auspicious Choroonu ceremony',
    category: 'CHOROONU SPECIAL',
    title: 'Choroonu · First Rice Blessing',
    subtitle: 'ചോറൂണ് · சோறூணு · అన్నప్రాశన',
    isNew: true,
    story:
      'A mother dressed in ivory-and-gold kasavu silk gently offers the very first spoonful of warm rice and sweet payasam to her laughing baby beside a fresh banana leaf, a lit five-wick brass nilavilakku lamp, and a lotus-filled uruli.',
    significance:
      'Choroonu (Annaprasham) is Pranavam Events’ #1 specialty. After the temple ritual at Guruvayur Devaswom, we arrange your floral hall, traditional brass lamps, photography, Sadhya feast, and family hospitality.',
    relatedHref: '/celebrations',
    relatedLabel: 'Plan Your Choroonu',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to book event coordination for a Choroonu ceremony in Guruvayur.',
  },
  {
    id: 'sadhya',
    src: '/mural-sadhya-feast.jpg',
    alt: 'Bespoke Kerala mural of an emerald banana leaf Sadhya feast beneath a brass uruli of creamy Palada Payasam',
    category: 'SADHYA & PAYASAM',
    title: 'The Grand Sadhya Feast',
    subtitle: 'Banana-leaf hospitality & Palada Payasam',
    isNew: true,
    story:
      'Set on crackled ivory temple plaster with a lotus-and-vine frame, a fresh emerald plantain leaf showcases rice with dal and ghee, sambar, avial, thoran, inji puli, banana chips, pappadam, and ripe plantain beneath a steaming brass uruli of cashew-and-raisin Palada Payasam.',
    significance:
      'Food is the warm heart of every Kerala milestone. We curate authentic 18-dish and 26-dish vegetarian Sadhya feasts with slow-simmered Palada Payasam for 25 to 250+ guests.',
    relatedHref: '/food',
    relatedLabel: 'Explore Sadhya Menu',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to enquire about a Sadhya and Palada Payasam feast in Guruvayur.',
  },
  {
    id: 'wedding',
    src: '/mural-wedding-kalyanam.jpg',
    alt: 'Bespoke Kerala mural of a traditional Guruvayur wedding couple in kasavu silk with jasmine garlands and Thalappoli bearers',
    category: 'GURUVAYUR KALYANAM',
    title: 'Traditional Temple Wedding',
    subtitle: 'കല്യാണം · திருமணம் · వివాహం',
    isNew: true,
    story:
      'Beneath a carved wooden floral mandapam and tiled Kerala temple roofs, a bride and groom dressed in luminous kasavu silk exchange fresh jasmine garlands beside a glowing nilavilakku while graceful Thalappoli bearers hold lit brass plates.',
    significance:
      'From kasavu-and-jasmine mandapam decor to Thalappoli welcomes, Nadaswaram, guest transport, and grand Kalyana Sadhya, our family team coordinates every wedding detail near North Nada.',
    relatedHref: '/events',
    relatedLabel: 'Explore Wedding Services',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to plan a traditional wedding (Kalyanam) in Guruvayur.',
  },
  {
    id: 'vishnu',
    src: '/vishnu-kerala-mural.jpg',
    alt: 'Kerala mural of Guruvayurappan, Lord Vishnu, holding conch and chakra on a blooming lotus',
    category: 'GURUVAYURAPPAN',
    title: 'Lord Vishnu · Lotus Grace',
    subtitle: 'Guardian deity of Guruvayur',
    story:
      'Painted in traditional sky-blue mineral pigment with golden crown, fragrant flower garlands, conch (shankha), and discus (chakra), Lord Vishnu stands serene atop a full-blooming pink lotus framed by curling ochre vines.',
    significance:
      'Pranavam Cheruthayoor Mana is one of the 13 hereditary families linked to Guruvayur Temple traditions. Every event we manage carries that spirit of calm devotion and quiet respect.',
    relatedHref: '/about',
    relatedLabel: 'Read Our Story',
    whatsappText:
      'Namaskaram Pranavam Events! We are visiting Guruvayur and would like help planning our family event.',
  },
  {
    id: 'chenda',
    src: '/mural-kerala-musicians.jpg',
    alt: 'Kerala mural of traditional temple performers playing chenda drum and ilathalam cymbals',
    category: 'STAGE & RHYTHM',
    title: 'Chenda & Ilathalam Rhythm',
    subtitle: 'Live percussion, music & classical dance',
    story:
      'Two vibrant temple performers in traditional ivory skirts and gold crowns beat a wooden chenda drum and ring brass ilathalam cymbals amid swirling white clouds and blooming blossoms.',
    significance:
      'We curate cultural stage programs for Choroonu receptions, weddings, and temple-town gatherings: Chenda Melam, Panchavadyam, Mohiniyattam, Bharatanatyam, Carnatic concerts, sound, and warm stage lighting.',
    relatedHref: '/events',
    relatedLabel: 'Book Stage Programs',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to book a classical stage program or Chenda Melam in Guruvayur.',
  },
  {
    id: 'ganesha',
    src: '/ganesha-kerala-mural.jpg',
    alt: 'Kerala mural of Lord Ganesha holding a bowl of modak sweets among pink lotuses',
    category: 'AUSPICIOUS START',
    title: 'Ganesha · Sacred Beginnings',
    subtitle: 'Remover of obstacles, bringer of joy',
    story:
      'Seated on an expansive pink lotus against deep temple terracotta, Lord Ganesha holds a brass bowl of golden modak sweets while blessing devotees with his raised right hand, accompanied by his loyal mouse below.',
    significance:
      'Every auspicious gathering, from a baby’s Choroonu to a family wedding, begins with lighting the nilavilakku and seeking Ganesha’s blessing for harmony and smooth celebration.',
    relatedHref: '/contact',
    relatedLabel: 'Start Planning Now',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to plan an upcoming auspicious family celebration in Guruvayur.',
  },
  {
    id: 'gajalakshmi',
    src: '/mural-krishna-flute.jpg',
    alt: 'Kerala mural of Goddess Gajalakshmi bathed by two white elephants on a blooming lotus',
    category: 'PROSPERITY',
    title: 'Gajalakshmi · Lotus Blessing',
    subtitle: 'Abundance, warmth & graceful hospitality',
    story:
      'Two regal white elephants shower sacred waters from upturned pots over Goddess Lakshmi seated in emerald and crimson silk upon a lotus, symbolizing lasting abundance and joyful family homes.',
    significance:
      'Her blessing inspires the welcoming warmth of both Pranavam Events and our sister heritage property, Pranavam Cheruthayoor Mana Homestay.',
    relatedHref: '/stay',
    relatedLabel: 'Stay at Pranavam Homestay',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to ask about event arrangements and nearby homestay options.',
  },
  {
    id: 'saraswati',
    src: '/mural-shiva-nataraja.jpg',
    alt: 'Kerala mural of Goddess Saraswati playing the veena seated on a lotus beside a white swan',
    category: 'MUSIC & LEARNING',
    title: 'Saraswati · Saptaha & Music',
    subtitle: 'Inspiration for Saptaha Vayana, concerts & Vidyarambham',
    story:
      'Dressed in luminous cream-and-gold kasavu robes, Goddess Saraswati plays a carved wooden veena atop a snowy lotus while holding palm-leaf manuscripts, accompanied by a serene white swan.',
    significance:
      'Represents our 7-day private Saptaha Vayana (Bhagavatham & Narayaneeyam) readings, Carnatic music concerts, Vidyarambham mornings, and calm cultural events in Guruvayur.',
    relatedHref: '/events#saptaha',
    relatedLabel: 'Explore Saptaha Vayana',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to enquire about a 7-day private Saptaha Vayana or classical music event in Guruvayur.',
  },
  {
    id: 'nataraja',
    src: '/mural-lakshmi.jpg',
    alt: 'Kerala mural of Lord Shiva Nataraja performing the cosmic dance inside a ring of golden flames',
    category: 'CLASSICAL DANCE',
    title: 'Shiva Nataraja · Cosmic Dance',
    subtitle: 'Spirit of rhythm, grace & stagecraft',
    story:
      'Framed within a deep indigo circle ringed with golden flames, Lord Shiva Nataraja dances in timeless equilibrium, bearing the damaru drum and sacred fire while golden lotus vines curl across the plaster borders.',
    significance:
      'Honouring Kerala’s classical dance lineage, our event team arranges stage backdrops, ambient lighting, floral wings, and sound for Mohiniyattam, Bharatanatyam, and Kathakali evenings.',
    relatedHref: '/events',
    relatedLabel: 'View Stage Services',
    whatsappText:
      'Namaskaram Pranavam Events! We would like to arrange a classical dance stage program in Guruvayur.',
  },
];

export function getMuralById(id: string): MuralEntry {
  return MURALS.find((m) => m.id === id) || MURALS[0];
}
