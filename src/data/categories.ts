import type { CategoryInfo, CategorySlug } from '../types/product';

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'sarees',
    name: 'Sarees',
    shortName: 'Sarees',
    subtitle: 'Handloom Silks, Organza & Banarasi',
    description:
      'Timeless drapes woven with heritage zari borders, pure mulberry silk, and airy handloom blends crafted for weddings and festive occasions.',
    image: './images/saree-1.jpg',
    bannerImage: './images/featured-banner.jpg',
  },
  {
    slug: 'half-sarees',
    name: 'Half Sarees',
    shortName: 'Half Sarees',
    subtitle: 'Traditional Langa Voni & Pattu Pavadai',
    description:
      'Graceful South Indian half sarees pairing richly bordered silk skirts with contrasting dupattas for celebrations and cherished family gatherings.',
    image: './images/half-saree-2.jpg',
    bannerImage: './images/half-saree-2.jpg',
  },
  {
    slug: 'dresses',
    name: 'Dresses',
    shortName: 'Dresses',
    subtitle: 'Anarkalis, Kurta Sets & Lehengas',
    description:
      'Effortlessly refined ethnic ensembles — from hand-embroidered Chikankari Anarkalis to regal velvet lehengas and everyday festive kurtas.',
    image: './images/dress-1.jpg',
    bannerImage: './images/dress-1.jpg',
  },
  {
    slug: 'imitation-jewellery',
    name: 'Imitation Jewellery',
    shortName: 'Jewellery',
    subtitle: 'Temple Gold, Kundan & Antique Kemp',
    description:
      'Artisan-finished temple harams, bridal Kundan chokers, Kemp jhumkas, and emerald-studded bangles that elevate every ethnic silhouette.',
    image: './images/jewellery-3.jpg',
    bannerImage: './images/jewellery-3.jpg',
  },
];

export const getCategoryBySlug = (slug: string | undefined): CategoryInfo | undefined =>
  CATEGORIES.find((cat) => cat.slug === slug);

export const getCategoryName = (slug: CategorySlug): string =>
  CATEGORIES.find((cat) => cat.slug === slug)?.name ?? slug;
