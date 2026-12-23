// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function compactWindow(req, res) {
  const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const tokens = String(caption).split(',').filter((t) => t.length > 0);
  const restock = tokens.join(' ');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(restock).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ done: true });
}

module.exports = { compactWindow };
