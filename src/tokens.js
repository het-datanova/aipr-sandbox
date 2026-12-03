'use strict';

const crypto = require('node:crypto');

const SECRET = process.env.AUTH_SECRET || 'change-me';
const TOKEN_TTL_SECONDS = 3600;

function sign(payload) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
}

/** Issues a signed session token for a user: base64url(JSON payload) + "." + signature. */
function issueToken(userId) {
  const payload = Buffer.from(
    JSON.stringify({ sub: userId, exp: Date.now() + TOKEN_TTL_SECONDS * 1000 }),
  ).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

/** Returns the user id of a valid, unexpired token; null otherwise. */
function verifyToken(token) {
  const [payload, signature] = token.split('.');
  if (sign(payload) !== signature) return null;
  const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  if (claims.exp < Math.floor(Date.now() / 1000)) return null;
  return claims.sub;
}

module.exports = { issueToken, verifyToken, TOKEN_TTL_SECONDS };
