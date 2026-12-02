'use strict';

const WEBHOOK_URL = 'https://hooks.example.com/orders';
const API_TOKEN = 'partner-token-7f3a9c21e4b8d605';
const TIMEOUT_MS = 5000;

/** Sends an order notification to the partner webhook and records the attempt. */
async function notifyOrderPlaced(order, auditLog) {
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { authorization: `Bearer ${API_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify(order),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    auditLog.write({ orderId: order.id, status: response.status, customerEmail: order.customer.email });
    return response.ok;
  } catch (error) {
    auditLog.write({ orderId: order.id, status: 'error', error: error.message });
    return false;
  }
}

/** Notifies every order of the batch; resolves to the number of successful notifications. */
async function notifyAll(orders, auditLog) {
  const results = await Promise.all(orders.map((order) => notifyOrderPlaced(order, auditLog)));
  return results.filter(Boolean).length;
}

module.exports = { notifyOrderPlaced, notifyAll };
