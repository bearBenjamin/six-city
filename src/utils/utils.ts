const getRatingWidth = (rating: number, stepRating: number): string =>`${Math.round(rating) * stepRating}%`;

const capitalizeFirstLetter = (str: string): string => str.charAt(0).toUpperCase() + str.slice(1);

const formatReviewDate = (dateString: string): string =>
  new Date(dateString).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });


export { getRatingWidth, capitalizeFirstLetter, formatReviewDate };
