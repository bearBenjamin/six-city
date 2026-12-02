import { Offer } from '../types/offer';

export const offers: Offer[] = [
  {
    id: 1,
    price: 120,
    rating: 4.8,
    title: 'Beautiful & luxurious apartment at great location',
    isPremium: false,
    isFavorite: true,
    previewImage: 'img/apartment-01.jpg',
    type: 'apartment',
    city: {
      name: 'Amsterdam',
    }
  },
  {
    id: 2,
    price: 327,
    rating: 4.4,
    title: 'Beautiful & luxurious apartment at great location',
    isPremium: false,
    isFavorite: false,
    previewImage: 'img/apartment-02.jpg',
    type: 'house',
    city: {
      name: 'Hamburg',
    }
  },
  {
    id: 3,
    price: 208,
    rating: 2.3,
    title: 'The Joshua Tree House',
    isPremium: false,
    isFavorite: false,
    previewImage: 'img/apartment-03.jpg',
    type: 'room',
    city: {
      name: 'Hamburg',
    }
  },
  {
    id: 4,
    price: 100,
    rating: 3.2,
    title: 'Luxurious & beautiful apartment at great location',
    isPremium: false,
    isFavorite: true,
    previewImage: 'img/apartment-01.jpg',
    type: 'hotel',
    city: {
      name: 'Amsterdam'
    }
  },
];

