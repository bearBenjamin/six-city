import {configureStore} from '@reduxjs/toolkit';
import {reducer} from './reducer';
import { offers } from '../mock/offers';
// import { reviewList } from '../mock/reviews';
import { setCurrentOffers/*, setCurrentReviews*/ } from './actions';

export const store = configureStore({reducer});

store.dispatch(setCurrentOffers(offers));
// store.dispatch(setCurrentReviews(reviewList));
