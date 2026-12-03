import { type CardType, type RatingTitles } from './types/types';

const MAX_COUNT_RATING = 5;
const STEP_RATING = 20;

const MIN_REVIEW_LENGTH = 50;
const MAX_REVIEW_LENGTN = 300;

const CARD_IMAGE_SIZES: Record<CardType, { width: number; height: number }> = {
  cities: { width: 260, height: 200 },
  favorites: { width: 150, height: 110 },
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

export { MAX_COUNT_RATING, STEP_RATING, MIN_REVIEW_LENGTH, MAX_REVIEW_LENGTN, CARD_IMAGE_SIZES, RATING_STARS, RATING_TITLES, AppRoute, AuthorizationStatus };
