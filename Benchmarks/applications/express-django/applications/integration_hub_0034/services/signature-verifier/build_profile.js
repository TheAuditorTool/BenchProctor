// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function buildProfile(req, res) {
  const heading = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const parts = [];
  for (const token of String(heading).split(',')) { parts.push(token); }
  const handshake = parts.join(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(handshake).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ done: true });
}

module.exports = { buildProfile };
