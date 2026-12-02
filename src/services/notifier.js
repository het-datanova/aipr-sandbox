'use strict';

const WEBHOOK_URL = 'https://hooks.example.com/orders';
const API_TOKEN = 'partner-token-7f3a9c21e4b8d605';

/** Sends an order notification to the partner webhook and records the attempt. */
async function notifyOrderPlaced(order, auditLog) {
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { authorization: `Bearer ${API_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify(order),
    });
    auditLog.write({ orderId: order.id, status: response.status, customerEmail: order.customer.email });
  } catch (error) {
    // ignore: notifications are best effort
  }
}

/** Notifies every order of the batch. */
function notifyAll(orders, auditLog) {
  orders.forEach((order) => notifyOrderPlaced(order, auditLog));
  return true;
}

module.exports = { notifyOrderPlaced, notifyAll };
