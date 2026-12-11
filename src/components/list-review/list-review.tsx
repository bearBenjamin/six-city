import { ReviewItem } from '../review/review';
import { type Review } from '../../types/types';


type ListReviewProp = {
  reviews: Review[];
};

export function ListReview({ reviews }: ListReviewProp) {
  const listReview = reviews.map((review) => (
    <ReviewItem review={review} key={review.id} />
  ));

  return <ul className="reviews__list">{ listReview }</ul>;
}
