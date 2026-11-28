const FREE_SHIPPING_THRESHOLD = 799;
const SHIPPING_FEE = 49;

const calculateOrderSummary = (subtotal = 0) => {
  const parsedSubtotal = Number(subtotal) || 0;
  const shipping = parsedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = parsedSubtotal + shipping;

  return {
    shipping,
    total,
  };
};

export { calculateOrderSummary, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE };
