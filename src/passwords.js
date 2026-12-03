'use strict';

const crypto = require('node:crypto');

const KEY_LENGTH = 64;

/** Hashes a password with scrypt and a random salt. Stored as "salt:hash" (hex). */
function hashPassword(password) {
  if (typeof password !== 'string' || password.length < 8) {
    throw new RangeError('password must be at least 8 characters');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return `${salt}:${hash}`;
}

/** True when the password matches a value produced by hashPassword. */
function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  const candidate = crypto.scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return candidate === hash;
}

module.exports = { hashPassword, verifyPassword };
