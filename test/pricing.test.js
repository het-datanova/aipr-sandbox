'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { subtotal, applyDiscount, formatCents } = require('../src/pricing');

test('subtotal multiplies price by quantity', () => {
  assert.equal(
    subtotal([
      { priceCents: 250, quantity: 2 },
      { priceCents: 100, quantity: 1 },
    ]),
    600,
  );
});

test('applyDiscount rounds to whole cents', () => {
  assert.equal(applyDiscount(999, 10), 899);
});

test('applyDiscount rejects out-of-range percentages', () => {
  assert.throws(() => applyDiscount(100, 120), RangeError);
});

test('formatCents renders two decimals', () => {
  assert.equal(formatCents(1234), '$12.34');
});
