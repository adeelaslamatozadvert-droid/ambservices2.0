
import React from 'react';
import { Service, Stat } from './types';

export const SERVICES: Service[] = [
  {
    id: 'residential',
    title: 'Residential Cleaning',
    description: 'Regular housekeeping services for apartments and villas in Dubai.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    description: 'Professional office cleaning to keep your workspace productive.',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'deep',
    title: 'Deep Cleaning',
    description: 'Intensive cleaning for move-ins, move-outs, or seasonal refreshes.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sofa',
    title: 'Sofa & Carpet',
    description: 'Specialized shampooing and steam cleaning for upholstery.',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=800'
  }
];

export const STATS: Stat[] = [
  { label: 'Years Experience', value: '5+' },
  { label: 'Team Members', value: '50+' },
  { label: 'Projects Done', value: '2000+' },
  { label: 'Satisfaction', value: '100%' }
];

export const BRAND_COLOR = '#137fec';
