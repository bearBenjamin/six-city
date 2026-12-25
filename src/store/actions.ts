import { createAction } from '@reduxjs/toolkit';
import { type City, type Offer/*, type Review */} from '../types/types';

export const changeCity = createAction<City>('city/changeCity');

export const setCurrentOffers = createAction<Offer[]>('offers/currentOffers');

// export const setCurrentReviews = createAction<Review[]>('reviews/currentReviews');
