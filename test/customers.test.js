'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { findCustomerById } = require('../src/db/customers');

test('findCustomerById returns the first row', async () => {
  const db = { query: async () => ({ rows: [{ id: 1, name: 'Ann' }] }) };
  assert.deepEqual(await findCustomerById(db, 1), { id: 1, name: 'Ann' });
});
