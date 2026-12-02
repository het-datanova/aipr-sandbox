'use strict';

/**
 * Limits value to the inclusive range [min, max].
 * Throws RangeError when min > max or any argument is not a finite number.
 */
function clamp(value, min, max) {
  for (const n of [value, min, max]) {
    if (typeof n !== 'number' || !Number.isFinite(n)) throw new RangeError('clamp expects finite numbers');
  }
  if (min > max) throw new RangeError('min must not be greater than max');
  return Math.min(Math.max(value, min), max);
}

module.exports = { clamp };
