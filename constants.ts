import { Rider } from './types';

export const RIDERS: Rider[] = [
  {
    id: '1',
    name: 'Alex "Nitro" Kim',
    motorcycle: 'Yamaha R6',
    image: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Master of high-speed wheelies and tech tricks.',
    bio: 'Alex joined WAYZZY in 2021 and has since redefined what is possible on a middleweight supersport. With over 10 years of experience, Nitro is the technical backbone of the crew.',
    achievements: ['1st Place - Freestyle Nationals 2023', 'X-Games Invite 2024'],
    instagram: '@nitro_kim',
    gallery: [
      'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?auto=format&fit=crop&q=80&w=800',
    ]
  },
  {
    id: '2',
    name: 'Sarah "Blade" V.',
    motorcycle: 'Kawasaki ZX-6R',
    image: 'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Aggressive street specialist and drift queen.',
    bio: 'Sarah brought a new level of aggression to the team. Her signature drifting stunts have become legendary in the urban stunt scene.',
    achievements: ['Drift Queen 2022', 'Featured in Street Elite Magazine'],
    instagram: '@blade_v_stunts',
    gallery: [
      'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1614165933393-4a11b660c2ec?auto=format&fit=crop&q=80&w=800',
    ]
  },
  {
    id: '3',
    name: 'Jax "Ghost" Rivera',
    motorcycle: 'Honda CBR600RR',
    image: 'https://images.unsplash.com/photo-1614165933393-4a11b660c2ec?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Elite precision rider focusing on urban flow.',
    bio: 'Ghost Rivera is known for his silent precision. He treats the city as his playground, executing complex sequences with effortless grace.',
    achievements: ['Precision Flow Award 2023'],
    instagram: '@ghost_rivera',
    gallery: [
      'https://images.unsplash.com/photo-1614165933393-4a11b660c2ec?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800',
    ]
  },
  {
    id: '4',
    name: 'Leo "Mamba" Rossi',
    motorcycle: 'Triumph Street Triple',
    image: 'https://images.unsplash.com/photo-1511210352282-9599d91f6920?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Naked bike master and crowd favorite.',
    bio: 'Mamba Rossi brings a unique style to the team, favoring naked bikes for their raw mechanical connection.',
    achievements: ['Crowd Choice - EuroStunt 2023'],
    instagram: '@mamba_rossi',
    gallery: [
      'https://images.unsplash.com/photo-1511210352282-9599d91f6920?auto=format&fit=crop&q=80&w=800',
    ]
  }
];

export const BRAND = {
  name: 'WAYZZY',
  title: 'Ride Beyond Limits',
  subtitle: 'Elite Stunt Riders Community',
  about: 'WAYZZY is not just a team; it is an exclusive standard of motorcycle stunts. We focus on premium performance, technical mastery, and an unbreakable community. Only the elite survive the cut.',
  email: 'contact@wayzzy.cc',
  instagram: '@wayzzy_official'
};
