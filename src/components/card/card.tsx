import { type Offer, type CardType } from '../../types/types';
import { STEP_RATING, CARD_IMAGE_SIZES, CARD_ARTICLE_CLASSES, AppRoute } from '../../const';
import { getRatingWidth, capitalizeFirstLetter } from '../../utils/utils';
import { Link, generatePath } from 'react-router-dom';

type CardProps = {
  offer: Offer;
  onCardHover?: (offerId: Offer['id'] | null) => void;
  cardType?: CardType;
};

function Card({ offer, onCardHover, cardType = 'cities'}: CardProps) {
  const {
    id,
    price,
    rating,
    title,
    isPremium,
    isFavorite,
    previewImage,
    type,
  } = offer;

  const { width, height } = CARD_IMAGE_SIZES[cardType];

  const handleMouseEnter = () => {
    onCardHover?.(id);
  };

  const handleMouseLeave = () => {
    onCardHover?.(null);
  };

  return (
    <article
      className={CARD_ARTICLE_CLASSES[cardType]}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={`${cardType}__image-wrapper place-card__image-wrapper`}>
        <Link to="#">
          <img
            className="place-card__image"
            src={`${previewImage}`}
            width={width}
            height={height}
            alt={title}
          />
        </Link>
      </div>
      <div
        className={`${cardType === 'favorites' ? 'favorites__card-info ' : ''}place-card__info`}
      >
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <button
            className={`place-card__bookmark-button button ${isFavorite ? 'place-card__bookmark-button--active' : ''}`}
            type="button"
          >
            <svg className="place-card__bookmark-icon" width="18" height="19">
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">To bookmarks</span>
          </button>
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: getRatingWidth(rating, STEP_RATING) }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={generatePath(AppRoute.Room, { id: String(id) })}>
            {title}
          </Link>
        </h2>
        <p className="place-card__type">{`${capitalizeFirstLetter(type)}`}</p>
      </div>
    </article>
  );
}

export default Card;
