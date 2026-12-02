import Card from '../card/card';
import { type Offer } from '../../types/offer';

type Offers = {
  offers: Offer[];
};

export function ListCard({ offers }: Offers) {
  const listOffers = offers.map((offer) => (
    <Card key={`${offer.id}`} offer={offer} />
  ));

  return (
    <div className="cities__places-list places__list tabs__content">
      {listOffers}
    </div>
  );
}
