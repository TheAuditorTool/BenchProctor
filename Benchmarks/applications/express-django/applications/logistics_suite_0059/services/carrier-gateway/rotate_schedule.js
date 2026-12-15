// SPDX-License-Identifier: Apache-2.0

async function rotateSchedule(req, res) {
  const phrase = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY ??", [phrase]);
  res.json({ done: true });
}

module.exports = { rotateSchedule };
