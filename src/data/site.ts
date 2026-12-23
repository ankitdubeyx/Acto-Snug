export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: 'YouTube' | 'Instagram' | 'Facebook' | 'Google';
  href: string;
}

export interface DriveSample {
  label: string;
  description: string;
  href: string;
}

export interface YouTubePlaylist {
  title: string;
  listId: string;
  embedUrl: string;
  playlistUrl: string;
  thumbnail: string;
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://actosnug.com').replace(/\/$/, '');

export const SITE = {
  name: 'Acto Snug',
  legalName: 'ActoSnug',
  tagline: 'Because in your dreams every detail matters',
  foundingYear: 2016,
  foundingCity: 'Kolkata',
  logo: {
    src: '/images/brand/logo-512.png',
    alt: 'Acto Snug circular seal logo',
    width: 512,
    height: 512,
  },
  phone: {
    display: '+91 6207890190',
    raw: '6207890190',
    telHref: 'tel:+916207890190',
    whatsappHref: 'https://wa.me/916207890190?text=Hi%20team%2C%20I%20am%20looking%20for',
  },
  headerNav: [
    { label: 'Home', href: '/' },
    { label: 'Wedding Events', href: '/wedding-events/' },
    { label: 'Modelling & Portfolio', href: '/modelling-portfolio/' },
    { label: 'Corporate & Academic Events', href: '/corporateacademic-events/' },
    { label: 'Contact Us', href: '/contact/' },
  ] satisfies NavLink[],
  footerPages: [
    { label: 'How it Works', href: '/how-it-works/' },
    { label: 'FAQs', href: '/faqs/' },
    { label: 'About Us', href: '/about/' },
    { label: 'Enquiry', href: '/enquiry/' },
    { label: 'Gallery', href: '/gallery-2/' },
  ] satisfies NavLink[],
  aboutFooter:
    'From creative concept to flawless execution, we always feel privileged to host your family or corporate events. Being in the event industry, we serve family functions and assist companies and brands happily to remain your preferred top event management partner.',
  driveSamples: [
    {
      label: 'SFX Video Sample',
      description: 'Special effects clips on Google Drive',
      href: 'https://drive.google.com/drive/folders/1WruOtR_d4c1OUj5hime6toEIbUfr9-vp?usp=sharing',
    },
    {
      label: 'Theme Decor Sample',
      description: 'Stage and theme decor sets on Google Drive',
      href: 'https://drive.google.com/drive/folders/17SX6sZManLAB5280LwxjP-tQjZCGl2Tm?usp=sharing',
    },
    {
      label: 'E-Invitation Sample',
      description: 'Digital invite samples on Google Drive',
      href: 'https://drive.google.com/drive/folders/1i8Rds6kosjrWfXUNOFi7a4vGDRHCpn9U?usp=sharing',
    },
    {
      label: 'Fireworks Sample',
      description: 'Fireworks showcase on Google Drive',
      href: 'https://drive.google.com/drive/folders/1XyeliXHSdiq7b_ma1FE6ktEnyk2lASo3?usp=sharing',
    },
  ] satisfies DriveSample[],
  socials: [
    { label: 'YouTube', href: 'https://www.youtube.com/@actosnug' },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/actosnug?utm_source=ig_web_button_share_sheet&igsh=MXVuZ2hpc3lzdjN5bQ==',
    },
    { label: 'Facebook', href: 'https://www.facebook.com/share/1EiQx7gP53/' },
    { label: 'Google', href: 'https://share.google/64snHRWwfZP9Vai2s' },
  ] satisfies SocialLink[],
  youtubeHeading: 'We let our work speak better for us',
  youtubePlaylists: [
    {
      title: 'Pre Wed by Acto Snug',
      listId: 'PL5Li3Nvv57x5YyixXzoDbXOsYMEw8sYaJ',
      embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL5Li3Nvv57x5YyixXzoDbXOsYMEw8sYaJ&autoplay=1',
      playlistUrl: 'https://www.youtube.com/playlist?list=PL5Li3Nvv57x5YyixXzoDbXOsYMEw8sYaJ',
      thumbnail: '/images/gallery/actosnug-LoveinairMajor-Bhartendu-Pragya-1024x683.jpg',
    },
    {
      title: 'Teaser by Acto Snug',
      listId: 'PL5Li3Nvv57x7FPLXzDnQmob1dOro0Immm',
      embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL5Li3Nvv57x7FPLXzDnQmob1dOro0Immm&autoplay=1',
      playlistUrl: 'https://www.youtube.com/playlist?list=PL5Li3Nvv57x7FPLXzDnQmob1dOro0Immm',
      thumbnail: '/images/wedding/wedding-1-5.jpg',
    },
    {
      title: 'Kids Shoot by Acto Snug',
      listId: 'PL5Li3Nvv57x6AAr0O8lJypgxM30nz-0wl',
      embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL5Li3Nvv57x6AAr0O8lJypgxM30nz-0wl&autoplay=1',
      playlistUrl: 'https://www.youtube.com/playlist?list=PL5Li3Nvv57x6AAr0O8lJypgxM30nz-0wl',
      thumbnail: '/images/wedding/wedding-1-10.jpg',
    },
  ] satisfies YouTubePlaylist[],
  areasServed: [
    'Kolkata',
    'Delhi NCR',
    'Mumbai',
    'Bangalore',
    'Hyderabad',
    'Pune',
    'Bokaro',
    'Deoghar',
    'West Bengal',
    'Jharkhand',
    'Bihar',
    'Madhya Pradesh',
    'Uttar Pradesh',
    'Uttarakhand',
    'Haryana',
    'Odisha',
    'Assam',
    'Rajasthan',
    'Gujarat',
    'Chhattisgarh',
    'Andhra Pradesh',
    'Manipur',
  ],
};
