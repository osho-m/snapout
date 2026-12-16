import { formatShipping, receipt } from "./receipt.mjs";

const cases = [
  [{ shippingCents: 0 }, "Free"],
  [{ shippingCents: 425 }, "$4.25"],
  [{ shippingCents: null }, "Pending"],
  [{}, "Pending"],
];

function check(label, actual, expected) {
  if (actual === expected) {
    console.log(`PASS  ${label} → ${actual}`);
  } else {
    console.error(`FAIL  ${label} → ${actual} (expected ${expected})`);
    process.exitCode = 1;
  }
}

for (const [order, expected] of cases) {
  const input = JSON.stringify(order);
  check(`formatShipping ${input}`, formatShipping(order.shippingCents), expected);
  check(`receipt ${input}`, receipt(order), `Shipping: ${expected}`);
}
