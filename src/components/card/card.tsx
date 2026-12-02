import { type Offer } from '../../types/offer';

type CardProps = {
  offer: Offer;
}

function Card({offer}: CardProps) {
  const {
    id,
    price,
    rating,
    title,
    isPremium,
    isFavorite,
    previewImage,
    type,
    city
  } = offer;

  const { name } = city;

  // eslint-disable-next-line no-console
  console.log('id: ', id);
  // eslint-disable-next-line no-console
  console.log('price: ', price);
  // eslint-disable-next-line no-console
  console.log('rating: ', rating);
  // eslint-disable-next-line no-console
  console.log('title: ', title);
  // eslint-disable-next-line no-console
  console.log('isPremium: ', isPremium);
  // eslint-disable-next-line no-console
  console.log('isFavorite: ', isFavorite);
  // eslint-disable-next-line no-console
  console.log('previewImage: ', previewImage);
  // eslint-disable-next-line no-console
  console.log('type: ', type);
  // eslint-disable-next-line no-console
  console.log('city: ', city);
  // eslint-disable-next-line no-console
  console.log('name: ', name);

  return (
    <article className="cities__place-card place-card">
      <div className="place-card__mark">
        <span>Premium</span>
      </div>
      <div className="cities__image-wrapper place-card__image-wrapper">
        <a href="#">
          <img
            className="place-card__image"
            src="img/apartment-01.jpg"
            width="260"
            height="200"
            alt="Place"
          />
        </a>
      </div>
      <div className="place-card__info">
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <button className="place-card__bookmark-button button" type="button">
            <svg className="place-card__bookmark-icon" width="18" height="19">
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">To bookmarks</span>
          </button>
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: '80%' }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <a href="#">Beautiful &amp; luxurious apartment at great location</a>
        </h2>
        <p className="place-card__type">Apartment</p>
      </div>
    </article>
  );
}

export default Card;
