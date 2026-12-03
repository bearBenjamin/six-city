const getRatingWidth = (rating: number, stepRating: number): string =>`${Math.round(rating) * stepRating}%`;
const capitalizeFirstLetter = (str: string): string => str.charAt(0).toUpperCase() + str.slice(1);


export { getRatingWidth, capitalizeFirstLetter };
