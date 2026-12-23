// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function exportProfile(req, res) {
  const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const synopsis = String(caption).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + synopsis + "'");
  res.json({ done: true });
}

module.exports = { exportProfile };
