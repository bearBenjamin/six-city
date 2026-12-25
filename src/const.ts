import { type CardType, type RatingTitles, type City } from './types/types';

const CITIES: City[] = [
  {
    name: 'Paris',
    location: {
      latitude: 48.85661,
      longitude: 2.351499,
      zoom: 12,
    },
  },
  {
    name: 'Cologne',
    location: {
      latitude: 50.938361,
      longitude: 6.959974,
      zoom: 12,
    },
  },
  {
    name: 'Brussels',
    location: {
      latitude: 50.846557,
      longitude: 4.351697,
      zoom: 12,
    },
  },
  {
    name: 'Amsterdam',
    location: {
      latitude: 52.37454,
      longitude: 4.897976,
      zoom: 12,
    },
  },
  {
    name: 'Hamburg',
    location: {
      latitude: 53.550341,
      longitude: 10.000654,
      zoom: 12,
    },
  },
  {
    name: 'Dusseldorf',
    location: {
      latitude: 51.225402,
      longitude: 6.776314,
      zoom: 12,
    },
  },
];

const MAX_COUNT_RATING = 5;
const STEP_RATING = 20;

const MIN_REVIEW_LENGTH = 50;
const MAX_REVIEW_LENGTN = 300;

const URL_DEFAULT_CUSTOM_ICON = 'img/pin.svg';
const URL_CURRENT_CUSTOM_ICON = 'img/pin-active.svg';

const MARKER_SIZE: [number, number] = [40, 40];
const MARKER_ANCHOR: [number, number] = [20, 40];

const CARD_IMAGE_SIZES: Record<CardType, { width: number; height: number }> = {
  cities: { width: 260, height: 200 },
  favorites: { width: 150, height: 110 },
  'near-places': { width: 260, height: 200},
};

const LIST_CARD_CLASSES: Record<CardType, string> = {
  cities: 'cities__places-list places__list tabs__content',
  favorites: 'favorites__places',
  'near-places': 'near-places__list places__list',
};

const CARD_ARTICLE_CLASSES: Record<CardType, string> = {
  cities: 'cities__place-card place-card',
  favorites: 'favorites__card place-card',
  'near-places': 'near-places__card place-card',
};

const RATING_STARS = Array.from(
  { length: MAX_COUNT_RATING },
  (_, index) => index + 1,
).reverse();

const RATING_TITLES: RatingTitles = {
  5: 'perfect',
  4: 'good',
  3: 'not bad',
  2: 'badly',
  1: 'terribly',
};

const REVIEW_LENGTH = 10;

const COUNT_CHAR_DELETE = 10;

enum AppRoute {
  Main = '/',
  Login = '/login',
  Favorites = '/favorites',
  Room = '/offer/:id'
}

enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknow = 'UNKNOW'
}

export {
  CITIES,
  MAX_COUNT_RATING,
  STEP_RATING,
  MIN_REVIEW_LENGTH,
  MAX_REVIEW_LENGTN,
  URL_DEFAULT_CUSTOM_ICON,
  URL_CURRENT_CUSTOM_ICON,
  MARKER_SIZE,
  MARKER_ANCHOR,
  CARD_IMAGE_SIZES,
  LIST_CARD_CLASSES,
  CARD_ARTICLE_CLASSES,
  RATING_STARS,
  RATING_TITLES,
  REVIEW_LENGTH,
  COUNT_CHAR_DELETE,
  AppRoute,
  AuthorizationStatus
};
