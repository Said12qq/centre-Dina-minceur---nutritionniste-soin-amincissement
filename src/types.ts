/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'fr' | 'ar';

export interface Service {
  id: string;
  title: string;
  category: 'beauty' | 'medical' | 'slimming';
  shortDesc: string;
  longDesc: string;
  duration: string;
  benefits: string[];
  iconName: string; // Key to Lucide icon
  price: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  location: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'treatment' | 'center' | 'before-after';
  image: string;
  beforeImage?: string; // For before/after comparisons
  afterImage?: string;
  desc?: string;
  titleAr?: string;
  descAr?: string;
  subcategory?: 'aesthetic' | 'cupping' | 'slimming' | 'lifting' | 'facebody';
}

export interface Reservation {
  name: string;
  phone: string;
  service: string;
  date: string;
  timeSlot: string;
  notes?: string;
}
