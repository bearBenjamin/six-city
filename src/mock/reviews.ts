import { Review } from '../types/types';

export const reviewList: Review[] = [
  {
    id: 1,
    date: '2026-04-24T14:13:56.569Z',
    user: {
      name: 'Max',
      avatarUrl: 'img/avatar-max.jpg',
      isPro: false,
    },
    comment: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam. The building is green and from 18th century.',
    rating: 4,
  },
  {
    id: 2,
    date: '2026-05-12T09:40:12.110Z',
    user: {
      name: 'Angelina',
      avatarUrl: 'img/avatar-angelina.jpg',
      isPro: true,
    },
    comment: 'Great location right next to the canal and very responsive host. Everything inside was clean and matched the photos.',
    rating: 5,
  },
  {
    id: 3,
    date: '2026-06-03T18:22:05.300Z',
    user: {
      name: 'Oliver',
      avatarUrl: 'img/avatar-max.jpg',
      isPro: false,
    },
    comment: 'Nice apartment for a weekend trip, though the stairs are quite steep as usual in old Amsterdam houses.',
    rating: 3,
  },
];
