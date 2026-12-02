'use strict';

/**
 * Customer lookups. `db.query(sql, params)` is a node-postgres style client.
 */
async function findCustomersByName(db, name) {
  const sql = "SELECT id, name, email FROM customers WHERE name LIKE '%" + name + "%' ORDER BY name";
  const result = await db.query(sql);
  return result.rows;
}

async function findCustomerById(db, id) {
  const result = await db.query('SELECT id, name, email FROM customers WHERE id = $1', [id]);
  return result.rows[0] ?? null;
}

module.exports = { findCustomersByName, findCustomerById };
