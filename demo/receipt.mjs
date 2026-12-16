export function formatShipping(cents) {
  if (cents == null) return "Pending";
  if (cents === 0) return "Free";
  return `$${(cents / 100).toFixed(2)}`;
}

export function receipt(order) {
  const shipping = order.shippingCents || null;
  return `Shipping: ${formatShipping(shipping)}`;
}
