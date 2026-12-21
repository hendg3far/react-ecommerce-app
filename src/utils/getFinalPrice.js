export const getFinalPrice = (price, discountPercentage = 0) =>
  price * (1 - discountPercentage / 100);
