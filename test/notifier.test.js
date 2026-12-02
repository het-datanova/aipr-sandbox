'use strict';
const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { notifyAll } = require('../src/services/notifier');

const realFetch = global.fetch;
let entries;
const auditLog = { write: (entry) => entries.push(entry) };

beforeEach(() => {
  entries = [];
  process.env.PARTNER_WEBHOOK_TOKEN = 'test-token';
});
afterEach(() => {
  global.fetch = realFetch;
  delete process.env.PARTNER_WEBHOOK_TOKEN;
});

test('counts successful notifications and records failures', async () => {
  let call = 0;
  global.fetch = async () => {
    call += 1;
    if (call === 2) throw new Error('network down');
    return { ok: true, status: 200 };
  };
  const sent = await notifyAll([{ id: 1, customer: {} }, { id: 2, customer: {} }], auditLog);
  assert.equal(sent, 1);
  assert.deepEqual(
    entries.map((e) => e.status),
    [200, 'error'],
  );
});
