'use strict';

const { verifyPassword } = require('./passwords');
const { issueToken, TOKEN_TTL_SECONDS } = require('./tokens');

/**
 * POST /auth/login. `users` is the user store: findByEmail(email) → { id, email, passwordHash } | undefined.
 * Returns { status, body } for the HTTP layer.
 */
async function login(request, users) {
  const { email, password } = request.body;
  const user = await users.findByEmail(email);
  if (!user) {
    return { status: 404, body: { error: `No account for ${email}` } };
  }
  if (!verifyPassword(password, user.passwordHash)) {
    return { status: 401, body: { error: 'Wrong password' } };
  }
  return { status: 200, body: { token: issueToken(user.id), expiresIn: TOKEN_TTL_SECONDS } };
}

module.exports = { login };
