export interface GalleryPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: 'wedding' | 'corporate' | 'modelling';
  caption?: string;
}

export interface CoupleTestimonial {
  couple: string;
  location: string;
  quote: string;
  image: GalleryPhoto;
}

export const HERO_SLIDES = [
  {
    id: 'wedding',
    title: 'Rejoice Wedding Moments',
    description:
      'We understand it’s the special day of your life, and our team of expert event managers takes care to get such wonderful moments captured well.',
    image: '/images/hero/slide-1-wedding.jpg',
    alt: 'Gold wedding rings resting in a couple’s hands alongside embroidered sherwani sleeves and bridal bangles',
    width: 1394,
    height: 604,
    href: '/wedding-events/',
    ctaLabel: 'Explore Wedding Events',
  },
  {
    id: 'colors',
    title: 'Capturing Colors of Life',
    description:
      'While you rely on us to make your function special, we leave no stone unturned to let you add more colors to your life and let you enjoy your events, programs, and functions.',
    image: '/images/hero/slide-2-colors.jpg',
    alt: 'Guests dancing in vibrant saris beneath warm golden fairy lights at an evening Indian celebration',
    width: 2560,
    height: 1133,
    href: '/gallery-2/',
    ctaLabel: 'View Gallery',
  },
  {
    id: 'corporate',
    title: 'Plan your corporate events with us',
    description:
      'We let you enjoy your office and team events and take care of the complete function — whether it’s a small or big function, get-together, seminar, annual function, product launch, or client and vendor partner meet, we handle them easily.',
    image: '/images/hero/slide-3-corporate.jpg',
    alt: 'Panelists speaking on stage at the Tata Steel Junior Kolkata Literary Meet managed by Acto Snug',
    width: 2003,
    height: 890,
    href: '/corporateacademic-events/',
    ctaLabel: 'Corporate & Academic Events',
  },
  {
    id: 'fest',
    title: 'Empowering Moments and Events',
    description:
      'Our energetic team cares to make your special event amazing and outstanding. We handle all events and parties like birthday parties, naming ceremony, wedding anniversary, housewarming, reception function, employee engagement, farewell, and outdoor events for groups.',
    image: '/images/hero/slide-4-fest.jpg',
    alt: 'Live stage concert performance by Stebin Ben with dynamic red LED framing and stage lighting',
    width: 2044,
    height: 897,
    href: '/enquiry/',
    ctaLabel: 'Enquire for Your Event',
  },
] as const;

export const AWARD_BANNER: GalleryPhoto = {
  src: '/images/brand/header-banner.jpg',
  alt: 'Acto Snug team receiving an event management trophy on stage',
  width: 1500,
  height: 407,
  category: 'corporate',
};

export const CONTACT_FLYER: GalleryPhoto = {
  src: '/images/contact/contact-004.jpg',
  alt: 'Acto Snug wedding planning flyer showing catering, haldi seating, aisle decor, services, and Bokaro office contact details',
  width: 1587,
  height: 2245,
  category: 'wedding',
};

export const WEDDING_PHOTOS: GalleryPhoto[] = [
  {
    src: '/images/wedding/wedding-1-22.jpg',
    alt: 'Abhijeet and Shiwani standing together in red and gold wedding attire beneath green floral decor',
    width: 1363,
    height: 2048,
    category: 'wedding',
    caption: 'Abhijeet & Shiwani — Dhanbad',
  },
  {
    src: '/images/wedding/wedding-1-20.jpg',
    alt: 'Akshat and Shalini portrait in dark embroidered sherwani and crimson bridal lehenga',
    width: 1363,
    height: 2048,
    category: 'wedding',
    caption: 'Akshat & Shalini — Bokaro',
  },
  {
    src: '/images/wedding/wedding-1-19.jpg',
    alt: 'Rishabh and Akanksha in mint sherwani and green-and-magenta silk saree portrait',
    width: 1363,
    height: 2048,
    category: 'wedding',
    caption: 'Rishabh & Akanksha — Canada & Patna',
  },
  {
    src: '/images/wedding/wedding-1-18.jpg',
    alt: 'Couple in pastel lavender gown and ivory sherwani beneath warm candlelit stage drapes',
    width: 1639,
    height: 2048,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-17.jpg',
    alt: 'Couple in coordinated lilac evening gown and suit under purple reception lighting',
    width: 1536,
    height: 2048,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-16.jpg',
    alt: 'Groom in ivory turban and sherwani with bride in deep maroon embroidered lehenga',
    width: 1536,
    height: 2048,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-15.jpg',
    alt: 'Bride and groom wearing floral garlands against a soft pink and white backdrop',
    width: 1440,
    height: 1800,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-14.jpg',
    alt: 'Couple seated and standing beside a golden ornate chair beneath a dark floral arch',
    width: 1440,
    height: 1800,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-13.jpg',
    alt: 'Candid ring exchange ceremony moment with groom slipping a ring onto the bride’s hand',
    width: 1536,
    height: 2048,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-12.jpg',
    alt: 'Couple in dark tailored suit and shimmering slate-blue lehenga surrounded by warm marigolds',
    width: 1536,
    height: 2048,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-11.jpg',
    alt: 'Engagement portrait of couple posing back-to-back in grey gown and navy waistcoat',
    width: 1537,
    height: 2048,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-10.jpg',
    alt: 'Bride and groom seated on stage framed by white flowers and warm fairy-light curtains',
    width: 1440,
    height: 960,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-9.jpg',
    alt: 'Newlyweds seated in pink and ivory wedding attire with fresh flower garlands',
    width: 960,
    height: 1708,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-8.jpg',
    alt: 'Couple in red turban and embroidered lehenga standing before a bright floral wall',
    width: 960,
    height: 1708,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-7.jpg',
    alt: 'Bride resting her head against the groom’s shoulder in crimson and ivory wedding wear',
    width: 960,
    height: 1708,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-6.jpg',
    alt: 'Outdoor night wedding portrait with golden bokeh lights behind the smiling couple',
    width: 960,
    height: 1708,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-5.jpg',
    alt: 'Evening couple portrait in black tuxedo and crimson silk saree against night foliage',
    width: 1440,
    height: 960,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-4.jpg',
    alt: 'Close couple portrait under vibrant blue and amber event stage lighting',
    width: 1440,
    height: 1800,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-3.jpg',
    alt: 'Couple in emerald kurta and champagne lehenga beneath hanging floral garlands',
    width: 1537,
    height: 2048,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-2.jpg',
    alt: 'Moody portrait of groom behind bride wearing a traditional red and gold Banarasi saree under a chandelier',
    width: 1080,
    height: 1353,
    category: 'wedding',
  },
  {
    src: '/images/wedding/wedding-1-1.jpg',
    alt: 'Bride in red veil and groom in ivory sherwani walking beneath warm chandelier lights',
    width: 1080,
    height: 1350,
    category: 'wedding',
  },
];

export const COUPLE_TESTIMONIALS: CoupleTestimonial[] = [
  {
    couple: 'Abhijeet & Shiwani',
    location: 'Dhanbad',
    quote:
      'Fantastic experience! Acto Snug exceeded our expectations. Professional team, flawless execution, and attention to detail. Highly recommend for any event in Dhanbad. Five stars isn’t enough, keep shining!',
    image: WEDDING_PHOTOS[0],
  },
  {
    couple: 'Akshat & Shalini',
    location: 'Bokaro',
    quote:
      'Outstanding job! They handled our event in Bokaro flawlessly. Professional, creative, and attentive to details. Highly recommend for any event in Bokaro.',
    image: WEDDING_PHOTOS[1],
  },
  {
    couple: 'Rishabh & Akanksha',
    location: 'Canada & Patna',
    quote:
      'Stunning! Our photographer captured the essence of our special day perfectly! Booked from Canada for the groom’s side and Patna for the bride’s side, he seamlessly blended both cultures. Unforgettable memories, exceptional quality, and professionalism. Highly recommend!',
    image: WEDDING_PHOTOS[2],
  },
];

export const CORPORATE_PHOTOS: GalleryPhoto[] = [
  { src: '/images/corporate/actosnug-corp-img-001-1.jpg', alt: 'Outdoor evening Mercedes-Benz showroom launch illuminated in magenta lighting', width: 1080, height: 810, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-2.jpg', alt: 'Mercedes-Benz branded photo backdrop and step-and-repeat wall inside showroom', width: 1080, height: 809, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-3.jpg', alt: 'New Mercedes-Benz C-Class showroom display lettering and launch signage', width: 1080, height: 810, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-4.jpg', alt: 'Buffet catering counter lit in ambient violet and amber event lighting', width: 1080, height: 810, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-5.jpg', alt: 'Red carpet entrance with velvet stanchions welcoming guests to Mercedes-Benz event', width: 1080, height: 810, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-6.jpg', alt: 'Live saxophonist performing beside the unveiled white Mercedes-Benz C-Class', width: 854, height: 640, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-7.jpg', alt: 'Crowds visiting outdoor exhibition canopies at an Acto Snug managed corporate fair', width: 960, height: 687, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-8.jpg', alt: 'Guests gathered outside colourful promotional tents during a campus and corporate expo', width: 960, height: 690, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-9.jpg', alt: 'Exhibition stall displaying patterned textiles and merchandise under canopy', width: 960, height: 683, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-10.jpg', alt: 'Himalaya Youth Eternity branded registration desk and backdrop standee', width: 960, height: 540, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-11.jpg', alt: 'Round-table conference hall arranged for the Himalaya Youth Eternity corporate meet', width: 960, height: 540, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-12.jpg', alt: 'Event coordinators welcoming attendees at the Himalaya Youth Eternity registration counter', width: 960, height: 540, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-13.jpg', alt: 'Poundwize trade show booth with backlit wall frames, currency motifs, and seating', width: 960, height: 720, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-14.jpg', alt: 'Custom illustrated skyline wall inside the Poundwize exhibition pavilion', width: 960, height: 720, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-15.jpg', alt: 'Angled view of illuminated Poundwize booth displays and consultation table', width: 960, height: 720, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-16.jpg', alt: 'Evening lighting across the custom desert-and-skyline trade exhibition mural', width: 960, height: 720, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-17.jpg', alt: 'Interactive multi-screen gaming and display zone inside a corporate activation hall', width: 960, height: 540, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-18.jpg', alt: 'Attendees engaging with mounted interactive display screens during a brand activation', width: 960, height: 540, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-19.jpg', alt: 'Auditorium stage bathed in violet LED grid panels and projection screen', width: 1080, height: 810, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-20.jpg', alt: 'Side angle of illuminated concert stage rigging and backlit grid backdrop', width: 890, height: 667, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-21.jpg', alt: 'Blue and violet lit corporate auditorium stage prepared for a keynote presentation', width: 1080, height: 810, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-22.jpg', alt: 'Curved arch backdrop with cyan drape lighting facing rows of auditorium seats', width: 641, height: 426, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-23.jpg', alt: 'Illuminated mosaic LED dance floor inside a banquet hall gala dinner', width: 1080, height: 718, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-24.jpg', alt: 'Formal dinner seating beneath hanging lantern chandeliers and teal ceiling lighting', width: 1080, height: 607, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-25.jpg', alt: 'Candlelit cocktail high-top table draped in champagne cloth and bronze ribbon', width: 640, height: 960, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-26.jpg', alt: 'Architectural white floral frame installation with warm pillar candles at reception hall', width: 640, height: 960, category: 'corporate' },
  { src: '/images/corporate/actosnug-corp-img-001-27.jpg', alt: 'Lush green hedge photo wall crowned with red and white roses and warm uplights', width: 640, height: 640, category: 'corporate' },
];

export const MODELLING_GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: '/images/gallery/actosnug-modeling-portfolio-img-001-3.jpg', alt: 'Traditional Bengali bridal modelling portrait in red silk saree and gold jewellery against gold sequins', width: 1080, height: 1620, category: 'modelling' },
  { src: '/images/gallery/actosnug-modeling-portfolio-img-001-5.jpg', alt: 'Bridal portfolio portrait in emerald velvet blouse, gold choker, and peach veil', width: 607, height: 960, category: 'modelling' },
  { src: '/images/gallery/actosnug-modeling-portfolio-img-001-1.jpg', alt: 'Close-up editorial bridal portrait wearing red embroidered veil and kundan jewellery', width: 1080, height: 1620, category: 'modelling' },
  { src: '/images/gallery/actosnug-modeling-portfolio-img-001-14.jpg', alt: 'Studio fashion portrait of model in white lace bridal gown and veil', width: 1080, height: 1620, category: 'modelling' },
  { src: '/images/gallery/actosnug-LoveinairMajor-Bhartendu-Pragya-1024x683.jpg', alt: 'Pre-wedding outdoor portrait of Major Bhartendu and Pragya forming a heart silhouette against misty hills', width: 1024, height: 683, category: 'wedding' },
  { src: '/images/gallery/actosnug-modeling-portfolio-img-001-11.jpg', alt: 'Outdoor fashion portfolio portrait of model in navy embroidered saree beside bamboo', width: 640, height: 960, category: 'modelling' },
  { src: '/images/gallery/7903-683x1024.jpg', alt: 'Traditional Bengali bride wearing shola mukut headpiece and holding sindoor kouta', width: 683, height: 1024, category: 'modelling' },
  { src: '/images/gallery/actosnug-modeling-portfolio-img-001-9.jpg', alt: 'Close-up bridal makeup portfolio shot in emerald velvet ensemble and peach dupatta', width: 640, height: 960, category: 'modelling' },
];

// Matches the exact 17-image sequence on /gallery-2/ (8 unique + 9 corporate reused)
export const GALLERY_2_PHOTOS: GalleryPhoto[] = [
  ...MODELLING_GALLERY_PHOTOS,
  CORPORATE_PHOTOS[23], // corp 24
  CORPORATE_PHOTOS[21], // corp 22
  CORPORATE_PHOTOS[18], // corp 19
  CORPORATE_PHOTOS[16], // corp 17
  CORPORATE_PHOTOS[14], // corp 15
  CORPORATE_PHOTOS[10], // corp 11
  CORPORATE_PHOTOS[8],  // corp 9
  CORPORATE_PHOTOS[7],  // corp 8
  CORPORATE_PHOTOS[0],  // corp 1
];
