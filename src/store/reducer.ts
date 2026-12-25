import { createReducer } from '@reduxjs/toolkit';
import { changeCity, setCurrentOffers/*, setCurrentReviews*/ } from './actions';
import { CITIES } from '../const';
import { type Offer, type Review } from '../types/types';

const initialState = {
  city: CITIES[0],
  offers: [] as Offer[],
  reviews: [] as Review[],
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(setCurrentOffers, (state, action) => {
      state.offers = action.payload;
    });
  /*.addCase(setCurrentReviews, (state, action) => {
      state.reviews = action.payload;
    })*/
});


export { reducer };
