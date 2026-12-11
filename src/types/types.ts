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

type CardType = 'cities' | 'favorites' | 'near-places';
type ClassPage = 'cities' | 'property';

type RatingTitles = Record<number, string>

type User = {
  name: string;
  avatarUrl: string;
  isPro: boolean;
};

type Review = {
  id: number;
  date: string;
  user: User;
  comment: string;
  rating: number;
};

export {
  type City,
  type Location,
  type Offer,
  type CardType,
  type ClassPage,
  type RatingTitles,
  type User,
  type Review
};
