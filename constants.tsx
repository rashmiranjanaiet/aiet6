
import React from 'react';
import type { Department, CampusLifeItem } from './types';

// Icons
const ComputerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const MechanicalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const CivilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const ElectricalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const LibraryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
    </svg>
);

const SportsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 110-18 9 9 0 010 18z" />
    </svg>
);

const HostelIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);


export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Departments', href: '#departments' },
  { name: 'Campus Life', href: '#campus-life' },
  { name: 'Video Gen', href: '#video-generator' },
  { name: 'Contact', href: '#contact' },
];

export const DEPARTMENTS: Department[] = [
  {
    name: 'Computer Science & Engineering',
    description: 'Cutting-edge curriculum focusing on AI, machine learning, and software development to prepare students for the tech industry.',
    icon: <ComputerIcon />,
    imageUrl: 'https://picsum.photos/seed/cs/600/400',
  },
  {
    name: 'Mechanical Engineering',
    description: 'A comprehensive program covering robotics, thermodynamics, and manufacturing, blending theory with hands-on experience.',
    icon: <MechanicalIcon />,
    imageUrl: 'https://picsum.photos/seed/mech/600/400',
  },
  {
    name: 'Civil Engineering',
    description: 'Focused on sustainable infrastructure, structural design, and urban planning for building the world of tomorrow.',
    icon: <CivilIcon />,
    imageUrl: 'https://picsum.photos/seed/civil/600/400',
  },
  {
    name: 'Electrical Engineering',
    description: 'Exploring renewable energy, embedded systems, and communication networks to power the future.',
    icon: <ElectricalIcon />,
    imageUrl: 'https://picsum.photos/seed/elec/600/400',
  },
];

export const CAMPUS_LIFE_ITEMS: CampusLifeItem[] = [
  {
    name: "State-of-the-Art Library",
    description: "Our library offers a vast collection of books, journals, and digital resources, providing a quiet and resourceful environment for study and research.",
    icon: <LibraryIcon />,
  },
  {
    name: "Vibrant Sports Culture",
    description: "With facilities for cricket, football, basketball, and more, we encourage students to maintain a healthy and active lifestyle alongside their studies.",
    icon: <SportsIcon />,
  },
  {
    name: "Comfortable Hostels",
    description: "Separate, secure, and well-maintained hostels for boys and girls, creating a comfortable home away from home with all necessary amenities.",
    icon: <HostelIcon />,
  },
];
