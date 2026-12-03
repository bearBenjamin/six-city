import { Fragment, useState, ChangeEvent } from 'react';
import { RATING_STARS, RATING_TITLES, MIN_REVIEW_LENGTH, MAX_REVIEW_LENGTN } from '../../const';

export function FormReview() {
  const [userReview, setUserReview] = useState({review: '', rating: 0});

  const handleFieldChange = (
    evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = evt.target;

    setUserReview({
      ...userReview,
      [name]: name === 'rating' ? Number(value) : value,
    });
  };

  const isDisabled = userReview.rating === 0 ||
                     userReview.review.trim().length < MIN_REVIEW_LENGTH ||
                     userReview.review.trim().length > MAX_REVIEW_LENGTN;

  const listRatingStar = RATING_STARS.map((star) => (
    <Fragment key={star}>
      <input
        className="form__rating-input visually-hidden"
        name="rating"
        value={star}
        id={`${star}-stars`}
        type="radio"
        checked={userReview.rating === star}
        onChange={handleFieldChange}
      />
      <label
        htmlFor={`${star}-stars`}
        className="reviews__rating-label form__rating-label"
        title={RATING_TITLES[star]}
      >
        <svg className="form__star-image" width="37" height="33">
          <use xlinkHref="#icon-star"></use>
        </svg>
      </label>
    </Fragment>
  ));

  return (
    <form className="reviews__form form" action="#" method="post">
      <label className="reviews__label form__label" htmlFor="review">
        Your review
      </label>
      <div className="reviews__rating-form form__rating">{listRatingStar}</div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={userReview.review}
        onChange={handleFieldChange}
      >
      </textarea>
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set{' '}
          <span className="reviews__star">rating</span> and describe your stay
          with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button
          className="reviews__submit form__submit button"
          type="submit"
          disabled={!isDisabled}
        >
          Submit
        </button>
      </div>
    </form>
  );
}
