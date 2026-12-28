// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function resolveMembership(req, res) {
  const notice = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const memo = String(notice).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = ?", [memo]);
  res.json({ done: true });
}

module.exports = { resolveMembership };
