import Card from '../card/card';
import { CardType, type Offer } from '../../types/types';
import { LIST_CARD_CLASSES } from '../../const';

type Offers = {
  offers: Offer[];
  onCardHover?: (offerId: Offer['id'] | null) => void;
  cardType?: CardType;
};

export function ListCard({
  offers,
  onCardHover,
  cardType = 'cities'
}: Offers) {
  const listOffers = offers.map((offer) => (
    <Card
      key={`${offer.id}`}
      offer={offer}
      onCardHover={onCardHover}
      cardType={cardType}
    />
  ));

  return (
    <div className={LIST_CARD_CLASSES[cardType]}>
      {listOffers}
    </div>
  );
}
