'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { hashPassword, verifyPassword } = require('../src/passwords');
const { issueToken, verifyToken } = require('../src/tokens');
const { login } = require('../src/auth');

test('a hashed password verifies', () => {
  const stored = hashPassword('correct horse');
  assert.equal(verifyPassword('correct horse', stored), true);
});

test('an issued token verifies to its user', () => {
  assert.equal(verifyToken(issueToken('u1')), 'u1');
});

test('login returns a token for the right password', async () => {
  const users = {
    findByEmail: async () => ({ id: 'u1', email: 'a@example.com', passwordHash: hashPassword('correct horse') }),
  };
  const result = await login({ body: { email: 'a@example.com', password: 'correct horse' } }, users);
  assert.equal(result.status, 200);
  assert.equal(verifyToken(result.body.token), 'u1');
});
