export type City = {
  name: string;
}

export type Offer = {
  id: number;
  price: number;
  rating: number;
  title: string;
  isPremium: boolean;
  isFavorite: boolean;
  previewImage: string;
  type: 'apartment' | 'room' | 'house' | 'hotel';
  city: City;
}

export type CardType = 'cities' | 'favorites';

export type RatingTitles = Record<number, string>
