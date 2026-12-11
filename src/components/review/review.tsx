import { Review } from '../../types/types';
import { formatReviewDate } from '../../utils/utils';
import { getRatingWidth } from '../../utils/utils';
import { STEP_RATING, COUNT_CHAR_DELETE } from '../../const';

type ReviewItemProp = {
  review: Review;
}

export function ReviewItem({review}: ReviewItemProp): JSX.Element {
  const { date, user, comment, rating} = review;
  const { name, avatarUrl } = user;

  // eslint-disable-next-line no-console

  const humanDate = formatReviewDate(date);

  return (
    <li className="reviews__item">
      <div className="reviews__user user">
        <div className="reviews__avatar-wrapper user__avatar-wrapper">
          <img
            className="reviews__avatar user__avatar"
            src={avatarUrl}
            width="54"
            height="54"
            alt="Reviews avatar"
          />
        </div>
        <span className="reviews__user-name">{name}</span>
      </div>
      <div className="reviews__info">
        <div className="reviews__rating rating">
          <div className="reviews__stars rating__stars">
            <span style={{ width: getRatingWidth(rating, STEP_RATING) }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <p className="reviews__text">
          {comment}
        </p>
        <time className="reviews__time" dateTime={date.slice(0, COUNT_CHAR_DELETE)}>
          {humanDate}
        </time>
      </div>
    </li>
  );
}
