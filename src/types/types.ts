type City = {
  name: string;
  location: Location;
}

type Location = {
  latitude: number;
  longitude: number;
  zoom: number;
}

type Offer = {
  id: number;
  price: number;
  rating: number;
  title: string;
  isPremium: boolean;
  isFavorite: boolean;
  previewImage: string;
  type: 'apartment' | 'room' | 'house' | 'hotel';
  city: City;
  location: Location;
}

type CardType = 'cities' | 'favorites';
type ClassPage = 'cities' | 'property';

type RatingTitles = Record<number, string>

export {
  type City,
  type Location,
  type Offer,
  type CardType,
  type ClassPage,
  type RatingTitles
};
