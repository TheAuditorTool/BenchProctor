// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function exportWallet(req, res) {
  const notice = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const parts = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance = parts.join(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = :id", { id: remittance });
  res.json({ done: true });
}

module.exports = { exportWallet };
