'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { clamp } = require('../src/clamp');

test('returns the value when it is inside the range', () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test('limits to the bounds, which are inclusive', () => {
  assert.equal(clamp(-1, 0, 10), 0);
  assert.equal(clamp(11, 0, 10), 10);
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test('works with a single-point range and negative numbers', () => {
  assert.equal(clamp(3, 2, 2), 2);
  assert.equal(clamp(-7, -5, -1), -5);
});

test('rejects an inverted range', () => {
  assert.throws(() => clamp(1, 10, 0), RangeError);
});

test('rejects non-finite or non-number input', () => {
  for (const bad of [NaN, Infinity, '5', null, undefined]) {
    assert.throws(() => clamp(bad, 0, 10), RangeError);
  }
});
