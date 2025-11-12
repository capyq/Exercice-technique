// Simplify / Refactorize this function
const typeDiscountRates = {
  1: 1,
  2: 0.9,
  3: 0.7,
  4: 0.5,
};

const MAX_ADDITIONAL_DISCOUNT = 5 / 100;

const calculateDiscount = (amount, type, years) => {
  const discountRate = typeDiscountRates[type];
  if (!discountRate) {
    return amount;
  }
  const baseAmount = amount * discountRate;
  const additionalDiscount = Math.min(MAX_ADDITIONAL_DISCOUNT, years / 100);
  return baseAmount * (1 - additionalDiscount);
};

const assert = (expected, actual) => {
  if (expected !== actual)
    console.warn(`${actual} is not equal to ${expected}`);
};
assert(100, calculateDiscount(100, 1, 0));
assert(99, calculateDiscount(100, 1, 1));
assert(90, calculateDiscount(100, 2, 0));
assert(89.1, calculateDiscount(100, 2, 1));
assert(69.3, calculateDiscount(100, 3, 1));
assert(49.5, calculateDiscount(100, 4, 1));
assert(48.5, calculateDiscount(100, 4, 3));
assert(47.5, calculateDiscount(100, 4, 10));
assert(47.5, calculateDiscount(100, 4, 20));
assert(100, calculateDiscount(100, 5, 1));
