import { type CardType } from './types/types';

const STEP_RATING = 20;

const CARD_IMAGE_SIZES: Record<CardType, { width: number; height: number }> = {
  cities: { width: 260, height: 200 },
  favorites: { width: 150, height: 110 },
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

export { STEP_RATING, CARD_IMAGE_SIZES, AppRoute, AuthorizationStatus };
