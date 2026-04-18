
import { Product } from '../types';

export const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Zinnia Blush Chanderi Set',
    description: 'A beautiful hand-blocked chanderi silk set with intricate zardosi work.',
    mrp: 12500,
    sellingPrice: 8500,
    category: 'Ethnic Set',
    colors: [
      {
        name: 'Blush Pink',
        hex: '#f5d0d6',
        images: [
          'https://images.unsplash.com/photo-1610030469668-93510cb67c8e?q=80&w=800',
          'https://images.unsplash.com/photo-1599452388335-130d7cc9d390?q=80&w=800'
        ]
      },
      {
        name: 'Sage Green',
        hex: '#b2ac88',
        images: [
          'https://images.unsplash.com/photo-1617175548993-470a9979cc05?q=80&w=800'
        ]
      }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Chanderi Silk',
    printType: 'Hand Block',
    collarType: 'Mandarin Collar',
    typeOfProduct: 'Ethnic Wear',
    neckType: 'Mandarin',
    length: 'Knee Length',
    createdAt: new Date().toISOString(),
    reviews: []
  },
  {
    id: '2',
    name: 'Elowen Ivory Co-ord Set',
    description: 'Modern silhouettes meet traditional comfort in this premium cotton co-ord set.',
    mrp: 6500,
    sellingPrice: 4200,
    category: 'Co-ord Set',
    typeOfProduct: 'Contemporary',
    neckType: 'V-Neck',
    length: 'Regular',
    colors: [
      {
        name: 'Ivory',
        hex: '#fffff0',
        images: [
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800'
        ]
      }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Premium Cotton',
    printType: 'Solid',
    collarType: 'V-Neck',
    createdAt: new Date().toISOString(),
    reviews: []
  }
];
