import Card from '../card/card';
import { type Offer } from '../../types/types';

type Offers = {
  offers: Offer[];
  onCardHover: (offerId: Offer['id'] | null) => void;
};

export function ListCard({ offers, onCardHover }: Offers) {
  const listOffers = offers.map((offer) => (
    <Card key={`${offer.id}`} offer={offer} onCardHover={onCardHover} />
  ));

  return (
    <div className="cities__places-list places__list tabs__content">
      {listOffers}
    </div>
  );
}
