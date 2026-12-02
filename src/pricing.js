'use strict';

/** Sum of price × quantity for every line, in cents. */
function subtotal(lines) {
  return lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
}

/** Applies a percentage discount (0–100) and rounds to whole cents. */
function applyDiscount(amountCents, percent) {
  if (percent < 0 || percent > 100) throw new RangeError('percent must be between 0 and 100');
  return Math.round(amountCents * (1 - percent / 100));
}

module.exports = { subtotal, applyDiscount };
