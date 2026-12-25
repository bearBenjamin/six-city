import { type Offer } from '../types/types';
import { CITIES } from '../const';

export const offers: Offer[] = [
  {
    id: 'paris-1',
    title: 'Beautiful & luxurious studio at great location in Paris',
    type: 'apartment',
    price: 140,
    city: CITIES[0], // Paris
    location: {
      latitude: 48.86861,
      longitude: 2.342499,
      zoom: 13,
    },
    isFavorite: true,
    isPremium: true,
    rating: 4.8,
    previewImage: 'img/apartment-01.jpg',
  },
  {
    id: 'paris-2',
    title: 'Cozy attic apartment near Montmartre',
    type: 'room',
    price: 85,
    city: CITIES[0], // Paris
    location: {
      latitude: 48.8867,
      longitude: 2.3431,
      zoom: 13,
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.3,
    previewImage: 'img/room.jpg',
  },
  {
    id: 'cologne-1',
    title: 'Modern loft with Rhine river view',
    type: 'apartment',
    price: 115,
    city: CITIES[1], // Cologne
    location: {
      latitude: 50.9413,
      longitude: 6.9583,
      zoom: 13,
    },
    isFavorite: false,
    isPremium: true,
    rating: 4.6,
    previewImage: 'img/apartment-02.jpg',
  },
  {
    id: 'brussels-1',
    title: 'Canal-side house in historic center',
    type: 'house',
    price: 165,
    city: CITIES[2], // Brussels
    location: {
      latitude: 50.8476,
      longitude: 4.3572,
      zoom: 13,
    },
    isFavorite: true,
    isPremium: false,
    rating: 4.9,
    previewImage: 'img/apartment-03.jpg',
  },
  {
    id: 'hamburg-1',
    title: 'Bright studio near HafenCity',
    type: 'hotel',
    price: 95,
    city: CITIES[4], // Hamburg
    location: {
      latitude: 53.5413,
      longitude: 9.9937,
      zoom: 13,
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.1,
    previewImage: 'img/studio-01.jpg',
  },
  {
    id: 'amsterdam-1',
    price: 120,
    rating: 4.8,
    title: 'Beautiful & luxurious apartment at great location',
    isPremium: false,
    isFavorite: true,
    previewImage: 'img/apartment-01.jpg',
    type: 'apartment',
    city: CITIES[3],
    location: {
      latitude: 52.3909553943508,
      longitude: 4.85309666406198,
      zoom: 16
    }
  },
  {
    id: 'amsterdam-2',
    price: 327,
    rating: 4.4,
    title: 'The Joshua Tree House',
    isPremium: false,
    isFavorite: false,
    previewImage: 'img/apartment-02.jpg',
    type: 'house',
    city: CITIES[3],
    location: {
      latitude: 52.3609553943508,
      longitude: 4.85309666406198,
      zoom: 16,
    }
  },
  {
    id: 'amsterdam-3',
    price: 208,
    rating: 2.3,
    title: 'The best room at location',
    isPremium: true,
    isFavorite: false,
    previewImage: 'img/apartment-03.jpg',
    type: 'room',
    city: CITIES[3],
    location: {
      latitude: 52.3909553943508,
      longitude: 4.929309666406198,
      zoom: 16,
    }
  },
  {
    id: 'amsterdam-4',
    price: 100,
    rating: 3.2,
    title: 'Luxurious & beautiful hotel at great location',
    isPremium: false,
    isFavorite: true,
    previewImage: 'img/apartment-01.jpg',
    type: 'hotel',
    city: CITIES[3],
    location: {
      latitude: 52.3809553943508,
      longitude: 4.939309666406198,
      zoom: 16,
    }
  },
];

